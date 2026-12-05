// Portraits orbiting a centre (Cosmos reference). Pure CSS animation; server component.
export default function Orbit({ ids, children }: { ids: string[]; children: React.ReactNode }) {
  const rings = [
    { r: 230, t: 70, size: 54, rev: false },
    { r: 380, t: 110, size: 66, rev: true },
    { r: 540, t: 150, size: 76, rev: false },
  ];
  let k = 0;
  const per = Math.ceil(ids.length / rings.length);
  return (
    <div className="orbit-wrap">
      <div className="orbit" aria-hidden="true">
        {rings.map((ring, ri) => {
          const mine = ids.slice(k, k + per);
          k += per;
          return (
            <div key={ri} className={`ring${ring.rev ? ' rev' : ''}`} style={{ width: ring.r * 2, height: ring.r * 2, ['--t' as string]: `${ring.t}s` }}>
              {mine.map((id, n) => {
                const a = (n / mine.length) * Math.PI * 2 + ri;
                return (
                  <span key={id} className="sat" style={{ left: ring.r + Math.cos(a) * ring.r, top: ring.r + Math.sin(a) * ring.r }}>
                    <span className="orb" style={{ width: ring.size, height: ring.size, display: 'block', ['--t' as string]: `${ring.t}s` }}>
                      <img src={`/portraits/${id}.png`} alt="" loading="lazy" />
                    </span>
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
      <div className="orbit-center">{children}</div>
    </div>
  );
}
