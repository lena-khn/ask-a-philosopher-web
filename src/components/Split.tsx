// Text that rises word by word (animated by Motion.tsx). Words between *asterisks* (one or several) are set in gold.
import type { ElementType } from 'react';

/** Splits text into words; words between *asterisks* are marked as accent. */
function parse(text: string) {
  const out: { text: string; accent: boolean }[] = [];
  let accent = false;
  for (const w of text.split(/\s+/).filter(Boolean)) {
    if (w.startsWith('*')) accent = true;
    out.push({ text: w.replace(/\*/g, ''), accent });
    if (/\*[.,!?:;]?$/.test(w)) accent = false;
  }
  return out;
}

export function Split({ text, as: Tag = 'span', className, delay, now }: { text: string; as?: ElementType; className?: string; delay?: number; now?: boolean }) {
  const words = parse(text);
  return (
    <Tag className={className} data-split="" data-delay={delay} data-now={now ? '' : undefined} aria-label={text.replace(/\*/g, '')}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="w">
            <span className={w.accent ? 'gold' : undefined}>{w.text}</span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  );
}
