'use client';
// Books on the inside of a slowly turning cylinder (owner ref: Voyager2 "Selected and popular posts").
// The ring turns on its own, speeds up with scrolling, and can be dragged; side cards angle toward
// the viewer. Transforms are written per frame from one angle, so no layout work happens while it moves.
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export type RingBook = { id: string; title: string; author: string; art: string };

const STEP = 26; // degrees between cards
const SHOWN = 80; // cards further round than this are hidden (they would pass behind the camera)

export default function BookRing({ books }: { books: RingBook[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const dragged = useRef(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = books.length;
    let angle = 0; // ring rotation, degrees
    let vel = reduce ? 0 : -0.007; // degrees per ms while idle (about 7° a second)
    const idle = vel;
    let boost = 0;
    let drag: { x: number; a: number; t: number; last: number } | null = null;
    let w = 0;
    let r = 0;
    let visible = true;
    let raf = 0;
    let prev = performance.now();
    let lastScroll = scrollY;

    const size = () => {
      w = Math.min(260, Math.max(150, el.clientWidth * 0.19));
      el.style.setProperty('--cw', `${w}px`);
      // Radius that puts STEP degrees between neighbouring cards plus a gap.
      r = (w * 1.18) / (2 * Math.sin(((STEP / 2) * Math.PI) / 180));
    };

    const paint = () => {
      for (let i = 0; i < n; i++) {
        const c = cards.current[i];
        if (!c) continue;
        let t = (((i * STEP + angle) % (n * STEP)) + n * STEP) % (n * STEP);
        if (t > (n * STEP) / 2) t -= n * STEP;
        if (Math.abs(t) > SHOWN) {
          c.style.visibility = 'hidden';
          continue;
        }
        const rad = (t * Math.PI) / 180;
        const x = Math.sin(rad) * r;
        const z = -Math.cos(rad) * r + r * 0.62;
        c.style.visibility = 'visible';
        c.style.transform = `translate3d(${x.toFixed(1)}px,0,${z.toFixed(1)}px) rotateY(${(-t).toFixed(2)}deg)`;
        c.style.zIndex = String(100 - Math.round(Math.abs(t)));
        c.style.setProperty('--fade', (1 - Math.min(1, Math.abs(t) / SHOWN) ** 3).toFixed(3));
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(48, now - prev);
      prev = now;
      if (!drag) {
        // Ease back toward the idle drift after a fling or a scroll burst.
        vel += (idle - vel) * Math.min(1, dt * 0.0025);
        angle += (vel + boost) * dt;
        boost *= 0.94;
      }
      paint();
      raf = visible ? requestAnimationFrame(tick) : 0;
    };

    const onScroll = () => {
      if (reduce) return;
      const d = scrollY - lastScroll;
      lastScroll = scrollY;
      boost = Math.max(-0.12, Math.min(0.12, boost - d * 0.0008));
    };

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, a: angle, t: performance.now(), last: e.clientX };
      dragged.current = false;
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 5) {
        if (!dragged.current) el.setPointerCapture(e.pointerId);
        dragged.current = true;
      }
      angle = drag.a + dx * (STEP / (w * 1.18));
      const now = performance.now();
      vel = ((e.clientX - drag.last) * (STEP / (w * 1.18))) / Math.max(1, now - drag.t);
      drag.t = now;
      drag.last = e.clientX;
    };
    const up = () => {
      drag = null;
    };

    size();
    paint();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        prev = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(el);
    const ro = new ResizeObserver(() => {
      size();
      paint();
    });
    ro.observe(el);
    addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('pointerdown', down);
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      removeEventListener('scroll', onScroll);
      el.removeEventListener('pointerdown', down);
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
    };
  }, [books.length]);

  return (
    <div className="ring" ref={stage}>
      <div className="ring-3d">
        {books.map((b, i) => (
          <Link
            key={b.id}
            href={`/library/${b.id}`}
            className="ring-card"
            ref={(node) => {
              cards.current[i] = node;
            }}
            draggable={false}
            onClick={(e) => {
              if (dragged.current) e.preventDefault();
            }}
          >
            <img src={b.art} alt="" loading="lazy" decoding="async" draggable={false} />
            <span className="ring-author">{b.author}</span>
            <span className="ring-title">{b.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
