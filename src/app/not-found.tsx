import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="nf">
      <div>
        <span className="eyebrow plain">404 · Aporia</span>
        <h1 className="display" style={{ margin: '20px 0' }}>
          This page <span className="gold">does not exist.</span>
        </h1>
        <p className="lead mx-auto">Socrates would call this a fine place to start: you know that you do not know where you are.</p>
        <div className="row wrap gap-12" style={{ justifyContent: 'center', marginTop: 30 }}>
          <Link href="/" className="btn btn-primary">Back home</Link>
          <Link href="/philosophers" className="btn btn-secondary">Meet the philosophers</Link>
        </div>
      </div>
    </section>
  );
}
