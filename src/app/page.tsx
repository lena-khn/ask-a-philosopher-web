import Link from 'next/link';

import { DailyScreen, ReaderScreen } from '@/components/home/AppScreens';
import ChatDemo from '@/components/home/ChatDemo';
import Iphone from '@/components/Iphone';
import PaintTrail, { type TrailArt } from '@/components/home/PaintTrail';
import { WaitlistInline } from '@/components/Forms';
import Features from '@/components/home/Features';
import Hero, { type HeroSlide } from '@/components/home/Hero';
import QuoteScrub from '@/components/home/QuoteScrub';
import Showcase, { type ShowcaseItem } from '@/components/home/Showcase';
import { IconArrow, IconCheck } from '@/components/Icons';
import BookRing from '@/components/home/BookRing';
import Marquee from '@/components/Marquee';
import { Split } from '@/components/Split';
import { DAILY, ORDERED, PHILOSOPHERS, STATS, booksBy, portrait, profile } from '@/lib/data';
import { ringBooks } from '@/lib/ring';
import { FREE_FEATURES, PREMIUM_FEATURES, PRICES } from '@/lib/pricing';

const HERO_ART: Record<string, { art: string; credit: string }> = {
  'marcus-aurelius': { art: 'horatii', credit: 'Jacques-Louis David, Oath of the Horatii, 1784' },
};

export default function Home() {
  const free = ORDERED.filter((p) => p.free);
  const marcus = DAILY.find((d) => d.cite.startsWith('Meditations II.1'))!;
  const epictetus = DAILY.find((d) => d.cite.startsWith('Enchiridion'))!;
  const nietzsche = DAILY.find((d) => d.authorId === 'nietzsche')!;
  // Paintings that follow the cursor above the footer: one per thinker, no repeats.
  const used = new Set<string>();
  const trail: TrailArt[] = ORDERED.flatMap((p) => {
    const art = profile(p.id)?.art;
    if (!art || used.has(art)) return [];
    used.add(art);
    return [{ src: `/art/${art}.jpg`, name: p.short }];
  });
  const showcase: ShowcaseItem[] = free.map((p) => ({
    p,
    art: profile(p.id)?.art,
    credit: profile(p.id)?.artCredit,
    books: booksBy(p.id)
      .filter((b) => b.language === 'en')
      .sort((a, b) => Number(b.bundled) - Number(a.bundled)),
  }));
  const ring = ringBooks();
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

      {/* The app: three calm phones on a soft light (owner refs: Carely, Tokyo, Scroll Tracker) */}
      <section className="section" id="grounded">
        <div className="container">
          <div className="gx-head">
            <span className="gr-eyebrow" data-reveal="fade">
              <b>✦</b> Our promise
            </span>
            <Split as="h2" className="gx-title" text="Grounded in *their own words.*" />
            <p className="gx-lede" data-reveal="up">
              Every answer is built from what they actually wrote, and every line tells you where it came from.
            </p>
          </div>
          <div className="gx-stage" data-reveal="up">
            <span className="gx-halo" aria-hidden="true" />
            <div className="gx-ph l">
              <Iphone label="The reader in the app">
                <ReaderScreen book="The Enchiridion" section={epictetus.cite.split(' · ')[0]} quote={epictetus.quote} author="Epictetus" />
              </Iphone>
            </div>
            <div className="gx-ph m">
              <Iphone label="A chat with Marcus Aurelius in the app">
                <ChatDemo quote={marcus.quote} cite={marcus.cite} portrait={portrait('marcus-aurelius')} />
              </Iphone>
            </div>
            <div className="gx-ph r">
              <Iphone label="Today’s passage in the app">
                <DailyScreen quote={nietzsche.quote} cite={nietzsche.cite} question={nietzsche.question} portrait={portrait('nietzsche')} name="Nietzsche" />
              </Iphone>
            </div>
            <p className="gx-note a">
              <i className="quote-c" />
              <span>
                <b>Direct quotation.</b> Their exact words, with the book and chapter.
              </span>
            </p>
            <p className="gx-note b">
              <i className="ai-c" />
              <span>
                <b>AI interpretation.</b> Marked clearly whenever a reply reasons beyond the text.
              </span>
            </p>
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

      {/* Waitlist (owner refs: "Investing for those who take it seriously", Atmos) */}
      <section className="section" id="waitlist">
        <div className="container">
          <div className="wl" data-reveal="scale">
            <span className="wl-glow" aria-hidden="true" />
            <span className="gr-eyebrow">
              <b>✦</b> Waitlist
            </span>
            <Split as="h2" className="wl-title" text="Be the first to *ask.*" />
            <p className="wl-lede">Ask a Philosopher arrives on Google Play soon. Leave your email and we’ll write once, on launch day.</p>
            <WaitlistInline />
            <div className="wl-proof">
              <span className="wl-faces" aria-hidden="true">
                {['socrates', 'marcus-aurelius', 'nietzsche', 'lao-tzu'].map((id) => (
                  <img key={id} src={portrait(id)} alt="" />
                ))}
              </span>
              {STATS.thinkers} thinkers are waiting to talk
            </div>
            <div className="wl-phones" aria-hidden="true">
              <div className="wl-ph l">
                <div data-speed="-0.06">
                  <Iphone>
                    <DailyScreen quote={nietzsche.quote} cite={nietzsche.cite} question={nietzsche.question} portrait={portrait('nietzsche')} name="Nietzsche" />
                  </Iphone>
                </div>
              </div>
              <div className="wl-ph r">
                <div data-speed="-0.12">
                  <Iphone>
                    <ReaderScreen book="The Enchiridion" section={epictetus.cite.split(' · ')[0]} quote={epictetus.quote} author="Epictetus" />
                  </Iphone>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PaintTrail art={trail} />
    </>
  );
}
