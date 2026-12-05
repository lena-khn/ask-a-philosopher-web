import Link from 'next/link';

import { LogoMark } from './Header';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo">
              <span className="logo-mark">
                <LogoMark />
              </span>
              <span>Ask a Philosopher</span>
            </Link>
            <p className="body small" style={{ maxWidth: 340, marginTop: 20 }}>
              Talk with history’s great thinkers, read their books, and keep what you learn. Every answer is grounded in their own words.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/philosophers">Philosophers</Link>
            <Link href="/library">Library</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/download">Download</Link>
          </div>
          <div>
            <h4>Help</h4>
            <Link href="/contact">Contact &amp; Support</Link>
            <Link href="/contact#faq">FAQ</Link>
          </div>
          <div>
            <h4>Legal</h4>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
        <div className="footer-word silver" aria-hidden="true" data-reveal="up">
          Ask a Philosopher
        </div>
        <div className="row wrap gap-16" style={{ justifyContent: 'space-between' }}>
          <span className="credit">© {new Date().getFullYear()} Ask a Philosopher</span>
          <span className="credit">Paintings and portraits: public domain and Creative Commons works via Wikimedia Commons. Texts: Project Gutenberg.</span>
        </div>
      </div>
    </footer>
  );
}
