// Typed access to the data synced from the app (tools/sync-from-app.mjs). Never edit the JSON by hand.
import booksJson from '@/data/books.json';
import dailyJson from '@/data/daily.json';
import philosophersJson from '@/data/philosophers.json';
import { PROFILES } from '@/data/profiles';

export type CoverLayout = 'panel' | 'full' | 'frame' | 'motif';
export type CoverMotif = 'sun' | 'lotus' | 'wave' | 'star' | 'laurel' | 'column';

export type Philosopher = {
  id: string;
  name: string;
  short: string;
  dates: string;
  tagline: string;
  free: boolean;
  school: string;
  tags: string[];
};

export type Book = {
  id: string;
  pgId: number;
  title: string;
  author: string;
  featuring: string[];
  writtenBy: string | null;
  translator: string | null;
  language: string;
  minutes: number;
  bundled: boolean;
  pages: number;
  sections: number;
  cover: { layout: CoverLayout; art?: string; motif: CoverMotif; tone: number; image: string | null; credit: string | null };
  contents: { title: string; page: number }[];
  opening: { text: string; paragraph: number; section: string | null } | null;
  summary: string | null;
};

export type Daily = { bookId: string; paragraph: number; quote: string; cite: string; question: string; authorId: string };

export const PHILOSOPHERS = philosophersJson as Philosopher[];
export const BOOKS = booksJson as Book[];
export const DAILY = dailyJson as Daily[];

/** The app lists the free thinkers first; the site does the same. */
export const ORDERED = [...PHILOSOPHERS.filter((p) => p.free), ...PHILOSOPHERS.filter((p) => !p.free)];

export const philosopher = (id: string) => PHILOSOPHERS.find((p) => p.id === id);
export const book = (id: string) => BOOKS.find((b) => b.id === id);
export const booksBy = (id: string) => BOOKS.filter((b) => b.author === id || b.featuring.includes(id));
export const profile = (id: string) => PROFILES[id];
export const portrait = (id: string) => `/portraits/${id}.png`;

export const LANGUAGES: Record<string, string> = { en: 'English', de: 'German', fr: 'French', it: 'Italian', la: 'Latin', el: 'Greek', es: 'Spanish', nl: 'Dutch', zh: 'Chinese' };
export const languageName = (code: string) => LANGUAGES[code] ?? code.toUpperCase();

/** "3 h 20 min" */
export function readingTime(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** The part of a title printed on a cover (same rule as the app's BookCover). */
export const shortTitle = (t: string) => {
  const cut = t
    .replace(/\s*[;:(].*$/, '')
    .replace(/,\s*(or|vol|volume|with|and other)\b.*$/i, '')
    .replace(/\s+(Complete Works|Collected Works|Volume [\dIVX]+|Vol\.|Being|MDCXC|Edited|A Translation|A New (Translation|Rendering)|A Philosophical Essay|A Treatise|A Book for|In (Ten|\w+) Books|with (Selections|Critical|the Hymn|the Enchei)|From the (Earliest|Essays)|Based on)\b.*$/i, '')
    .replace(/[\s,.–-]+$/, '')
    .trim();
  return cut.length > 2 ? cut : t;
};

export const STATS = {
  thinkers: PHILOSOPHERS.length,
  free: PHILOSOPHERS.filter((p) => p.free).length,
  books: BOOKS.length,
  hours: Math.round(BOOKS.reduce((n, b) => n + b.minutes, 0) / 60),
};
