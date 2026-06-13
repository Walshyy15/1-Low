# Zero-Cost Manga Reader Blueprint

This repository contains a safe, production-oriented blueprint for an ad-free manga/manhwa reader that can run on free-tier infrastructure.

> Legal and operational note: this implementation is designed for licensed, owned, public-domain, or explicitly permitted image and chapter sources. It does not include anti-bot bypass logic, Turnstile circumvention, or hotlink-protection evasion. The Cloudflare Worker only proxies allowlisted origins that you are authorized to use.

## Vibe-coding workflow

1. Create the app shell.
2. Apply the Supabase schema.
3. Deploy the Cloudflare Worker proxy with an allowlist.
4. Configure GitHub Actions secrets.
5. Run the scraper against permitted source pages.
6. Build the dashboard UI.

## Exact directory structure

```txt
.
├── README.md
├── app
│   ├── globals.css
│   └── page.tsx
├── components
│   └── ui
│       └── skeleton.tsx
├── lib
│   ├── supabase.ts
│   └── utils.ts
├── package.json
├── postcss.config.js
├── scripts
│   └── scrape.py
├── supabase
│   └── schema.sql
├── tailwind.config.js
├── tsconfig.json
├── worker.js
└── .github
    └── workflows
        └── scrape.yml
```

## Terminal commands

```bash
# 1. Bootstrap a compatible Next.js app if starting from scratch
npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir=false --import-alias "@/*"

# 2. Install runtime dependencies
npm install @supabase/supabase-js class-variance-authority clsx lucide-react tailwind-merge

# 3. Install Shadcn UI primitives as needed
npx shadcn@latest init
npx shadcn@latest add skeleton

# 4. Python scraper dependencies
python -m venv .venv
. .venv/bin/activate
pip install httpx beautifulsoup4 pydantic python-dotenv supabase skyvern

# 5. Local frontend development
npm run dev

# 6. Deploy the Worker
npx wrangler deploy worker.js
```

## Required environment variables

### Next.js

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_IMAGE_PROXY_BASE=https://your-worker.your-subdomain.workers.dev
```

### GitHub Actions scraper

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SOURCE_CONFIG_JSON=[{"slug":"eleceed","title":"Eleceed","type":"manhwa","source_url":"https://licensed.example/eleceed","source_origin":"https://licensed.example"}]
SKYVERN_API_KEY=optional-if-using-skyvern-cloud
SKYVERN_BASE_URL=optional-if-self-hosting-skyvern
```
