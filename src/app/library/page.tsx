import type { Metadata } from 'next';

import LibraryBrowser from '@/components/LibraryBrowser';
import BookRing from '@/components/home/BookRing';
import { Split } from '@/components/Split';
import { ringBooks } from '@/lib/ring';
import { BOOKS, ORDERED, STATS } from '@/lib/data';

export const metadata: Metadata = {
  title: 'The Library',
  description: `${STATS.books} public-domain books by ${STATS.thinkers} thinkers — Meditations, the Republic, Zarathustra, the Tao Te Ching and more. Free to read in the app, offline too.`,
};

export default function LibraryPage() {
  const books = BOOKS.map(({ id, title, author, featuring, translator, writtenBy, language, minutes, cover }) => ({ id, title, author, featuring, translator, writtenBy, language, minutes, cover }));
  const authors = ORDERED.map((p) => ({ id: p.id, name: p.name, count: BOOKS.filter((b) => b.author === p.id).length })).filter((a) => a.count > 0);
  return (
    <>
      <section className="lib-hero">
        <div className="container ring-head">
          <span className="eyebrow" data-reveal="fade" data-now="">
            {STATS.books} books · all public domain
          </span>
          <Split as="h1" className="h1 lib-title" text="The library of the *ancients.*" now delay={0.1} />
          <p className="lead" data-reveal="up" data-now="" data-delay="0.3">
            Free to read in the app, even offline. Select any line and ask its author what they meant.
          </p>
        </div>
        <BookRing books={ringBooks(18)} />
        <p className="small muted lib-hint">Drag to turn · tap a book to open it</p>
      </section>
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <LibraryBrowser books={books} authors={authors} />
        </div>
      </section>
    </>
  );
}
