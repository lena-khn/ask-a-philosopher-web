import Link from 'next/link';

import { DailyScreen, ReaderScreen } from '@/components/home/AppScreens';
import ChatDemo from '@/components/home/ChatDemo';
import Iphone from '@/components/Iphone';
import Features from '@/components/home/Features';
import Hero, { type HeroSlide } from '@/components/home/Hero';
import QuoteScrub from '@/components/home/QuoteScrub';
import Showcase, { type ShowcaseItem } from '@/components/home/Showcase';
import { IconArrow, IconCheck } from '@/components/Icons';
import BookRing, { type RingBook } from '@/components/home/BookRing';
import Marquee from '@/components/Marquee';
import Orbit from '@/components/Orbit';
import { Split } from '@/components/Split';
import { BOOKS, DAILY, ORDERED, PHILOSOPHERS, STATS, booksBy, philosopher, portrait, profile, shortTitle } from '@/lib/data';
import { FREE_FEATURES, PREMIUM_FEATURES, PRICES } from '@/lib/pricing';

const GROUNDS = [
  { c: 'quote-c', name: 'Direct quotation', text: 'Their exact words, with the book and chapter.' },
  { c: 'doc-c', name: 'Documented teaching', text: 'What they are known to have taught, with a source.' },
  { c: 'ai-c', name: 'AI interpretation', text: 'Marked clearly when the reply reasons beyond the text.' },
  { c: 'unsure-c', name: 'Uncertain', text: 'Said plainly when the record is thin.' },
];

const HERO_ART: Record<string, { art: string; credit: string }> = {
  'marcus-aurelius': { art: 'horatii', credit: 'Jacques-Louis David, Oath of the Horatii, 1784' },
};

