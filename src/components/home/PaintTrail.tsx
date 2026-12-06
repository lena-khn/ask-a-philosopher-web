'use client';
// "Move your cursor" section above the footer (owner ref: Kono "Build your brand"): paintings of the
// thinkers drop in under the pointer and fade away, over one large line. Touch devices and reduced
// motion get a still, scattered arrangement instead.
import Link from 'next/link';
import { useEffect, useRef } from 'react';

import { IconArrow } from '../Icons';

export type TrailArt = { src: string; name: string };

const GAP = 90; // px of pointer travel between paintings
const LIFE = 1100; // ms each painting stays

export default function PaintTrail({ art }: { art: TrailArt[] }) {
  const root = useRef<HTMLElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const box = layer.current;
    if (!el || !box || matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
    let i = 0;
    let last: { x: number; y: number } | null = null;
    // Fetch the paintings only once the pointer reaches the section, so the page itself stays light.
    let warmed = false;
    const warm = () => {
      if (warmed) return;
      warmed = true;
      art.forEach((a) => (new Image().src = a.src));
    };

    const move = (e: PointerEvent) => {
      warm();
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (last && Math.hypot(x - last.x, y - last.y) < GAP) return;
      last = { x, y };
      const a = art[i++ % art.length];
      const card = document.createElement('figure');
      card.className = 'trail-card';
      card.style.left = `${x}px`;
      card.style.top = `${y}px`;
      card.style.setProperty('--rot', `${(Math.random() * 14 - 7).toFixed(1)}deg`);
      const img = document.createElement('img');
      img.src = a.src;
      img.alt = '';
      const cap = document.createElement('figcaption');
      cap.textContent = a.name;
      card.append(img, cap);
      box.append(card);
      setTimeout(() => card.classList.add('out'), LIFE);
      setTimeout(() => card.remove(), LIFE + 700);
    };
    const leave = () => (last = null);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      box.replaceChildren();
    };
  }, [art]);

  return (
    <section className="trail" ref={root}>
      <div className="trail-layer" ref={layer} aria-hidden="true" />
      <div className="trail-still" aria-hidden="true">
        {art.slice(0, 5).map((a) => (
          <figure key={a.src} className="trail-card">
            <img src={a.src} alt="" loading="lazy" />
            <figcaption>{a.name}</figcaption>
          </figure>
        ))}
      </div>
      <div className="container trail-body">
        <span className="trail-hint">Move your cursor to meet them</span>
        <h2 className="trail-title">
          Who will you
          <br />
          <em>ask first?</em>
        </h2>
        <Link href="/philosophers" className="gr-btn">
          Meet the philosophers <IconArrow />
        </Link>
      </div>
    </section>
  );
}
