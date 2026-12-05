import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import BookCover from '@/components/BookCover';
import { IconArrow, IconLock } from '@/components/Icons';
import { Split } from '@/components/Split';
import { ORDERED, booksBy, languageName, philosopher, portrait, profile, readingTime } from '@/lib/data';

export const dynamicParams = false;
export function generateStaticParams() {
  return ORDERED.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = philosopher((await params).id);
  if (!p) return {};
  const pr = profile(p.id);
  return {
    title: `${p.name} — ${p.tagline}`,
    description: pr?.about ?? p.tagline,
    openGraph: { images: [pr?.art ? `/art/${pr.art}.jpg` : portrait(p.id)] },
  };
}

export default async function PhilosopherPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = philosopher(id);
  if (!p) notFound();
  const pr = profile(id);
  const books = booksBy(id).sort((a, b) => Number(b.language === 'en') - Number(a.language === 'en') || Number(b.bundled) - Number(a.bundled));
  const i = ORDERED.findIndex((x) => x.id === id);
  const prev = ORDERED[(i - 1 + ORDERED.length) % ORDERED.length];
  const next = ORDERED[(i + 1) % ORDERED.length];
  const [born, died] = p.dates.split(/–/).map((s) => s.trim());
  const related = ORDERED.filter((x) => x.id !== id && (x.school === p.school || x.tags.some((t) => p.tags.includes(t)))).slice(0, 4);

  return (
    <>
      <section className="pp-hero">
        {pr?.art ? (
          <div className="pp-art" aria-hidden="true">
            <img src={`/art/${pr.art}.jpg`} alt="" data-zoom="" />
          </div>
        ) : (
          <div className="pp-motif" aria-hidden="true">
            <span className="orb" data-reveal="scale" data-now="">
              <img src={portrait(id)} alt="" />
            </span>
          </div>
        )}
        <div className="container">
          <div className="row gap-12 wrap" data-reveal="fade" data-now="">
            <Link href="/philosophers" className="eyebrow plain" style={{ color: 'var(--text-2)' }}>
              ← All philosophers
            </Link>
            <span className="eyebrow">{p.school}</span>
            {p.free ? (
              <span className="badge free">Free</span>
            ) : (
              <span className="badge">
                <IconLock size={12} /> Premium
              </span>
            )}
          </div>
          <Split as="h1" className="pp-name" text={p.name} now delay={0.15} />
          <div className="pp-meta" data-reveal="up" data-now="" data-delay="0.45">
            <span className="orb" style={{ width: 64, height: 64 }}>
              <img src={portrait(id)} alt={`Portrait of ${p.name}`} />
            </span>
            {died ? (
              <>
                <div>
                  <span>Born</span>
                  <b>{born}</b>
                </div>
                <div>
                  <span>Died</span>
                  <b>{died}</b>
                </div>
              </>
            ) : (
              <div>
                <span>Lived</span>
                <b>{p.dates}</b>
              </div>
            )}
            <div>
              <span>In the library</span>
              <b>{books.length ? `${books.length} book${books.length > 1 ? 's' : ''}` : 'Coming soon'}</b>
            </div>
          </div>
          {pr?.artCredit && (
            <p className="credit" style={{ marginTop: 34 }}>
              Painting: {pr.artCredit}
            </p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container pp-grid">
          <div>
            <span className="eyebrow" data-reveal="fade">
              Who they were
            </span>
            <Split as="h2" className="h2" text={`${p.tagline}.`} />
            <p className="lead" data-reveal="up" style={{ marginTop: 24 }}>
              {pr?.about}
            </p>
            {pr?.method && (
              <>
                <hr className="rule" style={{ margin: '36px 0' }} />
                <span className="eyebrow" data-reveal="fade">
                  How they talk with you
                </span>
                <p className="body" data-reveal="up" style={{ fontSize: 17, marginTop: 14 }}>
                  {pr.method}
                </p>
              </>
            )}
            <div className="row wrap gap-8" style={{ marginTop: 28 }} data-stagger="">
              {p.tags.map((t) => (
                <span key={t} className="chip" style={{ height: 32, textTransform: 'capitalize' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="card pp-example" data-reveal="up">
              <span className="lbl">
                <i className="ai-c" /> Style example · written by us, not a quotation
              </span>
              <blockquote>{pr?.example ? `“${pr.example}”` : `${p.short} answers from ${books.length ? 'their own writings' : 'what history records of them'}, and labels every quotation, documented teaching and interpretation.`}</blockquote>
              <p className="small muted" style={{ margin: 0 }}>
                In the app, every real quotation is marked and links to the passage it comes from.
              </p>
            </div>
            <div className="card" style={{ padding: 28, marginTop: 18 }} data-reveal="up" data-delay="0.1">
              <div className="row gap-16">
                <span className="orb" style={{ width: 52, height: 52 }}>
                  <img src={portrait(id)} alt="" />
                </span>
                <div>
                  <div className="serif" style={{ fontSize: 22 }}>
                    Ask {p.short}
                  </div>
                  <div className="small muted">{p.free ? 'Free with every account' : 'Included with Premium · 7-day free trial'}</div>
                </div>
              </div>
              <Link href="/download" className="btn btn-primary" style={{ marginTop: 22, width: '100%' }}>
                Join the waitlist <IconArrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {books.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="features-head">
              <div>
                <span className="eyebrow" data-reveal="fade">
                  Their books
                </span>
                <Split as="h2" className="h2" text={`Read ${p.short} *free.*`} />
              </div>
              <Link href={`/library?author=${id}`} className="btn btn-ghost" data-reveal="fade">
                Open in the library <IconArrow />
              </Link>
            </div>
            <div className="book-row" data-stagger="">
              {books.slice(0, 12).map((b) => (
                <Link key={b.id} href={`/library/${b.id}`} className="cover-link">
                  <BookCover book={b} />
                  <div className="bt">{b.title}</div>
                  <div className="bm">
                    {readingTime(b.minutes)}
                    {b.language !== 'en' ? ` · ${languageName(b.language)}` : ''}
                    {b.translator ? ` · tr. ${b.translator}` : ''}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section tight" style={{ paddingTop: 0 }}>
          <div className="container">
            <span className="eyebrow" data-reveal="fade">
              Kindred minds
            </span>
            <div className="row wrap gap-12" style={{ marginTop: 22 }} data-stagger="">
              {related.map((r) => (
                <Link key={r.id} href={`/philosophers/${r.id}`} className="chip" style={{ height: 52, paddingLeft: 6, gap: 12 }}>
                  <span className="orb" style={{ width: 40, height: 40 }}>
                    <img src={portrait(r.id)} alt="" />
                  </span>
                  <span className="serif" style={{ fontSize: 18, color: 'var(--text)' }}>
                    {r.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <nav className="pn" aria-label="More philosophers">
        <Link href={`/philosophers/${prev.id}`}>
          <span className="orb">
            <img src={portrait(prev.id)} alt="" />
          </span>
          <span>
            <span className="eyebrow plain">← Previous</span>
            <span className="nm" style={{ display: 'block' }}>
              {prev.name}
            </span>
          </span>
        </Link>
        <Link href={`/philosophers/${next.id}`}>
          <span>
            <span className="eyebrow plain">Next →</span>
            <span className="nm" style={{ display: 'block' }}>
              {next.name}
            </span>
          </span>
          <span className="orb">
            <img src={portrait(next.id)} alt="" />
          </span>
        </Link>
      </nav>
    </>
  );
}
