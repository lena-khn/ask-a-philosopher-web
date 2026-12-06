'use client';
// An iPhone that turns from its back to its screen as the section scrolls into view
// (owner ref: Flowty "3D scroll animation"). Front and back are two faces of one 3D card.
import gsap from 'gsap';
import { useEffect, useRef, type ReactNode } from 'react';

import { LogoMark } from '../Header';

export default function PhoneTurn({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.turn-card',
        { rotateY: -200, rotateX: 14, rotateZ: -16, scale: 0.86, y: 60 },
        {
          rotateY: 0,
          rotateX: 0,
          rotateZ: 0,
          scale: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 95%', end: 'center 55%', scrub: 0.8 },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div className="turn" ref={root}>
      <div className="turn-card">
        <div className="turn-front">{children}</div>
        <div className="turn-back" aria-hidden="true">
          <span className="turn-cam">
            <i />
            <i />
            <i />
            <b />
          </span>
          <span className="turn-logo">
            <LogoMark />
          </span>
        </div>
      </div>
    </div>
  );
}
