import PageHero from './PageHero';

export type LegalSection = { id: string; title: string; body: React.ReactNode };

export default function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: React.ReactNode; sections: LegalSection[] }) {
  return (
    <>
      <PageHero eyebrow={`Last updated ${updated}`} title={title} />
      <section className="section" style={{ paddingTop: 10 }}>
        <div className="container legal">
          <nav className="legal-toc" aria-label="On this page">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.title}
              </a>
            ))}
          </nav>
          <article className="prose" data-reveal="up" data-now="" data-delay="0.3">
            <p className="notice">
              <strong>Draft for legal review.</strong> This text describes how the app works today. It will be reviewed by a lawyer and completed with the operator’s legal details before Ask a Philosopher launches.
            </p>
            {intro}
            {sections.map((s) => (
              <section key={s.id}>
                <h2 id={s.id}>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
