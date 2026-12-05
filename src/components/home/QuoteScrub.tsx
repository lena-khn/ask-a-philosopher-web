'use client';
// The words of a real passage light up one by one as you scroll past.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

export default function QuoteScrub({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(el.querySelectorAll('.dw'), { opacity: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.to('.dw', { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);
  const words = `“${text}”`.split(' ');
  return (
    <p className="daily-quote" ref={ref} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="dw">{w}</span>{' '}
        </span>
      ))}
    </p>
  );
}
