import type { Metadata } from 'next';

import LibraryBrowser from '@/components/LibraryBrowser';
import PageHero from '@/components/PageHero';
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
      <PageHero
        eyebrow={`${STATS.books} books · all public domain`}
        title="The library of the *ancients* — and the moderns."
        lead="Every book is free to read in the app, even offline. Select any line and ask its author what they meant. Translations are classic public-domain editions from Project Gutenberg."
        art="melencolia"
      />
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <LibraryBrowser books={books} authors={authors} />
        </div>
      </section>
    </>
  );
}
