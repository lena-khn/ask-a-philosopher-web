'use client';
import Link from 'next/link';
import { useLayoutEffect, useRef, useState } from 'react';

import { FREE_FEATURES, PREMIUM_FEATURES, PRICES } from '@/lib/pricing';

import { IconArrow, IconCheck } from './Icons';

export default function PricingPlans() {
  const [yearly, setYearly] = useState(true);
  const bar = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 5, width: 0 });
  const saving = Math.round((1 - PRICES.yearly / (PRICES.monthly * 12)) * 100);

  useLayoutEffect(() => {
    const btn = bar.current?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
    if (btn) setPill({ left: btn.offsetLeft, width: btn.offsetWidth });
  }, [yearly]);

  return (
    <>
      <div className="center" style={{ marginBottom: 44 }} data-reveal="fade" data-now="" data-delay="0.4">
        <div className="billing" ref={bar} role="group" aria-label="Billing period">
          <span className="pill" style={{ left: pill.left, width: pill.width }} />
          <button aria-pressed={!yearly} onClick={() => setYearly(false)}>
            Monthly
          </button>
          <button aria-pressed={yearly} onClick={() => setYearly(true)}>
            Yearly <span className="save">SAVE {saving}%</span>
          </button>
        </div>
      </div>
      <div className="plans" data-stagger="" data-now="" data-delay="0.5">
        <div className="card plan">
          <span className="eyebrow plain">Free</span>
          <div className="price">
            $0<small>forever</small>
          </div>
          <p className="body" style={{ margin: 0 }}>
            Everything you need to start a daily practice. No card, no trial clock.
          </p>
          <hr className="rule" />
          <ul>
            {FREE_FEATURES.map((f) => (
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
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span className="eyebrow plain gold">Premium</span>
            <span className="badge">{PRICES.trialDays}-day free trial</span>
          </div>
          <div className="price">
            <span className="price-num" key={String(yearly)}>
              ${yearly ? PRICES.yearly : PRICES.monthly}
            </span>
            <small>{yearly ? `a year · $${(PRICES.yearly / 12).toFixed(2)} a month` : 'a month'}</small>
          </div>
          <p className="body" style={{ margin: 0 }}>
            Every thinker, the full reader toolkit, and a philosopher who remembers you.
          </p>
          <hr className="rule" />
          <ul>
            <li>
              <IconCheck /> Everything in Free
            </li>
            {PREMIUM_FEATURES.map((f) => (
              <li key={f}>
                <IconCheck /> {f}
              </li>
            ))}
          </ul>
          <Link href="/download" className="btn btn-primary">
            Start with the waitlist <IconArrow />
          </Link>
        </div>
      </div>
      <p className="center small muted" style={{ marginTop: 22 }}>
        Prices in {PRICES.currency}. Google Play shows the price in your local currency and may add tax. Cancel any time in Google Play.
      </p>
    </>
  );
}
