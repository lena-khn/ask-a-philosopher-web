'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';

import type { Philosopher } from '@/lib/data';

import { IconArrow, IconLock, IconSearch } from './Icons';

type Item = Philosopher & { art?: string; books: number };
const ACCESS = ['All', 'Free', 'Premium'] as const;

export default function PhilosopherExplorer({ items }: { items: Item[] }) {
  const [access, setAccess] = useState<(typeof ACCESS)[number]>('All');
  const [school, setSchool] = useState('All traditions');
  const [q, setQ] = useState('');
  const schools = useMemo(() => ['All traditions', ...Array.from(new Set(items.map((p) => p.school))).sort()], [items]);

  const shown = items.filter((p) => {
    if (access === 'Free' && !p.free) return false;
    if (access === 'Premium' && p.free) return false;
    if (school !== 'All traditions' && p.school !== school) return false;
    const s = q.trim().toLowerCase();
    return !s || [p.name, p.school, p.tagline, ...p.tags].some((t) => t.toLowerCase().includes(s));
  });

  return (
    <>
      <div className="pf-bar">
        <div className="pf-tabs" role="group" aria-label="Access">
          {ACCESS.map((a) => (
            <button key={a} type="button" aria-pressed={access === a} onClick={() => setAccess(a)}>
              {a}
              <span>{a === 'All' ? items.length : items.filter((p) => (a === 'Free' ? p.free : !p.free)).length}</span>
            </button>
          ))}
        </div>
        <select className="pf-select" value={school} onChange={(e) => setSchool(e.target.value)} aria-label="Tradition">
          {schools.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <label className="pf-search">
          <IconSearch />
          <span className="visually-hidden">Search philosophers</span>
          <input type="search" placeholder="Search: stoicism, power, doubt…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>
      <p className="pf-count" aria-live="polite">
        {shown.length === items.length ? `All ${items.length} thinkers` : `${shown.length} of ${items.length} thinkers`}
      </p>

      {shown.length === 0 ? (
        <div className="empty">
          <p className="h3">No one by that name — yet.</p>
          <p>Try a school like “stoicism” or a topic like “power”.</p>
          <button
            type="button"
            className="gr-btn"
            onClick={() => {
              setQ('');
              setAccess('All');
              setSchool('All traditions');
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="pc-grid">
          {shown.map((p, n) => (
            <Link key={p.id} href={`/philosophers/${p.id}`} className="pc" style={{ animationDelay: `${Math.min(n, 12) * 0.04}s` }}>
              <div className="pc-art" aria-hidden="true">
                {p.art && <img src={`/art/${p.art}.jpg`} alt="" loading="lazy" decoding="async" />}
                <span className="pc-no">{roman(items.indexOf(p) + 1)}</span>
                <span className={`pc-badge${p.free ? ' free' : ''}`}>
                  {p.free ? (
                    'Free'
                  ) : (
                    <>
                      <IconLock size={11} /> Premium
                    </>
                  )}
                </span>
              </div>
              <div className="pc-head">
                <span className="orb">
                  <img src={`/portraits/${p.id}.png`} alt="" loading="lazy" />
                </span>
                <div>
                  <span className="pc-nm">{p.name}</span>
                  <span className="pc-meta">
                    {p.school} · {p.dates}
                  </span>
                </div>
              </div>
              <p className="pc-tg">{p.tagline}</p>
              <span className="pc-foot">
                {p.books ? `${p.books} book${p.books > 1 ? 's' : ''} in the library` : 'Books coming soon'}
                <IconArrow />
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

function roman(n: number) {
  const r: [number, string][] = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let out = '';
  for (const [v, s] of r) while (n >= v) ((out += s), (n -= v));
  return out;
}
