import type { Metadata } from 'next';

import { WaitlistForm } from '@/components/Forms';
import { IconPlay } from '@/components/Icons';
import { Split } from '@/components/Split';
import { ORDERED, STATS } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Download — join the waitlist',
  description: 'Ask a Philosopher is coming to Google Play. Join the waitlist and we will email you once, on launch day.',
};

export default function DownloadPage() {
  return (
    <>
      <section className="page-hero" style={{ paddingBottom: 90 }}>
        <div className="grid-lines" />
        <div className="container dl">
          <div>
            <span className="eyebrow" data-reveal="fade" data-now="">
              Download
            </span>
            <Split as="h1" className="h1" text="Coming soon to *Google Play.*" now delay={0.1} />
            <p className="lead" data-reveal="up" data-now="" data-delay="0.35" style={{ margin: '26px 0 36px' }}>
              We’re putting the finishing touches on the Android app. Leave your email and we’ll write to you once, the day it’s ready — with nothing else in between.
            </p>
            <div data-reveal="up" data-now="" data-delay="0.45">
              <WaitlistForm thinkers={ORDERED.map((p) => ({ id: p.id, name: p.name }))} />
            </div>
            <div className="row wrap gap-12" style={{ marginTop: 34 }} data-reveal="fade" data-now="" data-delay="0.6">
              <span className="hero-store" style={{ opacity: 0.6 }} aria-label="Google Play — coming soon">
                <IconPlay size={20} />
                <span>
                  <small>Coming soon on</small>
                  Google Play
                </span>
              </span>
              <span className="small muted">Android first. Other platforms later.</span>
            </div>
          </div>
          <div className="dl-art" data-reveal="clip" data-now="" data-delay="0.2">
            <img src="/art/rembrandt-aristotle.jpg" alt="Rembrandt, Aristotle with a Bust of Homer" data-zoom="" />
            <div className="cap">
              <p className="serif" style={{ fontSize: 26, margin: '0 0 6px', lineHeight: 1.2 }}>
                {STATS.thinkers} thinkers. {STATS.books} books. One app.
              </p>
              <span className="credit">Rembrandt, Aristotle with a Bust of Homer, 1653</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <span className="eyebrow" data-reveal="fade">
            What happens next
          </span>
          <div className="timeline" style={{ marginTop: 28 }} data-stagger="">
            <div className="card">
              <span className="n">I</span>
              <h3 className="h3" style={{ margin: '16px 0 8px' }}>
                Launch day email
              </h3>
              <p className="body" style={{ margin: 0 }}>
                One email with the Google Play link. That’s it — no newsletter unless you ask.
              </p>
            </div>
            <div className="card">
              <span className="n">II</span>
              <h3 className="h3" style={{ margin: '16px 0 8px' }}>
                Start free
              </h3>
              <p className="body" style={{ margin: 0 }}>
                Ten philosophers and every book are free. No card needed to begin.
              </p>
            </div>
            <div className="card">
              <span className="n">III</span>
              <h3 className="h3" style={{ margin: '16px 0 8px' }}>
                Ask your first question
              </h3>
              <p className="body" style={{ margin: 0 }}>
                Pick a thinker, ask about your real life, and open the sources behind every answer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
