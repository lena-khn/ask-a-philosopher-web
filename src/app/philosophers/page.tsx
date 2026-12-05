import type { Metadata } from 'next';

import PageHero from '@/components/PageHero';
import PhilosopherExplorer from '@/components/PhilosopherExplorer';
import { ORDERED, STATS, booksBy, profile } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Explore the philosophers',
  description: `Meet all ${STATS.thinkers} thinkers in Ask a Philosopher — from Socrates and Marcus Aurelius to Lao Tzu, Kant and Camus. ${STATS.free} are free.`,
};

export default function PhilosophersPage() {
  const items = ORDERED.map((p) => ({ ...p, art: profile(p.id)?.art, books: booksBy(p.id).length }));
  return (
    <>
      <PageHero
        eyebrow={`${STATS.thinkers} thinkers · ${STATS.free} free`}
        title="Thirty minds. *One* conversation."
        lead="Stoics and sceptics, emperors and exiles, mystics and scientists. Each one answers in their own voice, from their own writings — and they disagree with each other."
        art="school-of-athens"
      />
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <PhilosopherExplorer items={items} />
        </div>
      </section>
    </>
  );
}
