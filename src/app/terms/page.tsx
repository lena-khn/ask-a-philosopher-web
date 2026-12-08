import type { Metadata } from 'next';
import Link from 'next/link';

import LegalPage from '@/components/LegalPage';
import { PRICES } from '@/lib/pricing';

export const metadata: Metadata = { title: 'Terms of Service', description: 'The terms for using the Ask a Philosopher app and website.' };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="8 December 2026"
      intro={
        <p>
          In short: the philosophers are AI interpretations, not the real people; quotations come from public-domain translations; you keep ownership of what you write; and anyone under 16 in the EU needs a parent’s or guardian’s agreement.
        </p>
      }
      sections={[
        {
          id: 'agreement',
          title: 'The agreement',
          body: (
            <p>
              These terms are between you and Ask a Philosopher (contact: askaphilosopher.app@gmail.com). By creating an account or using the app or this website, you accept them. If you don’t agree, please don’t use the service.
            </p>
          ),
        },
        {
          id: 'ai',
          title: 'Philosophers are AI personas',
          body: (
            <>
              <p>
                Every philosopher in the app is an AI persona built from their writings and the historical record. They are not the real people, and they do not speak for any person, school or religion. Answers are labelled as <strong>direct quotation</strong>, <strong>documented teaching</strong>, <strong>AI interpretation</strong> or <strong>uncertain</strong>; only direct quotations are the philosopher’s own words.
              </p>
              <p>
                AI can make mistakes. The app is for reflection and learning. It is not medical, psychological, legal or financial advice. If you are in crisis, contact local emergency services or a crisis line.
              </p>
            </>
          ),
        },
        {
          id: 'account',
          title: 'Your account',
          body: (
            <ul>
              <li>Keep your sign-in details safe; you are responsible for activity on your account.</li>
              <li>There is no minimum age. If you are under 16 and live in the European Union (or under the age of digital consent where you live), a parent or guardian must agree to these terms for you.</li>
              <li>You can delete your account at any time in Settings → Your data.</li>
            </ul>
          ),
        },
        {
          id: 'content',
          title: 'Your content',
          body: <p>You keep ownership of what you write: messages, Notebook entries and highlights. You give us permission to store and process it only to run the service for you, as described in the <Link href="/privacy">Privacy Policy</Link>.</p>,
        },
        {
          id: 'use',
          title: 'Acceptable use',
          body: (
            <ul>
              <li>Don’t use the service to break the law, harass people, or create content that harms others.</li>
              <li>Don’t try to break, overload or reverse-engineer the service, or get around plan limits.</li>
              <li>Don’t present AI answers from the app as genuine quotations of the real philosophers.</li>
            </ul>
          ),
        },
        {
          id: 'premium',
          title: 'Premium and payments',
          body: (
            <>
              <p>
                Premium costs ${PRICES.monthly} a month or ${PRICES.yearly} a year (USD; Google Play shows local prices and taxes), and starts with a {PRICES.trialDays}-day free trial. Subscriptions are billed and renewed by Google Play until you cancel in Google Play. Refunds follow Google Play’s refund policy.
              </p>
              <p>Free plan limits and Premium features may change; we will tell you in advance of changes that affect a paid subscription.</p>
            </>
          ),
        },
        {
          id: 'texts',
          title: 'Books and images',
          body: <p>The books in the library are public-domain editions, mostly from Project Gutenberg. Paintings and portraits are public-domain or Creative Commons works, credited where required. Our own designs, code, persona writing and branding belong to us.</p>,
        },
        {
          id: 'liability',
          title: 'Liability',
          body: <p>The service is provided “as is”. To the extent the law allows, we are not liable for indirect losses or for decisions you make based on AI answers. Nothing in these terms limits rights you have under the consumer law of the country where you live.</p>,
        },
        {
          id: 'end',
          title: 'Ending the agreement',
          body: <p>You can stop using the service and delete your account at any time. We may suspend accounts that break these terms. We will give notice before closing the service, where possible.</p>,
        },
        {
          id: 'law',
          title: 'Governing law and contact',
          body: (
            <p>
              If you live in the EU, the UK or another country whose consumer law protects you, that law applies and you can bring a claim in your local courts. Questions? Email askaphilosopher.app@gmail.com or use the <Link href="/contact">contact page</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
