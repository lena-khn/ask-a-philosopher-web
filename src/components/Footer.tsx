// Footer (owner refs: Kunsthistorisches Museum "Once in a Lifetime", Lviv city guide): one large serif
// line, the philosophers at one table, and that scene resting on a dark band that holds the links.
// A fine grain sits over the whole footer so the dark reads like paper, not a screen.
import Link from 'next/link';

import { STATS } from '@/lib/data';

import BackToTop from './BackToTop';
import { LogoMark } from './Header';

const COLUMNS: { title: string; links: [string, string][] }[] = [
  { title: 'Explore', links: [['/philosophers', 'Philosophers'], ['/library', 'Library'], ['/pricing', 'Pricing'], ['/download', 'Download']] },
  { title: 'Help', links: [['/contact', 'Support'], ['/contact#faq', 'FAQ'], ['/contact#message', 'Report an inaccuracy']] },
  { title: 'Legal', links: [['/privacy', 'Privacy Policy'], ['/terms', 'Terms of Service']] },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container ft-stage">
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

      <div className="ft-crowd" aria-hidden="true">
        <img src="/art/footer-banquet.webp" alt="" width={2000} height={541} loading="lazy" decoding="async" />
      </div>

      <div className="ft-band">
        <div className="container">
          <div className="ft-cols">
            <div className="ft-brand">
              <Link href="/" className="logo">
                <span className="logo-mark">
                  <LogoMark />
                </span>
                <span>Ask a Philosopher</span>
              </Link>
              <p>Talk with history’s great thinkers, read their books, and keep what you learn.</p>
            </div>
            {COLUMNS.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h4>{c.title}</h4>
                {c.links.map(([href, label]) => (
                  <Link key={href} href={href}>
                    {label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>
          <div className="ft-bottom">
            <span className="credit">© {new Date().getFullYear()} Ask a Philosopher</span>
            <span className="credit">Paintings via Wikimedia Commons. Texts via Project Gutenberg.</span>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
