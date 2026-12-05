import type { Metadata } from 'next';
import Link from 'next/link';

import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = { title: 'Privacy Policy', description: 'How Ask a Philosopher handles your data: what we collect, why, who processes it, and your rights.' };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="4 December 2026"
      intro={
        <p>
          In short: your chats, Notebook, highlights and memories are private to you. We collect only what the app needs to work, we never sell your data, and you can export or delete it at any time. This policy covers the Ask a Philosopher Android app and this website.
        </p>
      }
      sections={[
        {
          id: 'who',
          title: 'Who we are',
          body: (
            <p>
              Ask a Philosopher (“we”, “us”) is operated by <strong>[operator’s legal name and address — to be added]</strong>, the controller of your personal data. You can reach us through the <Link href="/contact">contact page</Link>.
            </p>
          ),
        },
        {
          id: 'collect',
          title: 'What we collect',
          body: (
            <>
              <h3>When you create an account</h3>
              <ul>
                <li>Your email address and password (the password is stored only as a secure hash by our sign-in provider), or your Google account email if you sign in with Google.</li>
                <li>Your first name and the interests and philosophers you pick during onboarding.</li>
              </ul>
              <h3>When you use the app</h3>
              <ul>
                <li>Your conversations with philosophers, Mentor sessions, debates and group chats.</li>
                <li>Your Notebook entries, highlights, saved passages and reading progress.</li>
                <li>For Premium: the long-term memories a philosopher keeps about your earlier conversations. You can view, edit or delete them, or turn memory off.</li>
                <li>Daily usage counts, so we can apply the free plan’s limits.</li>
              </ul>
              <h3>On this website</h3>
              <ul>
                <li>If you join the waitlist: your email, and optionally your first name and favourite philosopher.</li>
                <li>If you contact us: your email, optional name, and your message.</li>
              </ul>
              <p>We do not use advertising trackers on the website or in the app.</p>
            </>
          ),
        },
        {
          id: 'use',
          title: 'How we use it',
          body: (
            <ul>
              <li>To run the app: keep you signed in, save your chats and Notebook, and sync them across your devices.</li>
              <li>To generate philosophers’ replies (see “AI replies” below).</li>
              <li>To apply plan limits and manage your Premium subscription.</li>
              <li>To answer your support messages and, if you joined the waitlist, to send one launch email.</li>
            </ul>
          ),
        },
        {
          id: 'ai',
          title: 'AI replies',
          body: (
            <>
              <p>
                Replies are written by AI models run by third-party providers (currently Groq and, as a fallback, OpenRouter). To write a reply we send the provider: the philosopher’s instructions, passages from their books, your conversation, and your <strong>first name</strong>. We never send your email address or account ID.
              </p>
              <p>
                We ask providers not to keep prompts beyond short-term abuse checks and not to train on them, where their settings allow. <strong>[To confirm before launch: the final retention and training settings of each provider.]</strong>
              </p>
              <p>Philosophers are AI personas. Their answers can be wrong; real quotations are marked and link to their source.</p>
            </>
          ),
        },
        {
          id: 'processors',
          title: 'Who processes your data',
          body: (
            <ul>
              <li>
                <strong>Supabase</strong> — database, sign-in and file storage, hosted in the European Union (Ireland).
              </li>
              <li>
                <strong>Groq, OpenRouter</strong> — AI replies, as described above.
              </li>
              <li>
                <strong>Google</strong> — Google sign-in (if you choose it) and Google Play billing for Premium. We never see your card details.
              </li>
              <li>
                <strong>Vercel</strong> — hosting of this website.
              </li>
              <li>
                <strong>[Email provider — to be added]</strong> — sending account and launch emails.
              </li>
            </ul>
          ),
        },
        {
          id: 'retention',
          title: 'How long we keep it',
          body: (
            <ul>
              <li>Account data: until you delete your account. When you delete it, your chats, Notebook, highlights and memories are deleted, and the sign-in record is removed within 30 days.</li>
              <li>Waitlist emails: until the launch email is sent, or until you ask us to remove you.</li>
              <li>Support messages: as long as needed to help you, and no longer than [period — to be added].</li>
            </ul>
          ),
        },
        {
          id: 'rights',
          title: 'Your rights',
          body: (
            <>
              <p>Wherever you live, you can:</p>
              <ul>
                <li>
                  <strong>Export</strong> your data as a file: Settings → Your data → Export.
                </li>
                <li>
                  <strong>Delete</strong> your account and data: Settings → Your data → Delete account.
                </li>
                <li>Correct your profile, view and delete memories, or turn memory off.</li>
                <li>Ask us what we hold about you, or object to how we use it, through the contact page.</li>
              </ul>
              <p>If you are in the EU, UK or a similar jurisdiction, you can also complain to your data protection authority.</p>
            </>
          ),
        },
        {
          id: 'children',
          title: 'Children',
          body: <p>Ask a Philosopher is made for curious readers. Younger readers should use it with a parent or guardian. <strong>[Age rules — to be confirmed in legal review.]</strong></p>,
        },
        {
          id: 'changes',
          title: 'Changes to this policy',
          body: <p>If we change how we handle your data, we will update this page and, for important changes, tell you in the app before they take effect.</p>,
        },
      ]}
    />
  );
}
