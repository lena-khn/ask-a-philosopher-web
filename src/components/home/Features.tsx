'use client';
// Pinned horizontal scroll through the four v1 features (Morelli / awsmd references). Stacks on small screens.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

import { IconBook, IconColumns, IconFeather, IconQuestion } from '../Icons';

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    title: 'The Library',
    text: 'Every book is public domain and free to read, even offline. Select any line and ask the author what they meant — or have it explained simply.',
    art: 'parnassus',
    credit: 'Raphael, The Parnassus, 1511',
    Icon: IconBook,
    ui: [
      ['Meditations', 'Book IV · 27 min left'],
      ['Explain simply', 'What does “the ruling faculty” mean?'],
    ],
  },
  {
    title: 'Socratic Mentor',
    text: 'Bring a real problem. Socrates won’t hand you an answer: he asks, tests and asks again, until you find it yourself.',
    art: 'death-of-socrates',
    credit: 'Jacques-Louis David, The Death of Socrates, 1787',
    Icon: IconQuestion,
    ui: [
      ['Socrates', 'And is a successful thief successful?'],
      ['You', 'No… so success isn’t just getting what I want.'],
    ],
  },
  {
    title: 'The Symposium',
    text: 'Seat two thinkers at the same table — Nietzsche against Epictetus on ambition — and watch them truly disagree. You judge the debate.',
    art: 'mosaic',
    credit: 'Plato’s Academy, Roman mosaic from Pompeii',
    Icon: IconColumns,
    ui: [
      ['Nietzsche vs Epictetus', 'Is ambition a virtue?'],
      ['Round 2 of 3', 'Your verdict decides the winner'],
    ],
  },
  {
    title: 'Notebook & Daily passage',
    text: 'One real passage every morning with a question to sit with, and a private notebook for your answers, highlights and saved quotes.',
    art: 'meditation',
    credit: 'Rembrandt, Philosopher in Meditation, 1632',
    Icon: IconFeather,
    ui: [
      ['Today’s question', 'What is worrying you that is not in your power?'],
      ['Notebook', '12 reflections · 34 highlights'],
    ],
  },
];

export default function Features() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      const t = track.current!;
      const distance = () => t.scrollWidth - window.innerWidth;
      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: { trigger: wrap.current, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      t.querySelectorAll<HTMLElement>('.feature-art img').forEach((img) => {
        gsap.fromTo(img, { xPercent: -8, scale: 1.15 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: img.closest('.feature'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="features-pin" ref={wrap}>
      <div className="features-stage">
        <div className="features-track" ref={track}>
          {FEATURES.map((f, n) => (
            <article key={f.title} className="feature">
              <div className="feature-art">
                <img src={`/art/${f.art}.jpg`} alt={f.credit} loading="lazy" />
              </div>
              <div className="feature-body">
                <div className="row" style={{ justifyContent: 'space-between' }}>
                  <span className="feature-num">0{n + 1}</span>
                  <span className="orb" style={{ width: 52, height: 52, display: 'grid', placeItems: 'center', color: 'var(--gold)' }}>
                    <f.Icon size={22} />
                  </span>
                </div>
                <div>
                  <h3 className="h3" style={{ fontSize: 'clamp(30px, 3vw, 46px)', marginBottom: 16 }}>
                    {f.title}
                  </h3>
                  <p className="body" style={{ margin: 0 }}>
                    {f.text}
                  </p>
                </div>
                <div className="feature-ui">
                  {f.ui.map(([a, b]) => (
                    <div key={a} className="ui-card">
                      <span className="serif">{a}</span>
                      <span style={{ marginLeft: 'auto', textAlign: 'right' }}>{b}</span>
                    </div>
                  ))}
                  <span className="credit" style={{ marginTop: 6 }}>
                    {f.credit}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
