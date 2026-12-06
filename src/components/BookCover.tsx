// The app's book covers, drawn like printed paperbacks (src/components/book-cover.tsx in the app):
// a painting with a title panel, a full-bleed painting, a framed plate on coloured paper, or an ornament.
import type { Book, CoverMotif } from '@/lib/data';
import { philosopher, shortTitle } from '@/lib/data';

const PAPERS = [
  { paper: '#F1E8D6', ink: '#2A1D14', accent: '#9C3B2A' },
  { paper: '#1F2E4A', ink: '#F4ECDD', accent: '#dcc08e' },
  { paper: '#B5472F', ink: '#FBF1E2', accent: '#F2C879' },
  { paper: '#E9DFC6', ink: '#1E2B24', accent: '#2F5D4A' },
  { paper: '#24392F', ink: '#F2ECD9', accent: '#D8B66A' },
  { paper: '#D9A441', ink: '#2B1B10', accent: '#7C2E1F' },
  { paper: '#4A1F2B', ink: '#F6E9DC', accent: '#E0B57A' },
  { paper: '#DCE3E4', ink: '#1C2A36', accent: '#3F6C88' },
] as const;

export function Motif({ kind, color, accent }: { kind: CoverMotif; color: string; accent: string }) {
  const p = { stroke: color, strokeWidth: 2, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const turns = (n: number) => Array.from({ length: n }, (_, i) => (360 / n) * i);
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
      {kind === 'sun' && (
        <>
          <circle cx={50} cy={50} r={19} fill={accent} />
          <circle cx={50} cy={50} r={24} {...p} />
          {turns(24).map((a, i) => (
            <path key={a} d={i % 2 ? 'M50 21V12' : 'M50 21C47 15 53 11 50 4'} {...p} transform={`rotate(${a} 50 50)`} />
          ))}
        </>
      )}
      {kind === 'lotus' && (
        <>
          <circle cx={50} cy={40} r={26} fill={accent} opacity={0.9} />
          {[-64, -42, -21, 0, 21, 42, 64].map((a) => (
            <path key={a} d="M50 78C38 62 40 42 50 28C60 42 62 62 50 78Z" {...p} transform={`rotate(${a} 50 78)`} />
          ))}
          <path d="M14 84C30 80 70 80 86 84M24 90C38 87 62 87 76 90" {...p} />
        </>
      )}
      {kind === 'wave' && (
        <>
          <circle cx={66} cy={26} r={14} fill={accent} />
          {[0, 1, 2, 3].map((r) => (
            <path key={r} d={`M${r % 2 ? -10 : 0} ${56 + r * 11} q10 -13 20 0 t20 0 t20 0 t20 0 t20 0 t20 0`} {...p} />
          ))}
          <path d="M8 50L28 26L40 40L52 22L72 48" {...p} />
        </>
      )}
      {kind === 'star' && (
        <>
          {turns(4).map((a) => (
            <path key={a} d="M50 8L80 50L50 92L20 50Z" {...p} transform={`rotate(${a / 2} 50 50)`} />
          ))}
          {turns(8).map((a) => (
            <path key={a} d="M50 30L56 44L50 50L44 44Z" fill={accent} transform={`rotate(${a} 50 50)`} />
          ))}
          <circle cx={50} cy={50} r={44} {...p} strokeWidth={1.2} />
        </>
      )}
      {kind === 'laurel' && (
        <>
          <circle cx={50} cy={52} r={13} fill={accent} />
          <path d="M48 90C20 86 12 54 26 18M52 90C80 86 88 54 74 18" {...p} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <path d={`M${18 + (i === 0 ? 6 : i === 4 ? 8 : 0)} ${28 + i * 13}c-10 -2 -13 -9 -12 -14c8 1 13 6 12 14z`} fill={color} />
              <path d={`M${82 - (i === 0 ? 6 : i === 4 ? 8 : 0)} ${28 + i * 13}c10 -2 13 -9 12 -14c-8 1 -13 6 -12 14z`} fill={color} />
            </g>
          ))}
        </>
      )}
      {kind === 'column' && (
        <>
          <circle cx={50} cy={30} r={22} fill={accent} />
          <path d="M26 90H74M30 84H70M34 84V36M66 84V36M42 80V40M50 80V40M58 80V40M28 34H72" {...p} />
          <path d="M28 34c-8 0 -8 -10 0 -10c5 0 5 6 1 6M72 34c8 0 8 -10 0 -10c-5 0 -5 6 -1 6M28 24H72" {...p} />
        </>
      )}
    </svg>
  );
}

const volumeOf = (t: string) => {
  const m = /\b(?:vol(?:ume)?\.?|band|part)\s+([\dIVX]+|one|two|three|four|five)\b/i.exec(t);
  return m ? `Volume ${m[1]}` : '';
};

export default function BookCover({ book, className, eager }: { book: Book; className?: string; eager?: boolean }) {
  const c = PAPERS[book.cover.tone % PAPERS.length];
  const name = shortTitle(book.title);
  const longest = Math.max(...name.split(/\s+/).map((w) => w.length));
  const fit = Math.min(1, 10 / longest) * (name.length > 46 ? 0.66 : name.length > 30 ? 0.78 : name.length > 18 ? 0.9 : 1);
  const author = (philosopher(book.author)?.name ?? book.author).toUpperCase();
  const vol = volumeOf(book.title);
  const layout = book.cover.image ? book.cover.layout : 'motif';
  const img = book.cover.image ? <img src={book.cover.image} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" /> : null;
  const style = { '--paper': c.paper, '--ink': c.ink, '--accent': c.accent, '--fit': fit } as React.CSSProperties;

  return (
    <div className={`cover cover--${layout}${className ? ' ' + className : ''}`} style={style} role="img" aria-label={`Cover of ${book.title}`}>
      {layout === 'full' && (
        <>
          <div className="cover-img">{img}</div>
          <div className="cover-full-shade" />
          <div className="cover-author top">{author}</div>
          <div className="cover-title light">{name}</div>
          {vol && <div className="cover-vol light">{vol}</div>}
        </>
      )}
      {layout === 'panel' && (
        <>
          <div className="cover-img panel-img">{img}</div>
          <div className="cover-panel">
            <div className="cover-rule" />
            <div className="cover-title">{name}</div>
            <div className="cover-author">{author}</div>
            {vol && <div className="cover-vol">{vol}</div>}
          </div>
        </>
      )}
      {layout === 'frame' && (
        <div className="cover-frame">
          <div className="cover-author">{author}</div>
          <div className="cover-plate">{img}</div>
          <div className="cover-title">{name}</div>
          {vol && <div className="cover-vol">{vol}</div>}
        </div>
      )}
      {layout === 'motif' && (
        <div className="cover-frame">
          <div className="cover-author">{author}</div>
          <div className="cover-motif">
            <Motif kind={book.cover.motif} color={c.ink} accent={c.accent} />
          </div>
          <div className="cover-title">{name}</div>
          {vol && <div className="cover-vol">{vol}</div>}
        </div>
      )}
      <div className="cover-gloss" />
      <div className="cover-spine" />
    </div>
  );
}
