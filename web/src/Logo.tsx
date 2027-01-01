import { useState } from 'react';
import { logoSrc, type Firm, type LogoIndex } from './data';
import { initials } from './format';

/** The firm's icon, or its initials when there's no usable icon (no website, fetch failed, or under 32 px). */
export default function Logo({ firm, logos, size }: { firm: Firm; logos: LogoIndex; size: number }) {
  const rec = logos[firm.id];
  const [broken, setBroken] = useState(false);
  const style = { width: size, height: size, fontSize: Math.round(size * 0.42) };
  if (rec && rec.px >= 32 && !broken) {
    return (
      <span className={`logo${rec.tone === 'light' ? ' logo-light' : ''}`} style={style}>
        <img src={logoSrc(rec.file)} alt="" loading="lazy" onError={() => setBroken(true)} />
      </span>
    );
  }
  return (
    <span className="logo logo-mono" style={style} aria-hidden="true">
      {initials(firm.name)}
    </span>
  );
}
