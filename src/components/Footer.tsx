// Footer (owner ref: Kunsthistorisches Museum "Once in a Lifetime"): a thin index row, one large
// serif line with a small note either side, and a crowd of philosophers rising from the bottom edge.
import Link from 'next/link';

import { STATS } from '@/lib/data';

import { LogoMark } from './Header';

const LINKS = [
  ['/philosophers', 'Philosophers'],
  ['/library', 'Library'],
  ['/pricing', 'Pricing'],
  ['/download', 'Download'],
  ['/contact', 'Support'],
  ['/contact#faq', 'FAQ'],
  ['/privacy', 'Privacy'],
  ['/terms', 'Terms'],
] as const;

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="ft-top">
          <Link href="/" className="logo">
            <span className="logo-mark">
              <LogoMark />
            </span>
            <span>Ask a Philosopher</span>
          </Link>
          <nav className="ft-links" aria-label="Footer">
            {LINKS.map(([href, label]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="ft-stage">
          <p className="ft-side">
            From Socrates
            <br />
            to Nietzsche
          </p>
          <p className="ft-title" data-reveal="up">
            Ask them <em>anything.</em>
          </p>
          <p className="ft-side r">
            {STATS.thinkers} thinkers
            <br />
            in their own words
          </p>
        </div>
      </div>

      <div className="ft-crowd" aria-hidden="true">
        <img src="/art/footer-crowd.jpg" alt="" loading="lazy" decoding="async" />
      </div>

      <div className="container ft-bottom">
        <span className="credit">© {new Date().getFullYear()} Ask a Philosopher</span>
        <span className="credit">Raphael, The School of Athens, 1509–11. Paintings via Wikimedia Commons; texts via Project Gutenberg.</span>
      </div>
    </footer>
  );
}
