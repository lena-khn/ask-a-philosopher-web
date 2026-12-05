import { Split } from './Split';

export default function PageHero({ eyebrow, title, lead, children, art }: { eyebrow: string; title: string; lead?: string; children?: React.ReactNode; art?: string }) {
  return (
    <section className="page-hero">
      {art && (
        <div className="page-hero-art" aria-hidden="true">
          <img src={`/art/${art}.jpg`} alt="" data-zoom="" />
        </div>
      )}
      <div className="grid-lines" />
      <div className="container" style={{ position: 'relative' }}>
        <span className="eyebrow" data-reveal="fade" data-now="">
          {eyebrow}
        </span>
        <Split as="h1" className="h1" text={title} now delay={0.1} />
        {lead && (
          <p className="lead" data-reveal="up" data-now="" data-delay="0.35" style={{ marginTop: 26 }}>
            {lead}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
