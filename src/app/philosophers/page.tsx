import type { Metadata } from 'next';

import PhilosopherExplorer from '@/components/PhilosopherExplorer';
import { Split } from '@/components/Split';
import { ORDERED, STATS, booksBy, profile } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Explore the philosophers',
  description: `Meet all ${STATS.thinkers} thinkers in Ask a Philosopher — from Socrates and Marcus Aurelius to Lao Tzu, Kant and Camus. ${STATS.free} are free.`,
};

export default function PhilosophersPage() {
  const items = ORDERED.map((p) => ({ ...p, art: profile(p.id)?.art, books: booksBy(p.id).length }));
  return (
    <>
      <section className="lib-hero">
        <div className="container ring-head">
          <span className="eyebrow" data-reveal="fade" data-now="">
            {STATS.thinkers} thinkers · {STATS.free} free
          </span>
          <Split as="h1" className="h1 lib-title" text="Thirty minds. *One* conversation." now delay={0.1} />
          <p className="lead" data-reveal="up" data-now="" data-delay="0.3">
            Stoics and sceptics, emperors and exiles, mystics and scientists. Each answers in their own voice, from their own writings, and they disagree with each other.
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container">
          <PhilosopherExplorer items={items} />
        </div>
      </section>
    </>
  );
}
