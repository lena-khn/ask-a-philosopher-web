// A full iPhone (Pro) frame drawn in CSS: titanium edge, black bezel, Dynamic Island, side buttons
// and status bar. Width comes from --pw on the element, so it scales cleanly everywhere.
import type { CSSProperties, ReactNode } from 'react';

export default function Iphone({ children, className, style, label }: { children: ReactNode; className?: string; style?: CSSProperties; label?: string }) {
  return (
    <div className={`iphone${className ? ` ${className}` : ''}`} style={style} role={label ? 'img' : undefined} aria-label={label}>
      <span className="iphone-btn a" aria-hidden="true" />
      <span className="iphone-btn b" aria-hidden="true" />
      <span className="iphone-btn c" aria-hidden="true" />
      <span className="iphone-btn d" aria-hidden="true" />
      <div className="iphone-screen">
        <div className="iphone-status" aria-hidden="true">
          <span>9:41</span>
          <span className="iphone-island" />
          <span className="iphone-icons">
            <svg viewBox="0 0 18 12" width="17" height="11">
              <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor" />
              <rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor" />
              <rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor" />
              <rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" />
            </svg>
            <svg viewBox="0 0 26 12" width="24" height="11">
              <rect x="0.5" y="0.5" width="22" height="11" rx="3.2" fill="none" stroke="currentColor" opacity="0.45" />
              <rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor" />
              <rect x="23.6" y="4" width="1.8" height="4" rx="0.9" fill="currentColor" opacity="0.45" />
            </svg>
          </span>
        </div>
        <div className="iphone-content">{children}</div>
        <span className="iphone-home" aria-hidden="true" />
      </div>
    </div>
  );
}
