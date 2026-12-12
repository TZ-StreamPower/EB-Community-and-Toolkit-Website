import { emblems, emblemTones, glyphs, type EmblemName } from './glyphs';
import './icons.css';

export { glyphs, emblems };
export type { GlyphName, EmblemName } from './glyphs';

/** Functional icon, 24px grid. `filled` = the active state (saved, liked). */
export function NouveauIcon({ name, size = 20, label, filled = false, className = '' }: { name: string; size?: number; label?: string; filled?: boolean; className?: string }) {
  const markup = glyphs[name];
  if (!markup) return null;
  return (
    <svg
      className={`ni ${filled ? 'is-filled' : ''} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}

/** Section emblem: an arched medallion for section entries and empty states. */
export function Emblem({ name, size = 64, label }: { name: EmblemName | string; size?: number; label?: string }) {
  const e = emblems[name];
  if (!e) return null;
  const t = emblemTones[e.tone];
  const style = { '--ne-bg': t.bg, '--ne-line': t.line, '--ne-fill': t.fill, '--ne-fill2': t.fill2, '--ne-accent': t.accent, '--ne-petal': t.petal ?? t.fill2 } as React.CSSProperties;
  return (
    <svg
      className="ne"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      style={style}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: e.art }}
    />
  );
}
