// Infinite marquee: the content is rendered twice so the loop is seamless.
export default function Marquee({ children, speed = 40, gap = 48, reverse, className }: { children: React.ReactNode; speed?: number; gap?: number; reverse?: boolean; className?: string }) {
  const style = { ['--speed' as string]: `${speed}s`, ['--gap' as string]: `${gap}px` };
  return (
    <div className={`marquee${reverse ? ' reverse' : ''}${className ? ' ' + className : ''}`} style={style}>
      <div className="marquee-track">{children}</div>
      <div className="marquee-track" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