export default function Home() {
  const free = ORDERED.filter((p) => p.free);
  const marcus = DAILY.find((d) => d.cite.startsWith('Meditations II.1'))!;
  const epictetus = DAILY.find((d) => d.cite.startsWith('Enchiridion'))!;
  const showcase: ShowcaseItem[] = free.map((p) => ({
    p,
    art: profile(p.id)?.art,
    credit: profile(p.id)?.artCredit,
    books: booksBy(p.id)
      .filter((b) => b.language === 'en')
      .sort((a, b) => Number(b.bundled) - Number(a.bundled)),
  }));
  // Covers with paintings make the strongest shelf.
  // One book per painting, bundled books first, for the turning ring.
  const seen = new Set<string>();
  const byAuthor = new Map<string, number>();
  const ring: RingBook[] = BOOKS.filter((b) => b.language === 'en' && b.cover.image)
    .sort((a, b) => Number(b.bundled) - Number(a.bundled))
    .filter((b) => !seen.has(b.cover.image!) && seen.add(b.cover.image!))
    // Mix the authors: each one's first book, then their second, and so on.
    .map((b) => ({ b, k: byAuthor.set(b.author, (byAuthor.get(b.author) ?? 0) + 1).get(b.author)! }))
    .sort((x, y) => x.k - y.k)
    .map(({ b }) => b)
    .slice(0, 16)
    .map((b) => ({ id: b.id, title: shortTitle(b.title), author: philosopher(b.author)?.short ?? b.author, art: b.cover.image! }));
  // Hero slides: free thinkers whose paintings hold up full screen.
  const slides: HeroSlide[] = ['socrates', 'plato', 'marcus-aurelius', 'nietzsche', 'epictetus'].map((id) => {
    const pr = profile(id)!;
    // Hero-only painting choices; the philosopher pages keep their own art.
    const own = HERO_ART[id] ?? { art: pr.art!, credit: pr.artCredit ?? '' };
    return { id, name: ORDERED.find((p) => p.id === id)!.short, art: `/art/hero/${own.art}.jpg`, credit: own.credit, pos: id === 'nietzsche' || id === 'epictetus' ? '50% 28%' : undefined };
  });

  return (
    <>
      <Hero slides={slides} thinkers={STATS.thinkers} />

      <div className="names">
        <Marquee speed={60}>
          {PHILOSOPHERS.map((p) => (
            <Link key={p.id} href={`/philosophers/${p.id}`} className="item">
              {p.name}
            </Link>
          ))}
        </Marquee>
      </div>

      {/* Not an AI wrapper: the app itself, on a classical stage */}
      <section className="section" id="grounded">
        <div className="container">
          <div className="gr" data-reveal="scale">
            <div className="gr-text">
              <span className="gr-eyebrow" data-reveal="fade">
                <b>✦</b> Our promise
              </span>
              <h2 className="gr-title" data-reveal="up">
                Every answer, grounded <span>in what they actually wrote.</span>
              </h2>
              <p className="gr-lede" data-reveal="up">
                Not a chatbot in a toga. Each reply is built from the thinker’s own books, and every line tells you where it came from.
              </p>
              <ul className="gr-list" data-stagger="">
                {GROUNDS.map((g) => (
                  <li key={g.name}>
                    <i className={g.c} />
                    <div>
                      <b>{g.name}</b>
                      <span>{g.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/download" className="hx-oval gr-cta" data-reveal="fade">
                Join the waitlist
              </Link>
            </div>
            <div className="gr-arch" aria-hidden="true">
              <span className="gr-arch-o" />
              <span className="gr-arch-i" />
              <span className="gr-key">✦</span>
              <span className="gr-floor" />
            </div>
            <div className="gr-phone">
              <div data-speed="-0.12">
                <Iphone label="A chat with Marcus Aurelius in the app">
                  <ChatDemo quote={marcus.quote} cite={marcus.cite} portrait={portrait('marcus-aurelius')} />
                </Iphone>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thinkers */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="features-head">
            <div>
              <span className="eyebrow" data-reveal="fade">
                The thinkers
              </span>
              <Split as="h2" className="h2" text={`${STATS.thinkers} minds. Each with their own *method.*`} />
            </div>
            <Link href="/philosophers" className="btn btn-ghost" data-reveal="fade">
              See all {STATS.thinkers} philosophers <IconArrow />
            </Link>
          </div>
          <Showcase items={showcase} />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="section" style={{ paddingBottom: 0 }}>
        <div className="container features-head" style={{ marginBottom: 0 }}>
          <div>
            <span className="eyebrow" data-reveal="fade">
              Inside the app
            </span>
            <Split as="h2" className="h2" text="Read them. Question them. *Argue* with them." />
          </div>
          <p className="lead" data-reveal="up" style={{ maxWidth: 420 }}>
            Four ways in — all built around the real texts.
          </p>
        </div>
      </section>
      <Features />

      {/* Daily passage */}
      <section className="section daily" id="daily">
        <div className="container">
          <span className="lbl" data-reveal="fade">
            <i className="quote-c" /> Daily passage · direct quotation
          </span>
          <QuoteScrub text={epictetus.quote} />
          <p className="credit" data-reveal="fade" style={{ fontSize: 13 }}>
            Epictetus, {epictetus.cite}
          </p>
          <p className="daily-q serif" data-reveal="up" style={{ marginTop: 40 }}>
            {epictetus.question}
          </p>
        </div>
      </section>

      {/* Numbers: four arched niches, each over a painting (classical frame, modern type) */}
      <section className="section tight">
        <div className="container">
          <div className="niches" data-stagger="">
            {[
              { art: 'school-of-athens', k: 'Thinkers', v: STATS.thinkers, d: 'From Lao Tzu to Camus' },
              { art: 'astronomer', k: 'Books', v: STATS.books, d: 'Public domain, free to read' },
              { art: 'meditation', k: 'Hours of reading', v: STATS.hours, d: 'From the Apology to Zarathustra' },
              { art: 'parnassus', k: 'Free forever', v: STATS.free, d: 'Thinkers you can talk to, no card' },
            ].map((n, idx) => (
              <div key={n.k} className="niche">
                <img src={`/art/${n.art}.jpg`} alt="" loading="lazy" />
                <span className="niche-num" aria-hidden="true">
                  {['I', 'II', 'III', 'IV'][idx]}
                </span>
                <div className="niche-body">
                  <b data-count={n.v}>{n.v.toLocaleString('en-US')}</b>
                  <span className="niche-k">{n.k}</span>
                  <p>{n.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Library: books on a turning ring (Voyager2 reference) */}
      <section className="section ring-section">
        <div className="container ring-head">
          <span className="eyebrow" data-reveal="fade">
            The library
          </span>
          <Split as="h2" className="h2" text="Their books, *beautifully* bound." />
        </div>
        <BookRing books={ring} />
        <div className="container ring-foot" data-reveal="fade">
          <span className="small muted">Drag to turn · tap a book to open it</span>
          <Link href="/library" className="btn btn-ghost">
            Browse all {STATS.books} books <IconArrow />
          </Link>
        </div>
      </section>

      {/* Pricing */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="features-head">
            <div>
              <span className="eyebrow" data-reveal="fade">
                Pricing
              </span>
              <Split as="h2" className="h2" text="Free to begin. *Premium* to go deeper." />
            </div>
            <Link href="/pricing" className="btn btn-ghost" data-reveal="fade">
              Compare plans <IconArrow />
            </Link>
          </div>
          <div className="plans" data-stagger="">
            <div className="card plan">
              <span className="eyebrow plain">Free</span>
              <div className="price">
                $0<small>forever</small>
              </div>
              <ul>
                {FREE_FEATURES.slice(0, 4).map((f) => (
                  <li key={f}>
                    <IconCheck /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/download" className="btn btn-secondary">
                Join the waitlist
              </Link>
            </div>
            <div className="card plan premium">
              <span className="eyebrow plain gold">Premium</span>
              <div className="price">
                ${PRICES.yearly}
                <small>a year · or ${PRICES.monthly} a month</small>
              </div>
              <ul>
                {PREMIUM_FEATURES.map((f) => (
                  <li key={f}>
                    <IconCheck /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="btn btn-primary">
                See Premium <IconArrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <Orbit ids={ORDERED.map((p) => p.id)}>
        <span className="eyebrow plain">Thirty thinkers are waiting</span>
        <Split as="h2" className="display" text="Begin the *conversation.*" />
        <p className="lead">Be the first to know when Ask a Philosopher lands on Google Play.</p>
        <Link href="/download" className="btn btn-primary">
          Join the waitlist <IconArrow />
        </Link>
      </Orbit>
    </>
  );
}
