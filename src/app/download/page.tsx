import type { Metadata } from 'next';

import { WaitlistInline } from '@/components/Forms';
import { DailyScreen, ReaderScreen } from '@/components/home/AppScreens';
import ChatDemo from '@/components/home/ChatDemo';
import { IconPlay } from '@/components/Icons';
import Iphone from '@/components/Iphone';
import { Split } from '@/components/Split';
import { DAILY, portrait } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Download — join the waitlist',
  description: 'Ask a Philosopher is coming to Google Play. Join the waitlist and we will email you once, on launch day.',
};

export default function DownloadPage() {
  const marcus = DAILY.find((d) => d.cite.startsWith('Meditations II.1'))!;
  const epictetus = DAILY.find((d) => d.cite.startsWith('Enchiridion'))!;
  const nietzsche = DAILY.find((d) => d.authorId === 'nietzsche')!;
  return (
    <>
      {/* Owner refs: "Investing for those who take it seriously", Atmos, Carely */}
      <section className="dl-hero">
        <div className="container gx-head">
          <span className="gr-eyebrow" data-reveal="fade" data-now="">
            <b>✦</b> Download
          </span>
          <Split as="h1" className="wl-title" text="Coming soon to *Google Play.*" now delay={0.1} />
          <p className="wl-lede" data-reveal="up" data-now="" data-delay="0.3">
            We’re putting the finishing touches on the Android app. Leave your email and we’ll write once, on the day it’s ready.
          </p>
          <div className="dl-form" data-reveal="up" data-now="" data-delay="0.4">
            <WaitlistInline />
          </div>
          <div className="dl-store" data-reveal="fade" data-now="" data-delay="0.5">
            <span className="dl-badge" aria-label="Google Play, coming soon">
              <IconPlay size={18} />
              <span>
                <small>Coming soon on</small>
                Google Play
              </span>
            </span>
            <span className="small muted">Android first. Other platforms later.</span>
          </div>
        </div>
        <div className="container">
          <div className="gx-stage dl-stage" data-reveal="up" data-now="" data-delay="0.3" aria-hidden="true">
            <div className="gx-ph l">
              <Iphone>
                <ReaderScreen book="The Enchiridion" section={epictetus.cite.split(' · ')[0]} quote={epictetus.quote} author="Epictetus" />
              </Iphone>
            </div>
            <div className="gx-ph m">
              <Iphone>
                <ChatDemo quote={marcus.quote} cite={marcus.cite} portrait={portrait('marcus-aurelius')} />
              </Iphone>
            </div>
            <div className="gx-ph r">
              <Iphone>
                <DailyScreen quote={nietzsche.quote} cite={nietzsche.cite} question={nietzsche.question} portrait={portrait('nietzsche')} name="Nietzsche" />
              </Iphone>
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
