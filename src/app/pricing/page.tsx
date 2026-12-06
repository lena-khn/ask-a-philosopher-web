import type { Metadata } from 'next';

import Faq from '@/components/Faq';
import PageHero from '@/components/PageHero';
import PricingPlans from '@/components/PricingPlans';
import { Split } from '@/components/Split';
import { COMPARE, PRICES } from '@/lib/pricing';

export const metadata: Metadata = {
  title: 'Pricing',
  description: `Ask a Philosopher is free to start: 10 philosophers and every book. Premium unlocks all 30 thinkers for $${PRICES.monthly}/month or $${PRICES.yearly}/year, with a ${PRICES.trialDays}-day free trial.`,
};

export default function PricingPage() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="Wisdom shouldn’t be *behind* a paywall." lead="So the books are free, ten philosophers are free, and the daily practice is free. Premium is for going further." />
      <section className="section" style={{ paddingTop: 10 }}>
        <div className="container">
          <PricingPlans now />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <span className="eyebrow" data-reveal="fade">
            Side by side
          </span>
          <Split as="h2" className="h2" text="Compare the plans" />
          <div className="compare-wrap" style={{ marginTop: 36 }} data-reveal="up">
            <table className="compare">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Free</th>
                  <th style={{ color: 'var(--gold)' }}>Premium</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([f, a, b]) => (
                  <tr key={f}>
                    <td>{f}</td>
                    <td>{a}</td>
                    <td className="yes">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 980 }}>
          <span className="eyebrow" data-reveal="fade">
            Questions
          </span>
          <Split as="h2" className="h2" text="Before you subscribe" />
          <div style={{ marginTop: 30 }}>
            <Faq
              items={[
                { q: 'Is the free plan really free forever?', a: 'Yes. Ten philosophers, every book in the library, the daily passage and your Notebook stay free. Daily limits keep the free plan sustainable, because every AI reply has a real cost.' },
                { q: 'How does the free trial work?', a: `Premium starts with a ${PRICES.trialDays}-day free trial through Google Play. Cancel before it ends and you won’t be charged. Google Play reminds you before the trial ends.` },
                { q: 'How do I cancel?', a: 'Open Google Play → Payments & subscriptions → Subscriptions → Ask a Philosopher → Cancel. You keep Premium until the end of the period you paid for.' },
                { q: 'Can I get a refund?', a: 'Refunds for Google Play purchases are handled by Google under its refund policy. If something went wrong, contact us and we will help.' },
                { q: 'Are the books free in Premium and Free?', a: 'Yes. Every book is a public-domain edition and free to read on both plans, offline too. Premium adds AI reader tools on top.' },
                { q: 'Is it on iPhone?', a: 'Ask a Philosopher launches on Android first. Join the waitlist and we will tell you when other platforms are ready.' },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
