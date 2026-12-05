'use client';
// Site-wide motion: Lenis smooth scrolling + GSAP ScrollTrigger reveals, driven by data attributes so
// server components can opt in without becoming client components.
//   data-split            words rise from a mask (render with <Split>)
//   data-reveal="up|fade|scale|left|right|clip"
//   data-stagger          children rise one after another
//   data-speed="0.2"      parallax (positive = slower than the page)
//   data-zoom             image settles from 1.2× to 1× while scrolling past
//   data-count="241"      number counts up
//   data-delay="0.2"      delay for any of the above
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

const FROM: Record<string, gsap.TweenVars> = {
  up: { y: 48 },
  fade: {},
  scale: { scale: 0.92 },
  left: { x: -56 },
  right: { x: 56 },
  clip: { clipPath: 'inset(100% 0% 0% 0%)' },
};

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t: number) => lenis?.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  useEffect(() => {
    if (!location.hash) lenis?.scrollTo(0, { immediate: true, force: true });
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = (el: HTMLElement) => parseFloat(el.dataset.delay ?? '0');
    const trigger = (el: HTMLElement, start = 'top 90%') => (el.dataset.now !== undefined ? undefined : { trigger: el, start, once: true });

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set('[data-reveal], [data-stagger] > *', { opacity: 1 });
        gsap.set('[data-split] .w > span', { y: 0 });
        return;
      }
      gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
        gsap.to(el.querySelectorAll('.w > span'), { y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.045, delay: delay(el), scrollTrigger: trigger(el, 'top 92%') });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        const from = FROM[el.dataset.reveal || 'up'] ?? FROM.up;
        gsap.fromTo(
          el,
          { opacity: 0, ...from },
          { opacity: 1, x: 0, y: 0, scale: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.out', delay: delay(el), scrollTrigger: trigger(el) },
        );
      });
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((el) => {
        gsap.fromTo(el.children, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07, delay: delay(el), scrollTrigger: trigger(el) });
      });
      gsap.utils.toArray<HTMLElement>('[data-speed]').forEach((el) => {
        const s = parseFloat(el.dataset.speed ?? '0.2');
        gsap.fromTo(el, { yPercent: -s * 50 }, { yPercent: s * 50, ease: 'none', scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-zoom]').forEach((el) => {
        gsap.fromTo(el, { scale: 1.22 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const to = parseFloat(el.dataset.count ?? '0');
        const obj = { v: 0 };
        gsap.to(obj, { v: to, duration: 2.2, ease: 'power3.out', delay: delay(el), scrollTrigger: trigger(el), onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString('en-US')) });
      });
    });
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('load', onLoad);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
