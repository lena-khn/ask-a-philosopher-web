import type { Metadata } from 'next';

import Faq from '@/components/Faq';
import { ContactForm } from '@/components/Forms';
import { IconBook, IconChat, IconLock } from '@/components/Icons';
import { Split } from '@/components/Split';

export const metadata: Metadata = {
  title: 'Contact & Support',
  description: 'Help with Ask a Philosopher: accounts, billing, your data, historical accuracy and more.',
};

const TOPICS_CARDS = [
  { href: '#faq', icon: <IconChat />, title: 'Using the app', text: 'Chats, the reader, the Socratic Mentor, debates and your Notebook.', cta: 'Read the FAQ' },
  { href: '/privacy', icon: <IconLock size={20} />, title: 'Your data', text: 'Export or delete everything any time in Settings → Your data.', cta: 'Privacy Policy' },
  { href: '#message', icon: <IconBook />, title: 'Report an inaccuracy', text: 'Found a quotation that doesn’t match its source? Accuracy is our first rule.', cta: 'Tell us' },
];

export default function ContactPage() {
  return (
    <>
      {/* Owner ref: Rainmaker — one painting in a rounded frame, a large line bottom left, a note and button bottom right */}
      <section className="sp-hero">
        <div className="container">
          <div className="sp-frame">
            <img src="/art/hero/oxbow.jpg" alt="" fetchPriority="high" data-zoom="" />
            <div className="sp-shade" aria-hidden="true" />
            <span className="sp-kicker">Contact &amp; Support</span>
            <Split as="h1" className="sp-title" text="How can we *help?*" now delay={0.1} />
            <div className="sp-side" data-reveal="up" data-now="" data-delay="0.4">
              <p>Questions, bugs, or a quotation you think is wrong. We read every message.</p>
              <a href="#message" className="sp-btn">
                Send a message <span aria-hidden="true">↓</span>
              </a>
            </div>
            <span className="credit sp-credit">Thomas Cole, The Oxbow, 1836</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 'clamp(40px, 6vw, 80px)' }}>
        <div className="container">
          <div className="sp-topics" data-stagger="">
            {TOPICS_CARDS.map((t, i) => (
              <a key={t.title} href={t.href} className="sp-topic">
                <span className="sp-no">{['I', 'II', 'III'][i]}</span>
                <span className="ic">{t.icon}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <span className="sp-go">
                  {t.cta} <span aria-hidden="true">→</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} id="message">
        <div className="container sp-msg">
          <div>
            <span className="gr-eyebrow" data-reveal="fade">
              <b>✦</b> Write to us
            </span>
            <Split as="h2" className="gx-title sp-h2" text="Send a *message.*" />
            <p className="gx-lede" data-reveal="up">
              Tell us what you were doing and what you expected. For billing questions, include the email on your Google Play account.
            </p>
            <ul className="sp-tips" data-stagger="">
              <li>
                <i className="quote-c" />
                Reporting a quotation? Name the book and the line, and we’ll check it against the source.
              </li>
              <li>
                <i className="doc-c" />
                For a bug, say which screen you were on and what happened.
              </li>
              <li>
                <i className="ai-c" />
                We usually reply within a few working days.
              </li>
            </ul>
          </div>
          <div className="sp-form" data-reveal="up">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} id="faq">
        <div className="container" style={{ maxWidth: 980 }}>
          <span className="gr-eyebrow" data-reveal="fade">
            <b>✦</b> FAQ
          </span>
          <Split as="h2" className="gx-title sp-h2" text="Frequently *asked.*" />
          <div style={{ marginTop: 30 }}>
            <Faq
              items={[
                { q: 'Am I really talking to Socrates?', a: 'No — and the app never pretends otherwise. Each philosopher is an AI persona built from their own writings and what historians record about them. Real quotations are marked and link to the source; everything else is labelled as documented teaching, AI interpretation, or uncertain.' },
                { q: 'Where do the books come from?', a: 'Every book is a public-domain edition, most from Project Gutenberg, usually in a classic translation. You can see the translator on each book page.' },
                { q: 'Which AI powers the replies?', a: 'Open AI models, guided by each philosopher’s texts. Only your first name is shared with the AI service, never your email.' },
                { q: 'Can I use it offline?', a: 'Reading works offline: books are kept on your phone once opened. Chats need a connection.' },
                { q: 'How do I delete my account?', a: 'In the app, open Settings → Your data → Delete account. This removes your chats, Notebook, highlights and memories.' },
                { q: 'Is it suitable for students?', a: 'Yes. It’s built for curious readers of any background. Younger readers should use it with a parent or guardian.' },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
