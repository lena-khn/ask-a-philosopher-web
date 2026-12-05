import type { Metadata } from 'next';
import Link from 'next/link';

import Faq from '@/components/Faq';
import { ContactForm } from '@/components/Forms';
import { IconBook, IconChat, IconLock } from '@/components/Icons';
import PageHero from '@/components/PageHero';
import { Split } from '@/components/Split';

export const metadata: Metadata = {
  title: 'Contact & Support',
  description: 'Help with Ask a Philosopher: accounts, billing, your data, historical accuracy and more.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact & Support" title="How can we *help?*" lead="Questions, bugs, a quotation you think is wrong — we read every message." art="pericles" />

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="container">
          <div className="support-grid" data-stagger="">
            <a href="#faq" className="card">
              <span className="ic">
                <IconChat />
              </span>
              <h3 className="h3" style={{ fontSize: 24 }}>
                Using the app
              </h3>
              <p className="body small" style={{ margin: 0 }}>
                Chats, the reader, the Socratic Mentor, debates and your Notebook.
              </p>
            </a>
            <Link href="/privacy" className="card">
              <span className="ic">
                <IconLock size={20} />
              </span>
              <h3 className="h3" style={{ fontSize: 24 }}>
                Your data
              </h3>
              <p className="body small" style={{ margin: 0 }}>
                Export or delete everything any time in Settings → Your data.
              </p>
            </Link>
            <a href="#message" className="card">
              <span className="ic">
                <IconBook />
              </span>
              <h3 className="h3" style={{ fontSize: 24 }}>
                Report an inaccuracy
              </h3>
              <p className="body small" style={{ margin: 0 }}>
                Found a quotation that doesn’t match its source? Tell us — accuracy is our first rule.
              </p>
            </a>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} id="message">
        <div className="container pp-grid">
          <div>
            <span className="eyebrow" data-reveal="fade">
              Write to us
            </span>
            <Split as="h2" className="h2" text="Send a message" />
            <p className="lead" data-reveal="up" style={{ marginTop: 20 }}>
              Tell us what you were doing and what you expected. For billing questions, include the email on your Google Play account.
            </p>
          </div>
          <div data-reveal="up">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} id="faq">
        <div className="container" style={{ maxWidth: 980 }}>
          <span className="eyebrow" data-reveal="fade">
            FAQ
          </span>
          <Split as="h2" className="h2" text="Frequently asked" />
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
