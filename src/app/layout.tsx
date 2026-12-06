import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Pochaevsk } from 'next/font/google';

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Motion from '@/components/Motion';

import './globals.css';
import './components.css';
import './pages.css';

const sans = Plus_Jakarta_Sans({ variable: '--font-sans', subsets: ['latin', 'latin-ext'], weight: ['300', '400', '500', '600', '700', '800'], style: ['normal', 'italic'] });
const serif = Pochaevsk({ variable: '--font-serif', subsets: ['latin'], weight: '400', adjustFontFallback: false });

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ask-a-philosopher-web.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'Ask a Philosopher — talk with history’s great thinkers', template: '%s · Ask a Philosopher' },
  description:
    'Chat with Socrates, Marcus Aurelius, Nietzsche and 27 more thinkers. Every answer is grounded in their own words, with sources you can open. Read 241 public-domain books free.',
  applicationName: 'Ask a Philosopher',
  openGraph: { type: 'website', siteName: 'Ask a Philosopher', images: ['/art/school-of-athens.jpg'] },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#050505', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="visually-hidden">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <div className="grain" aria-hidden="true" />
        <Motion />
      </body>
    </html>
  );
}
