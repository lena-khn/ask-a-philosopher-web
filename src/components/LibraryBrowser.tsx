'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import type { Book } from '@/lib/data';

import BookCover from './BookCover';
import { IconSearch } from './Icons';

export type ShelfBook = Pick<Book, 'id' | 'title' | 'author' | 'featuring' | 'translator' | 'writtenBy' | 'language' | 'minutes' | 'cover'>;
type Author = { id: string; name: string; count: number };

const PAGE = 36;
const time = (m: number) => (m < 60 ? `${m} min` : `${Math.round(m / 60)} h`);
const LANG: Record<string, string> = { en: 'English', de: 'German', fr: 'French', it: 'Italian', el: 'Greek', zh: 'Chinese' };

export default function LibraryBrowser({ books, authors }: { books: ShelfBook[]; authors: Author[] }) {
  const [q, setQ] = useState('');
  const [author, setAuthor] = useState('all');
  const [lang, setLang] = useState('en');
  const [sort, setSort] = useState<'shelf' | 'short' | 'title'>('shelf');
  const [limit, setLimit] = useState(PAGE);
  // A new search or filter starts from the first page again.
  const [key, setKey] = useState('');
  const now = [q, author, lang, sort].join('|');
  if (key !== now) {
    setKey(now);
    setLimit(PAGE);
  }

  // ?author=seneca from a philosopher page.
  useEffect(() => {
    const a = new URLSearchParams(window.location.search).get('author');
    if (a && authors.some((x) => x.id === a)) {
      // Syncing from the URL once on arrival (the page is prerendered, so it can't be read during render).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAuthor(a);
      setLang('all');
    }
  }, [authors]);

  const name = (id: string) => authors.find((a) => a.id === id)?.name ?? id;
  const s = q.trim().toLowerCase();
  let shown = books.filter((b) => {
    if (author !== 'all' && b.author !== author && !b.featuring.includes(author)) return false;
    if (lang !== 'all' && b.language !== lang) return false;
    return !s || [b.title, name(b.author), b.translator ?? '', b.writtenBy ?? ''].some((t) => t.toLowerCase().includes(s));
  });
  if (sort === 'short') shown = [...shown].sort((a, b) => a.minutes - b.minutes);
  if (sort === 'title') shown = [...shown].sort((a, b) => a.title.localeCompare(b.title));

  return (
    <>
      <div className="lib-tools">
        <label className="search" style={{ flex: '1 1 260px', width: 'auto' }}>
          <IconSearch />
          <span className="visually-hidden">Search books</span>
          <input className="input" placeholder="Search titles, thinkers, translators…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <select className="input" value={author} onChange={(e) => setAuthor(e.target.value)} aria-label="Philosopher">
          <option value="all">All philosophers</option>
          {authors.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name} ({a.count})
            </option>
          ))}
        </select>
        <select className="input" value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Language">
          <option value="all">All languages</option>
          {Object.entries(LANG).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <select className="input" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort">
          <option value="shelf">By philosopher</option>
          <option value="short">Shortest first</option>
          <option value="title">Title A–Z</option>
        </select>
      </div>
      <p className="count" aria-live="polite">
        {shown.length} book{shown.length === 1 ? '' : 's'}
      </p>
      {shown.length === 0 ? (
        <div className="empty">
          <p className="h3">Nothing on this shelf.</p>
          <p>Try another language or clear the search.</p>
        </div>
      ) : (
        <div className="lib-grid">
          {shown.slice(0, limit).map((b, n) => (
            <Link key={b.id} href={`/library/${b.id}`} className="cover-link" style={{ animationDelay: `${(n % PAGE) * 0.025}s` }}>
              <BookCover book={b as Book} />
              <div className="bt">{b.title}</div>
              <div className="bm">
                {name(b.author)} · {time(b.minutes)}
                {b.language !== 'en' ? ` · ${LANG[b.language] ?? b.language}` : ''}
              </div>
            </Link>
          ))}
        </div>
      )}
      {shown.length > limit && (
        <div className="more">
          <button className="btn btn-secondary" onClick={() => setLimit((l) => l + PAGE)}>
            Show more books ({shown.length - limit} left)
          </button>
        </div>
      )}
    </>
  );
}
