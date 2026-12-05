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
      <div className="filters">
        <div className="row wrap gap-8" role="group" aria-label="Access">
          {ACCESS.map((a) => (
            <button key={a} className="chip" aria-pressed={access === a} onClick={() => setAccess(a)}>
              {a}
              {a !== 'All' && <span style={{ opacity: 0.6 }}>{items.filter((p) => (a === 'Free' ? p.free : !p.free)).length}</span>}
            </button>
          ))}
          <select className="input" style={{ width: 'auto', height: 38, borderRadius: 19, fontSize: 13 }} value={school} onChange={(e) => setSchool(e.target.value)} aria-label="Tradition">
            {schools.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <label className="search">
          <IconSearch />
          <span className="visually-hidden">Search philosophers</span>
          <input className="input" placeholder="Search: stoicism, power, doubt…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>

      {shown.length === 0 ? (
        <div className="empty">
          <p className="h3">No one by that name — yet.</p>
          <p>Try a school like “stoicism” or a topic like “power”.</p>
        </div>
      ) : (
        <div className="p-grid">
          {shown.map((p, n) => (
            <Link key={p.id} href={`/philosophers/${p.id}`} className="p-card" style={{ animationDelay: `${Math.min(n, 12) * 0.04}s` }}>
              {p.art && (
                <div className="bgart" aria-hidden="true">
                  <img src={`/art/${p.art}.jpg`} alt="" loading="lazy" />
                </div>
              )}
              <div className="top">
                <span className="orb">
                  <img src={`/portraits/${p.id}.png`} alt="" loading="lazy" />
                </span>
                {p.free ? (
                  <span className="badge free">Free</span>
                ) : (
                  <span className="badge">
                    <IconLock size={12} /> Premium
                  </span>
                )}
              </div>
              <div className="info">
                <span className="meta">
                  {p.school} · {p.dates}
                </span>
                <span className="nm">{p.name}</span>
                <span className="tg">{p.tagline}</span>
                <span className="meta" style={{ marginTop: 6 }}>
                  {p.books ? `${p.books} book${p.books > 1 ? 's' : ''} in the library` : 'Books coming soon'}
                </span>
              </div>
              <span className="go">
                <IconArrow />
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
