'use client';
import Link from 'next/link';
import { useState } from 'react';

import { IconArrow } from './Icons';

type State = { kind: 'idle' | 'sending' | 'ok' | 'err'; msg?: string };

async function send(url: string, data: Record<string, unknown>): Promise<State> {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const json = await res.json().catch(() => ({}));
    return json.ok ? { kind: 'ok' } : { kind: 'err', msg: json.error ?? 'Something went wrong. Please try again.' };
  } catch {
    return { kind: 'err', msg: 'No connection. Please check your internet and try again.' };
  }
}

/** Hidden from people; bots fill it in and are quietly ignored. */
const Honeypot = () => (
  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }} />
);

export function WaitlistForm({ thinkers }: { thinkers: { id: string; name: string }[] }) {
  const [state, setState] = useState<State>({ kind: 'idle' });

  if (state.kind === 'ok')
    return (
      <div className="card" style={{ padding: 32 }}>
        <span className="lbl">
          <i className="quote-c" /> You’re on the list
        </span>
        <h3 className="h3" style={{ margin: '18px 0 10px' }}>
          Thank you. We’ll write once — on launch day.
        </h3>
        <p className="body" style={{ margin: 0 }}>
          Meanwhile, meet the thinkers you’ll be talking to.
        </p>
        <Link href="/philosophers" className="btn btn-secondary" style={{ marginTop: 22 }}>
          Explore the philosophers <IconArrow />
        </Link>
      </div>
    );

  return (
    <form
      className="form"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setState({ kind: 'sending' });
        setState(
          await send('/api/waitlist', {
            email: f.get('email'),
            firstName: f.get('firstName'),
            favourite: f.get('favourite'),
            consent: f.get('consent') === 'on',
            website: f.get('website'),
          }),
        );
      }}
    >
      <Honeypot />
      <div className="row2">
        <label className="field">
          First name <span className="muted">(optional)</span>
          <input className="input" name="firstName" autoComplete="given-name" maxLength={60} />
        </label>
        <label className="field">
          Who do you want to ask first?
          <select className="input" name="favourite" defaultValue="">
            <option value="">I’m not sure yet</option>
            {thinkers.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="field">
        Email
        <input className="input" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
      </label>
      <label className="check">
        <input type="checkbox" name="consent" required />
        <span>
          Email me when Ask a Philosopher launches. One email, no newsletter. See the <Link href="/privacy" style={{ textDecoration: 'underline' }}>Privacy Policy</Link>.
        </span>
      </label>
      {state.kind === 'err' && (
        <p className="form-msg err" role="alert">
          {state.msg}
        </p>
      )}
      <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }} disabled={state.kind === 'sending'}>
        {state.kind === 'sending' ? 'Joining…' : 'Join the waitlist'} <IconArrow />
      </button>
    </form>
  );
}

export const TOPICS = ['Help with the app', 'Account & data', 'Billing', 'Historical accuracy', 'Press & partnerships', 'Something else'];

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: 'idle' });
  if (state.kind === 'ok')
    return (
      <div className="card" style={{ padding: 32 }}>
        <span className="lbl">
          <i className="quote-c" /> Message sent
        </span>
        <h3 className="h3" style={{ margin: '18px 0 10px' }}>
          Thank you — we read every message.
        </h3>
        <p className="body" style={{ margin: 0 }}>
          We usually reply within a few working days.
        </p>
      </div>
    );
  return (
    <form
      className="form"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setState({ kind: 'sending' });
        setState(await send('/api/contact', Object.fromEntries(f.entries())));
      }}
    >
      <Honeypot />
      <div className="row2">
        <label className="field">
          Name <span className="muted">(optional)</span>
          <input className="input" name="name" autoComplete="name" maxLength={80} />
        </label>
        <label className="field">
          Email
          <input className="input" name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <label className="field">
        Topic
        <select className="input" name="topic" defaultValue={TOPICS[0]}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="field">
        Message
        <textarea className="input" name="message" required minLength={10} maxLength={5000} placeholder="Tell us what happened, or what you’d like to see." />
      </label>
      {state.kind === 'err' && (
        <p className="form-msg err" role="alert">
          {state.msg}
        </p>
      )}
      <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }} disabled={state.kind === 'sending'}>
        {state.kind === 'sending' ? 'Sending…' : 'Send message'} <IconArrow />
      </button>
    </form>
  );
}

/** One-line waitlist form for the home page: email and a join button in one pill, consent below. */
export function WaitlistInline() {
  const [state, setState] = useState<State>({ kind: 'idle' });
  if (state.kind === 'ok')
    return (
      <p className="wl-done" role="status">
        <i className="quote-c" /> You’re on the list. We’ll write once, on launch day.
      </p>
    );
  return (
    <form
      className="wl-form"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setState({ kind: 'sending' });
        setState(await send('/api/waitlist', { email: f.get('email'), consent: f.get('consent') === 'on', website: f.get('website') }));
      }}
    >
      <Honeypot />
      <div className="wl-pill">
        <label className="sr-only" htmlFor="wl-email">
          Email
        </label>
        <input id="wl-email" name="email" type="email" required autoComplete="email" placeholder="Enter your email" />
        <button type="submit" disabled={state.kind === 'sending'}>
          {state.kind === 'sending' ? 'Joining…' : 'Join waitlist'}
        </button>
      </div>
      <label className="wl-consent">
        <input type="checkbox" name="consent" required />
        <span>
          Email me once when it launches. <Link href="/privacy">Privacy Policy</Link>
        </span>
      </label>
      {state.kind === 'err' && (
        <p className="form-msg err" role="alert">
          {state.msg}
        </p>
      )}
    </form>
  );
}
