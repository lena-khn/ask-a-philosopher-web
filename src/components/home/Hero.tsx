'use client';
// Full-bleed painting hero (owner refs: Browser History, Good Move): one painting edge to edge,
// a light serif "Ask" over the thinker's name in bold sans, one line, one oval button.
// Kept deliberately sparse: the owner found the busier version cluttered.
import gsap from 'gsap';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';

import { IconArrow } from '../Icons';

export type HeroSlide = { id: string; name: string; art: string; credit: string; pos?: string };

const AUTO_MS = 7000;
const pad = (n: number) => String(n).padStart(2, '0');

export default function Hero({ slides, thinkers }: { slides: HeroSlide[]; thinkers: number }) {
  const root = useRef<HTMLElement>(null);
  // `prev` stays visible under the incoming painting while it wipes in.
  const [{ i, prev }, setSlide] = useState({ i: 0, prev: -1 });
  const [paused, setPaused] = useState(false);
  const s = slides[i];

  const go = useCallback((d: number) => setSlide((o) => ({ i: (o.i + d + slides.length) % slides.length, prev: o.i })), [slides.length]);

  // Autoplay; stops while the pointer or keyboard focus is inside, and for reduced motion.
  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(1), AUTO_MS);
    return () => clearTimeout(t);
  }, [i, paused, go]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reduce) return;
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .fromTo('.hx-stage', { scale: 1.15, filter: 'brightness(0.2)' }, { scale: 1, filter: 'brightness(1)', duration: 2.6, clearProps: 'filter' })
        .fromTo('.hx-ask', { opacity: 0, letterSpacing: '0.7em' }, { opacity: 1, letterSpacing: '0.14em', duration: 2.2 }, 0.5)
        .fromTo('.hx-name-mask', { yPercent: 105 }, { yPercent: 0, duration: 1.5 }, 0.75)
        .fromTo('.hx-in', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.1 }, 1.1);
      const sc = { trigger: el, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hx-stage', { yPercent: 10, ease: 'none', scrollTrigger: sc });
      gsap.to('.hx-center', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { ...sc, end: '75% top' } });
    }, el);

    const move = (e: PointerEvent) => {
      el.style.setProperty('--mx', (e.clientX / innerWidth - 0.5).toFixed(3));
      el.style.setProperty('--my', (e.clientY / innerHeight - 0.5).toFixed(3));
    };
    if (!reduce) addEventListener('pointermove', move);
    return () => {
      ctx.revert();
      removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <section
      className="hx"
      ref={root}
      aria-label="Introduction"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="hx-frame">
        <div className="hx-stage" aria-hidden="true">
          {slides.map((x, n) => (
            <div key={x.id} className={`hx-paint${n === i ? ' on' : n === prev ? ' was' : ''}`} style={{ '--pos': x.pos ?? '50% 40%' } as CSSProperties}>
              <img src={x.art} alt="" fetchPriority={n === 0 ? 'high' : 'low'} decoding="async" />
            </div>
          ))}
          <div className="hx-grade" />
        </div>

        <div className="hx-center">
          <h1 className="hx-title">
            <span className="hx-ask">Ask</span>{' '}
            <span className="hx-name">
              <span className="hx-name-mask">
                <span key={s.id} className="hx-name-in">
                  {s.name}
                </span>
              </span>
            </span>
            <span className="sr-only"> anything.</span>
          </h1>
          <p className="hx-sub hx-in">Talk with {thinkers} of history’s great thinkers, in answers grounded in their own words.</p>
          <div className="hx-ctas hx-in">
            <Link href="/download" className="hx-oval">
              Join the waitlist
            </Link>
            <Link href={`/philosophers/${s.id}`} className="hx-meet">
              <span key={s.id}>Meet {s.name}</span> <IconArrow />
            </Link>
          </div>
        </div>

        <div className="hx-bottom hx-in">
          <button type="button" className="hx-nav" onClick={() => go(-1)} aria-label="Previous philosopher">
            <span aria-hidden="true">‹</span> <span className="w">Prev</span>
          </button>
          <div className="hx-mid">
            <span className="hx-count" aria-hidden="true">
              {pad(i + 1)} <i /> {pad(slides.length)}
            </span>
            <span className="hx-credit">
              <span key={s.id}>{s.credit}</span>
            </span>
          </div>
          <button type="button" className="hx-nav" onClick={() => go(1)} aria-label="Next philosopher">
            <span className="w">Next</span> <span aria-hidden="true">›</span>
          </button>
          <div className="hx-progress" aria-hidden="true">
            <i key={`${i}-${paused}`} className={paused ? 'stop' : undefined} style={{ animationDuration: `${AUTO_MS}ms` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
