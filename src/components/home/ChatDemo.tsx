'use client';
// A chat as it looks in the app: the quotation is exact text from the bundled book (verified at sync time),
// and every part of the answer carries its label (rule 4: quotation / documented teaching / AI interpretation).
import { useEffect, useRef, useState } from 'react';

import { IconArrow, IconBook } from '../Icons';

type Props = { quote: string; cite: string; portrait: string };

export default function ChatDemo({ quote, cite, portrait }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timers: ReturnType<typeof setTimeout>[] = [];
    const play = () => {
      timers.forEach(clearTimeout);
      setStep(0);
      const at = [400, 1300, 3000, 3900, 5400, 6000];
      timers = at.map((t, i) => setTimeout(() => setStep(i + 1), t));
    };
    const io = new IntersectionObserver(([e]) => e.isIntersecting && play(), { threshold: 0.45 });
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="phone" ref={ref} data-reveal="up">
      <div className="phone-screen">
        <div className="phone-head">
          <span className="orb" style={{ width: 42, height: 42 }}>
            <img src={portrait} alt="" />
          </span>
          <div>
            <div className="name">Marcus Aurelius</div>
            <div className="status">Stoicism · answers from the Meditations</div>
          </div>
        </div>
        <div className="phone-body" aria-live="polite">
          {step >= 1 && <div className="bubble me">I dread Monday mornings. Work is full of difficult people. How do I stop letting them ruin my week?</div>}
          {step === 2 && (
            <div className="typing" aria-label="Typing">
              <span />
              <span />
              <span />
            </div>
          )}
          {step >= 3 && (
            <div className="bubble them">
              <span className="tag">
                <i className="quote-c" /> Direct quotation
              </span>
              <div className="quote">“{quote}”</div>
              <span className="src">
                <IconBook size={14} /> {cite}
              </span>
            </div>
          )}
          {step === 4 && (
            <div className="typing" aria-label="Typing">
              <span />
              <span />
              <span />
            </div>
          )}
          {step >= 5 && (
            <div className="bubble them">
              <span className="tag">
                <i className="ai-c" /> AI interpretation
              </span>
              <span>
                I wrote that to myself, not to you — as preparation, not complaint. Expect the difficulty before you arrive, and it loses its power to surprise you. Their rudeness is theirs; your work is still yours to do well.
              </span>
            </div>
          )}
        </div>
        <div className="follow">
          {step >= 6 && (
            <>
              <span>Open the passage</span>
              <span>What if it’s my boss?</span>
              <span>Ask Epictetus instead</span>
            </>
          )}
        </div>
        <div className="composer">
          Ask Marcus anything…
          <b>
            <IconArrow size={16} />
          </b>
        </div>
      </div>
    </div>
  );
}
