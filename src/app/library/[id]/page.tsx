import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import BookCover from '@/components/BookCover';
import { IconArrow, IconBook } from '@/components/Icons';
import { Split } from '@/components/Split';
import { BOOKS, book as getBook, booksBy, languageName, philosopher, portrait, readingTime } from '@/lib/data';

export const dynamicParams = false;
export function generateStaticParams() {
  return BOOKS.map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const b = getBook((await params).id);
  if (!b) return {};
  const who = philosopher(b.author)?.name ?? b.author;
  return {
    title: `${b.title} — ${who}`,
    description: b.summary ?? `Read ${b.title} by ${who} free in Ask a Philosopher${b.translator ? `, translated by ${b.translator}` : ''}. ${readingTime(b.minutes)} of reading.`,
    openGraph: b.cover.image ? { images: [b.cover.image] } : undefined,
  };
}

export default async function BookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = getBook(id);
  if (!b) notFound();
  const p = philosopher(b.author);
  const more = booksBy(b.author)
    .filter((x) => x.id !== b.id)
    .sort((x, y) => Number(y.language === b.language) - Number(x.language === b.language))
    .slice(0, 6);

  return (
    <>
      <section className="page-hero" style={{ paddingBottom: 40 }}>
        <div className="grid-lines" />
        <div className="container bk-hero">
          <div className="bk-cover-wrap" data-reveal="scale" data-now="">
            <BookCover book={b} className="bk-cover" eager />
            {b.cover.credit && (
              <p className="credit" style={{ marginTop: 18 }}>
                Cover painting: {b.cover.credit}
              </p>
            )}
          </div>
          <div>
            <Link href="/library" className="eyebrow plain" style={{ color: 'var(--text-2)' }} data-reveal="fade" data-now="">
              ← The library
            </Link>
            <Split as="h1" className="bk-title" text={b.title} now delay={0.1} />
            {p && (
              <Link href={`/philosophers/${p.id}`} className="row gap-12" data-reveal="up" data-now="" data-delay="0.3" style={{ display: 'inline-flex' }}>
                <span className="orb" style={{ width: 44, height: 44 }}>
                  <img src={portrait(p.id)} alt="" />
                </span>
                <span>
                  <span className="serif" style={{ fontSize: 22, display: 'block', lineHeight: 1.1 }}>
                    {b.writtenBy ? `${b.writtenBy}, on ${p.short}` : p.name}
                  </span>
                  <span className="small muted">{p.dates}</span>
                </span>
              </Link>
            )}
            {b.summary && (
              <p className="lead" data-reveal="up" data-now="" data-delay="0.4" style={{ marginTop: 24 }}>
                {b.summary}
              </p>
            )}
            <div className="facts" data-stagger="" data-now="" data-delay="0.45">
              <div>
                <span>Reading time</span>
                <b>{readingTime(b.minutes)}</b>
              </div>
              <div>
                <span>Pages</span>
                <b>About {b.pages}</b>
              </div>
              <div>
                <span>Language</span>
                <b>{languageName(b.language)}</b>
              </div>
              <div>
                <span>{b.translator ? 'Translator' : 'Edition'}</span>
                <b>{b.translator ?? 'Public domain'}</b>
              </div>
            </div>
            <div className="row wrap gap-12" style={{ marginTop: 30 }} data-reveal="up" data-now="" data-delay="0.55">
              <Link href="/download" className="btn btn-primary">
                <IconBook size={18} /> Read free in the app
              </Link>
              <a href={`https://www.gutenberg.org/ebooks/${b.pgId}`} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                Source on Project Gutenberg
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 60 }}>
        <div className="container pp-grid">
          {b.opening && (
            <div className="card passage" data-reveal="up">
              <span className="lbl">
                <i className="quote-c" /> From the text · exact words of this edition
              </span>
              <p className={`txt${/^[A-Za-z]/.test(b.opening.text) ? ' drop' : ''}`}>{b.opening.text}</p>
              <p className="credit" style={{ margin: 0 }}>
                {b.opening.section ? `${b.opening.section} · ` : ''}
                {b.title}
                {b.translator ? `, tr. ${b.translator}` : ''}
              </p>
            </div>
          )}
          <div>
            <span className="eyebrow" data-reveal="fade">
              Contents
            </span>
            <p className="small muted" style={{ margin: '10px 0 18px' }}>
              {b.sections} section{b.sections === 1 ? '' : 's'}
              {b.sections > b.contents.length ? ` · first ${b.contents.length} shown` : ''}
            </p>
            <ol className="toc" data-stagger="">
              {b.contents.slice(0, 14).map((c, n) => (
                <li key={n}>
                  <span className="t">{c.title}</span>
                  <span className="p">p. {c.page}</span>
                </li>
              ))}
            </ol>
            {b.contents.length > 14 && <p className="small muted">…and {b.sections - 14} more in the app.</p>}
          </div>
        </div>
      </section>

      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="card" style={{ padding: 'clamp(28px, 4vw, 52px)', display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', alignItems: 'center' }} data-reveal="up">
            <div>
              <span className="eyebrow">In the reader</span>
              <h2 className="h3" style={{ marginTop: 14 }}>
                Select a line. Ask {p?.short ?? 'the author'} what it means.
              </h2>
            </div>
            <div className="row wrap gap-8">
              <span className="ui-card">Explain simply</span>
              <span className="ui-card">Ask {p?.short ?? 'the author'}</span>
              <span className="ui-card">Save to Notebook</span>
              <span className="ui-card">Highlight</span>
            </div>
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="section" style={{ paddingTop: 40 }}>
          <div className="container">
            <div className="features-head">
              <Split as="h2" className="h2" text={`More from *${p?.short ?? b.author}*`} />
              <Link href={`/library?author=${b.author}`} className="btn btn-ghost" data-reveal="fade">
                All {booksBy(b.author).length} books <IconArrow />
              </Link>
            </div>
            <div className="book-row" data-stagger="">
              {more.map((x) => (
                <Link key={x.id} href={`/library/${x.id}`} className="cover-link">
                  <BookCover book={x} />
                  <div className="bt">{x.title}</div>
                  <div className="bm">
                    {readingTime(x.minutes)}
                    {x.language !== 'en' ? ` · ${languageName(x.language)}` : ''}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
