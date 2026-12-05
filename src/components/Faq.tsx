export type QA = { q: string; a: React.ReactNode };

export default function Faq({ items }: { items: QA[] }) {
  return (
    <div className="faq" data-stagger="">
      {items.map((it) => (
        <details key={it.q}>
          <summary>{it.q}</summary>
          <div className="a">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
