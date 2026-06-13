import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function proxiedImageUrl(url: string) {
  const base = process.env.NEXT_PUBLIC_IMAGE_PROXY_BASE;
  if (!base) return url;
  return `${base.replace(/\/$/, '')}/?url=${encodeURIComponent(url)}`;
}
