// Footer (owner's own mock-up, 2026-12-06): two small link groups and the waitlist form on top,
// the name in large muted serif across the middle, and the philosophers at one table rising from
// the bottom edge. A fine grain sits over the whole footer so the dark reads like paper.
import Link from 'next/link';

import { WaitlistInline } from './Forms';

const GROUPS: { title: string; links: [string, string][] }[] = [
  { title: 'Explore', links: [['/philosophers', 'Philosophers'], ['/library', 'Library'], ['/pricing', 'Pricing'], ['/download', 'Download']] },
  { title: 'Help', links: [['/contact', 'Support'], ['/contact#faq', 'FAQs'], ['/privacy', 'Privacy Policy'], ['/terms', 'Terms']] },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container ft-top">
        <div className="ft-groups">
          {GROUPS.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h4>{g.title}</h4>
              {g.links.map(([href, label]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <div className="ft-join">
          <WaitlistInline note="Join the waitlist: one email, on launch day." />
        </div>
      </div>

      <p className="ft-name" aria-hidden="true">
        Ask a Philosopher
      </p>

      <div className="ft-crowd" aria-hidden="true">
        <img src="/art/footer-banquet.webp" alt="" width={1431} height={365} loading="lazy" decoding="async" />
      </div>

      <p className="ft-legal">
        © {new Date().getFullYear()} Ask a Philosopher · Paintings via Wikimedia Commons · Texts via Project Gutenberg
      </p>
    </footer>
  );
}
