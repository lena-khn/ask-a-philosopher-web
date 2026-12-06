import type { MetadataRoute } from 'next';

import { BOOKS, PHILOSOPHERS } from '@/lib/data';

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ask-a-philosopher-web.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/philosophers', '/library', '/pricing', '/download', '/contact', '/privacy', '/terms'];
  return [
    ...pages.map((p) => ({ url: `${SITE}${p}`, priority: p === '' ? 1 : 0.8 })),
    ...PHILOSOPHERS.map((p) => ({ url: `${SITE}/philosophers/${p.id}`, priority: 0.7 })),
    ...BOOKS.map((b) => ({ url: `${SITE}/library/${b.id}`, priority: 0.5 })),
  ];
}
