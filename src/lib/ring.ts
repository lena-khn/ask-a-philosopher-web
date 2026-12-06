// Books for the turning ring (home and library hero): one book per cover painting, bundled
// books first, authors interleaved so neighbours differ.
import type { RingBook } from '@/components/home/BookRing';

import { BOOKS, philosopher, shortTitle } from './data';

export function ringBooks(count = 16): RingBook[] {
  const seen = new Set<string>();
  const byAuthor = new Map<string, number>();
  return BOOKS.filter((b) => b.language === 'en' && b.cover.image)
    .sort((a, b) => Number(b.bundled) - Number(a.bundled))
    .filter((b) => !seen.has(b.cover.image!) && seen.add(b.cover.image!))
    .map((b) => ({ b, k: byAuthor.set(b.author, (byAuthor.get(b.author) ?? 0) + 1).get(b.author)! }))
    .sort((x, y) => x.k - y.k)
    .map(({ b }) => b)
    .slice(0, count)
    .map((b) => ({ id: b.id, title: shortTitle(b.title), author: philosopher(b.author)?.short ?? b.author, art: b.cover.image! }));
}
