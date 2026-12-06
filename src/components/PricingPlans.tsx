'use client';
// Plans (owner ref: Aurix pricing): a Monthly / Yearly switch, then two cards with price, one line,
// a full-width button, a billing note, and the list of what's included. Premium is the lit card.
import Link from 'next/link';
import { useState } from 'react';

import { FREE_FEATURES, PREMIUM_FEATURES, PRICES } from '@/lib/pricing';

import { IconCheck } from './Icons';

export default function PricingPlans({ now = false }: { now?: boolean }) {
  const [yearly, setYearly] = useState(true);
  const saving = Math.round((1 - PRICES.yearly / (PRICES.monthly * 12)) * 100);
  const timing = now ? { 'data-now': '', 'data-delay': '0.4' } : {};

  return (
    <>
      <div className="pr-switch" role="radiogroup" aria-label="Billing period" data-reveal="fade" {...timing}>
        <button type="button" role="radio" aria-checked={!yearly} onClick={() => setYearly(false)}>
          <i /> Monthly
        </button>
        <button type="button" role="radio" aria-checked={yearly} onClick={() => setYearly(true)}>
          <i /> Yearly <span>Save {saving}%</span>
        </button>
      </div>

      <div className="pr-cards" data-stagger="" {...timing}>
        <div className="pr-card">
          <span className="pr-name">Free</span>
          <div className="pr-price">
            $0 <small>forever</small>
          </div>
          <p className="pr-desc">Everything you need to start a daily practice.</p>
          <Link href="/download" className="pr-btn">
            Join the waitlist
          </Link>
          <span className="pr-note">No card needed.</span>
          <hr />
          <span className="pr-inc">Free includes</span>
          <ul>
            {FREE_FEATURES.map((f) => (
              <li key={f}>
                <IconCheck /> {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="pr-card lit">
          <div className="pr-name-row">
            <span className="pr-name">Premium</span>
            <span className="pr-tag">{PRICES.trialDays}-day free trial</span>
          </div>
          <div className="pr-price">
            <span key={String(yearly)} className="pr-num">
              ${yearly ? PRICES.yearly : PRICES.monthly}
            </span>{' '}
            <small>{yearly ? 'per year' : 'per month'}</small>
          </div>
          <p className="pr-desc">Every thinker, the full reader toolkit, and a philosopher who remembers you.</p>
          <Link href="/download" className="pr-btn">
            Start with the waitlist
          </Link>
          <span className="pr-note">{yearly ? `Billed yearly, about $${(PRICES.yearly / 12).toFixed(2)} a month.` : 'Billed monthly. Cancel any time.'}</span>
          <hr />
          <span className="pr-inc">Everything in Free, plus</span>
          <ul>
            {PREMIUM_FEATURES.map((f) => (
              <li key={f}>
                <IconCheck /> {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="pr-fine">Prices in {PRICES.currency}. Google Play shows the price in your local currency and may add tax. Cancel any time in Google Play.</p>
    </>
  );
}
