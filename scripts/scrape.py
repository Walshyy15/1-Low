"""GitHub Actions-friendly scraper for permitted manga/manhwa sources.

The script supports static HTML extraction with BeautifulSoup and an optional
Skyvern capture hook for sites you own or are explicitly authorized to automate.
It does not bypass CAPTCHAs, Turnstile, paywalls, robots.txt, or access controls.
"""
from __future__ import annotations

import asyncio
import json
import os
from dataclasses import dataclass
from decimal import Decimal
from typing import Any
from urllib.parse import urljoin, urlparse

import httpx
from bs4 import BeautifulSoup
from supabase import Client, create_client


@dataclass(frozen=True)
class SourceConfig:
    slug: str
    title: str
    media_type: str
    source_url: str
    source_origin: str
    cover_url: str | None = None


def load_sources() -> list[SourceConfig]:
    raw = os.environ.get("SOURCE_CONFIG_JSON", "[]")
    items = json.loads(raw)
    if not isinstance(items, list):
        raise ValueError("SOURCE_CONFIG_JSON must be a JSON array")
    return [SourceConfig(**item) for item in items]


def same_origin(url: str, origin: str) -> bool:
    parsed = urlparse(url)
    return f"{parsed.scheme}://{parsed.netloc}" == origin


async def fetch_html(url: str) -> str:
    async with httpx.AsyncClient(timeout=45, follow_redirects=True) as client:
        response = await client.get(url, headers={"User-Agent": "ZeroCostReaderMetadataBot/1.0"})
        response.raise_for_status()
        return response.text


async def fetch_html_with_skyvern(url: str) -> str:
    """Optional Skyvern hook for authorized browser automation.

    Keep this path for pages that require JavaScript rendering. Configure your
    Skyvern instance according to its official SDK/API docs, then adapt the task
    payload below to return rendered HTML. Do not use this to defeat CAPTCHAs or
    other access controls.
    """
    base_url = os.environ.get("SKYVERN_BASE_URL")
    api_key = os.environ.get("SKYVERN_API_KEY")
    if not base_url or not api_key:
        return await fetch_html(url)

    async with httpx.AsyncClient(timeout=180) as client:
        response = await client.post(
            f"{base_url.rstrip('/')}/api/v1/tasks",
            headers={"x-api-key": api_key, "Content-Type": "application/json"},
            json={
                "url": url,
                "navigation_goal": "Open the page and return rendered HTML for permitted metadata extraction.",
                "data_extraction_goal": "Extract document.body.innerHTML without interacting with protected challenges.",
            },
        )
        response.raise_for_status()
        data: dict[str, Any] = response.json()
        return data.get("extracted_information", {}).get("html", "") or data.get("html", "")


def parse_chapter_links(html: str, source: SourceConfig) -> list[dict[str, Any]]:
    soup = BeautifulSoup(html, "html.parser")
    chapters: list[dict[str, Any]] = []

    for anchor in soup.select("a[href]"):
        label = " ".join(anchor.get_text(" ", strip=True).split())
        href = urljoin(source.source_url, anchor["href"])
        if not label or "chapter" not in label.lower() or not same_origin(href, source.source_origin):
            continue

        number_text = "".join(ch for ch in label if ch.isdigit() or ch == ".")
        try:
            chapter_number = Decimal(number_text) if number_text else Decimal(len(chapters) + 1)
        except Exception:
            chapter_number = Decimal(len(chapters) + 1)

        chapters.append({
            "chapter_number": float(chapter_number),
            "title": label,
            "source_url": href,
            "source_origin": source.source_origin,
        })

    unique = {item["source_url"]: item for item in chapters}
    return sorted(unique.values(), key=lambda item: item["chapter_number"])


def parse_image_urls(html: str, chapter_url: str, source_origin: str) -> list[str]:
    soup = BeautifulSoup(html, "html.parser")
    urls: list[str] = []
    for image in soup.select("img[src], img[data-src], source[srcset]"):
        raw = image.get("data-src") or image.get("src") or image.get("srcset", "").split(" ")[0]
        if not raw:
            continue
        url = urljoin(chapter_url, raw)
        if same_origin(url, source_origin):
            urls.append(url)
    return list(dict.fromkeys(urls))


def upsert_series(client: Client, source: SourceConfig, chapters: list[dict[str, Any]]) -> str:
    latest = chapters[-1] if chapters else None
    payload = {
        "slug": source.slug,
        "title": source.title,
        "media_type": source.media_type,
        "cover_url": source.cover_url,
        "source_url": source.source_url,
        "source_origin": source.source_origin,
        "latest_chapter_number": latest["chapter_number"] if latest else None,
        "latest_chapter_title": latest["title"] if latest else None,
    }
    result = client.table("series").upsert(payload, on_conflict="slug").execute()
    return result.data[0]["id"]


def upsert_chapters(client: Client, series_id: str, chapters: list[dict[str, Any]]) -> None:
    if not chapters:
        return
    payload = [{**chapter, "series_id": series_id} for chapter in chapters]
    client.table("chapters").upsert(payload, on_conflict="series_id,chapter_number").execute()


async def scrape_source(client: Client, source: SourceConfig) -> None:
    listing_html = await fetch_html_with_skyvern(source.source_url)
    chapters = parse_chapter_links(listing_html, source)

    enriched = []
    for chapter in chapters:
        chapter_html = await fetch_html_with_skyvern(chapter["source_url"])
        image_urls = parse_image_urls(chapter_html, chapter["source_url"], source.source_origin)
        enriched.append({**chapter, "image_urls": image_urls})

    series_id = upsert_series(client, source, enriched)
    upsert_chapters(client, series_id, enriched)
    print(f"Upserted {source.slug}: {len(enriched)} chapters")


async def main() -> None:
    url = os.environ["SUPABASE_URL"]
    key = os.environ["SUPABASE_SERVICE_ROLE_KEY"]
    client = create_client(url, key)
    sources = load_sources()
    if not sources:
        raise SystemExit("No sources configured. Set SOURCE_CONFIG_JSON with permitted source URLs.")
    for source in sources:
        await scrape_source(client, source)


if __name__ == "__main__":
    asyncio.run(main())
