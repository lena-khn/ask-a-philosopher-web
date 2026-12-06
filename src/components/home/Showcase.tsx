'use client';
// Country Books reference: a rail of portraits, a huge name with dates, the thinker's painting behind,
// and their books on the right. Advances by itself; pauses on hover.
import Link from 'next/link';
import { useEffect, useState } from 'react';

import type { Book, Philosopher } from '@/lib/data';

import BookCover from '../BookCover';
import { IconArrow } from '../Icons';

export type ShowcaseItem = { p: Philosopher; art?: string; credit?: string; books: Book[] };

const DUR = 7;
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

export default function Showcase({ items }: { items: ShowcaseItem[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const cur = items[i];

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % items.length), DUR * 1000);
    return () => clearTimeout(t);
  }, [i, paused, items.length]);

  const [born, died] = cur.p.dates.split(/–|-/).map((s) => s.trim());

  return (
    <div className="showcase" data-reveal="scale" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="showcase-art" aria-hidden="true">
        {items.map((it, n) => (
          <div key={it.p.id} className={`layer${n === i ? ' on' : ''}`}>
            {it.art ? (
              <img src={`/art/${it.art}.jpg`} alt="" loading="lazy" />
            ) : (
              <div className="motif-bg">
                <span className="orb">
                  <img src={`/portraits/${it.p.id}.png`} alt="" />
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="showcase-shade" />

      <div className="showcase-rail" role="group" aria-label="Choose a philosopher">
        {items.map((it, n) => (
          <button key={it.p.id} aria-pressed={n === i} onClick={() => setI(n)}>
            <span className="orb">
              <img src={`/portraits/${it.p.id}.png`} alt="" />
            </span>
            <span className="nm">{it.p.short}</span>
          </button>
        ))}
      </div>

      {cur.credit && <span className="credit showcase-credit">{cur.credit}</span>}

      <div className="showcase-info" key={cur.p.id}>
        <span className="sc-index swap">
          <b>{ROMAN[i] ?? i + 1}</b>
          <i />
          {cur.p.school}
        </span>
        <h3 className="nm swap" style={{ animationDelay: '0.05s' }}>
          {cur.p.name}
        </h3>
        <div className="showcase-dates swap" style={{ animationDelay: '0.12s' }}>
          {died ? (
            <>
              <div>
                <span>Born</span>
                <b>{born}</b>
              </div>
              <b style={{ color: 'var(--muted)', fontSize: 22 }}>—</b>
              <div>
                <span>Died</span>
                <b>{died}</b>
              </div>
            </>
          ) : (
            <div>
              <span>Lived</span>
              <b>{cur.p.dates}</b>
            </div>
          )}
        </div>
        <p className="lead swap" style={{ animationDelay: '0.18s', marginBottom: 24 }}>
          {cur.p.tagline}.
        </p>
        <Link href={`/philosophers/${cur.p.id}`} className="btn btn-secondary btn-sm swap" style={{ animationDelay: '0.24s' }}>
          Meet {cur.p.short} <IconArrow />
        </Link>
      </div>

      <div className="showcase-books" key={`b-${cur.p.id}`}>
        {cur.books.slice(0, 3).map((b, n) => (
          <Link key={b.id} href={`/library/${b.id}`} className="cover-link swap" style={{ animationDelay: `${0.2 + n * 0.08}s` }} aria-label={b.title}>
            <BookCover book={b} />
          </Link>
        ))}
      </div>

      <div className="showcase-progress">{!paused && <span key={i} style={{ ['--dur' as string]: `${DUR}s` }} />}</div>
    </div>
  );
}
