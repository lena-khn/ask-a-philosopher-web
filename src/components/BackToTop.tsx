'use client';
// Scrolls through Lenis when it is running (a plain #top link fights the smooth scroller).
import { getLenis } from './Motion';

export default function BackToTop() {
  return (
    <button
      type="button"
      className="ft-top-btn"
      onClick={() => {
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0, { duration: 1.6 });
        else window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        document.getElementById('main')?.focus({ preventScroll: true });
      }}
    >
      Back to top
      <span aria-hidden="true">↑</span>
    </button>
  );
}
