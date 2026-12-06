'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { getLenis } from './Motion';

export const NAV = [
  { href: '/philosophers', label: 'Philosophers' },
  { href: '/library', label: 'Library' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/download', label: 'Download' },
  { href: '/contact', label: 'Support' },
];

export function LogoMark() {
  // The app's own mark (philosopher's head with laurel), from the app's splash icon.
  return <img src="/logo-mark.png" alt="" width={192} height={240} />;
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  // Close the menu when the page changes.
  const [path, setPath] = useState(pathname);
  if (path !== pathname) {
    setPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const d = y - last.current;
      if (Math.abs(d) > 4) {
        setHidden(d > 0 && y > 400);
        last.current = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const l = getLenis();
    if (open) l?.stop();
    else l?.start();
  }, [open]);

  const active = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <header className={`site-header${scrolled || open ? ' scrolled' : ''}${hidden && !open ? ' hidden' : ''}`}>
      <div className="container bar">
        <Link href="/" className="logo" aria-label="Ask a Philosopher — home">
          <span className="logo-mark">
            <LogoMark />
          </span>
          <span>Ask a Philosopher</span>
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={active(n.href) ? 'active' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/download" className="btn btn-primary btn-sm header-cta">
          Join the waitlist
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu${open ? ' open' : ''}`} aria-hidden={!open}>
        <Link href="/" className={pathname === '/' ? 'active' : undefined} tabIndex={open ? 0 : -1}>
          Home
        </Link>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className={active(n.href) ? 'active' : undefined} tabIndex={open ? 0 : -1}>
            {n.label}
          </Link>
        ))}
        <Link href="/download" className="btn btn-primary" style={{ marginTop: 28, alignSelf: 'flex-start', fontFamily: 'var(--sans)', fontSize: 15, color: 'var(--bg)' }} tabIndex={open ? 0 : -1}>
          Join the waitlist
        </Link>
      </div>
    </header>
  );
}
