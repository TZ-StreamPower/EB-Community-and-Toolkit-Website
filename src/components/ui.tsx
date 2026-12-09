import { useEffect, useRef, useState, type ReactNode } from 'react';
import { memberById, useDemo } from '../store/demo';
import type { ReviewState } from '../data/types';
import { Blob, LineArt, pickArt, type Art } from './lineart';

/* ---------- Icons (iteration 3): thin single-weight line icons, flat ends, a little quirky ---------- */
const paths: Record<string, ReactNode> = {
  search: <><circle cx="10.5" cy="10.5" r="6" /><path d="M15 15l5.5 5.5" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  heart: <path d="M12 19.5S5 15 5 9.8A3.6 3.6 0 0 1 12 8a3.6 3.6 0 0 1 7 1.8C19 15 12 19.5 12 19.5z" />,
  bookmark: <path d="M7 3v18l5-5 5 5V3" />,
  flag: <path d="M6 21V4h11l-2.5 4 2.5 4H6" />,
  comment: <><path d="M4 5h16v11h-8l-4 3.5V16H4z" /><path d="M8 9.5h6" /></>,
  mic: <><path d="M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0z" /><path d="M6 11a6 6 0 0 0 12 0M12 17v4M8.5 21h7" /></>,
  shield: <path d="M12 3l7 2.5V12c0 4-3 7.2-7 9-4-1.8-7-5-7-9V5.5z" />,
  info: <><circle cx="12" cy="12" r="8.5" /><path d="M12 10.5V17M12 7v1.5" /></>,
  alert: <><path d="M12 4 3 20h18z" /><path d="M12 10v5M12 16.5V18" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  lock: <><path d="M8 11V7.5a4 4 0 0 1 8 0" /><path d="M6 11h12v9H6zM12 14v3" /></>,
  eye: <><path d="M2.5 12S6 6 12 6s9.5 6 9.5 6S18 18 12 18 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="2.5" /></>,
  users: <><path d="M9 4v5M3.5 19a5.5 5.5 0 0 1 11 0" /><path d="M16.5 6.5v4M16 13.5a4.5 4.5 0 0 1 4.5 4.5" /></>,
  profile: <><path d="M12 3v6" /><path d="M5 20a7 7 0 0 1 14 0" /></>,
  home: <><path d="M4 20v-9.5L12 4l8 6.5V20" /><path d="M10 20v-5h4" /></>,
  map: <><path d="M3.5 6.5 9 4.5l6 2 5.5-2v13l-5.5 2-6-2-5.5 2z" /><path d="M9 4.5v13M15 6.5v13" /></>,
  file: <><path d="M6 3h9l3 3v15H6z" /><path d="M9 9h6M9 12h6M9 15h3.5" /></>,
  folder: <><path d="M3.5 6.5h6l2 2h9v11h-17z" /><path d="M3.5 11h17" /></>,
  tool: <><path d="M15 4l5 5-10.5 10.5H4.5v-5z" /><path d="M12.5 6.5l5 5" /></>,
  leaf: <><path d="M5 19c0-8 6-13.5 15-14.5C19 13 14 19 5 19z" /><path d="M5 19l7.5-7.5" /></>,
  menu: <path d="M4 9h16M4 15h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  settings: <><path d="M4 7h6M14 7h6M4 17h10M18 17h2" /><circle cx="12" cy="7" r="2" /><circle cx="16" cy="17" r="2" /></>,
  arrow: <path d="M3 12h17.5M16.5 8l4 4-4 4" />,
  back: <path d="M21 12H3.5M7.5 8l-4 4 4 4" />,
  upload: <path d="M12 16V4.5M7.5 9 12 4.5 16.5 9M4.5 15v5h15v-5" />,
  edit: <><path d="M4.5 19.5h4l10-10-4-4-10 10z" /><path d="M12.5 7.5l4 4" /></>,
  history: <><circle cx="12" cy="12" r="8.5" /><path d="M12 6.5V12H7.5" /></>,
  phone: <><path d="M5 15v-3a7 7 0 0 1 14 0v3" /><path d="M5 13.5h2.5V19H5zM16.5 13.5H19V19h-2.5z" /></>,
  spark: <><path d="M9 17.5h6M10 20.5h4" /><path d="M9 15c0-2-3-3.5-3-7a6 6 0 0 1 12 0c0 3.5-3 5-3 7z" /></>,
  trash: <><path d="M4.5 6.5h15M9.5 6.5V4h5v2.5M6.5 6.5 7.5 20h9l1-13.5" /><path d="M10.5 10v6.5M13.5 10v6.5" /></>,
  text: <path d="M5 7V5h14v2M12 5v14M9 19h6" />,
  mail: <><path d="M4 6h16v12H4z" /><path d="M4 6l8 7 8-7" /></>,
  time: <><circle cx="12" cy="12" r="8.5" /><path d="M12 6.5V12H7.5" /></>,
  bag: <><path d="M5 9h14v11H5z" /><path d="M9 9V6.5a3 3 0 0 1 6 0" /></>,
};

export function Icon({ name, size = 20, label }: { name: keyof typeof paths | string; size?: number; label?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="butt" strokeLinejoin="miter" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} style={{ flex: 'none' }}>
      {paths[name]}
    </svg>
  );
}

/** A line icon sitting on a soft matcha blob (reward-tier style). */
export function BlobIcon({ name, seed = 0 }: { name: string; seed?: number }) {
  return (
    <span className="blob-icon" aria-hidden="true">
      <Blob seed={seed} />
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="butt" strokeLinejoin="miter">{paths[name]}</svg>
    </span>
  );
}

/* ---------- Avatar & byline ---------- */
export function Avatar({ id, name, size }: { id?: string; name?: string; size?: 'lg' }) {
  const m = id ? memberById(id) : undefined;
  const label = name ?? m?.name ?? '?';
  const hue = m?.avatarHue ?? 120;
  const initials = label.replace(/\(.*\)/, '').trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  return (
    <span className={`avatar ${size ?? ''}`} style={{ background: `hsl(${hue} 35% 85%)` }} aria-hidden="true">
      {initials}
    </span>
  );
}

const roleLabel: Record<string, string> = { patient: 'Living with EB', carer: 'Carer', maker: 'Maker', organisation: 'Professional' };

export function Byline({ id, name, date, extra }: { id: string; name?: string; date?: string; extra?: ReactNode }) {
  const m = memberById(id);
  return (
    <div className="byline">
      <Avatar id={id} name={name} />
      <span>
        <b style={{ color: 'var(--ink)' }}>{name ?? m?.name}</b>
        {m && <span className="muted"> · {roleLabel[m.role]}</span>}
        {date && <span className="muted"> · {date}</span>}
        {extra}
      </span>
    </div>
  );
}

/* ---------- Status ---------- */
const reviewLabel: Record<ReviewState, string> = {
  concept: 'Concept',
  'review-pending': 'Review pending',
  'professional-review': 'In professional review',
  reviewed: 'Reviewed',
};
export function ReviewStatus({ state }: { state: ReviewState }) {
  return <span className={`status ${state}`}>{reviewLabel[state]}</span>;
}
export const reviewText = reviewLabel;

export function ProtoTag({ children = 'Prototype data' }: { children?: ReactNode }) {
  return <span className="tag proto" title="Mock data for the demo. Not a real record.">{children}</span>;
}

/* ---------- Notice ---------- */
export function Notice({ kind = 'info', title, children, icon }: { kind?: 'info' | 'safety' | 'ok' | 'proto'; title?: string; children?: ReactNode; icon?: string }) {
  const ic = icon ?? (kind === 'safety' ? 'alert' : kind === 'ok' ? 'check' : kind === 'proto' ? 'spark' : 'info');
  return (
    <div className={`notice ${kind}`} role={kind === 'safety' ? 'note' : undefined}>
      <Icon name={ic} />
      <div>
        {title && <strong>{title}</strong>}
        {children}
      </div>
    </div>
  );
}

/* ---------- Tabs ---------- */
export function Tabs<T extends string>({ tabs, value, onChange, label }: { tabs: { id: T; label: string }[]; value: T; onChange: (v: T) => void; label: string }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = -1;
    if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
    if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
    if (n >= 0) { onChange(tabs[n].id); refs.current[n]?.focus(); }
  };
  return (
    <div className="tabs" role="tablist" aria-label={label}>
      {tabs.map((t, i) => (
        <button key={t.id} ref={(el) => { refs.current[i] = el; }} role="tab" aria-selected={value === t.id} tabIndex={value === t.id ? 0 : -1} onClick={() => onChange(t.id)} onKeyDown={(e) => onKey(e, i)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

/* ---------- Dialog ---------- */
export function Dialog({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>('button, input, textarea, select, a')?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); prev?.focus(); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="dialog-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`dialog ${wide ? 'wide' : ''}`} role="dialog" aria-modal="true" aria-label={title} ref={ref}>
        <div className="row between" style={{ marginBottom: 'var(--s4)' }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><Icon name="close" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ---------- Toast ---------- */
export function Toast() {
  const { toastMsg, toastKey, clearToast } = useDemo();
  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(clearToast, 4200);
    return () => clearTimeout(t);
  }, [toastMsg, toastKey, clearToast]);
  if (!toastMsg) return null;
  return (
    <div className="toast" role="status" aria-live="polite" key={toastKey}>
      <Icon name="check" /> {toastMsg}
    </div>
  );
}

/* ---------- Voice input entry ---------- */
// Uses the browser's speech recognition where available. Otherwise explains
// that voice input is a prototype entry point.
type SR = { lang: string; interimResults: boolean; onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; onend: () => void; onerror: () => void; start: () => void; stop: () => void };
export function VoiceButton({ onText, label = 'Voice input' }: { onText: (t: string) => void; label?: string }) {
  const [listening, setListening] = useState(false);
  const toast = useDemo((s) => s.toast);
  const recRef = useRef<SR | null>(null);
  const start = () => {
    const W = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR };
    const Ctor = W.SpeechRecognition ?? W.webkitSpeechRecognition;
    if (!Ctor) { toast('Voice input is a prototype entry point. This browser has no speech recognition.'); return; }
    if (listening) { recRef.current?.stop(); return; }
    const rec = new Ctor();
    rec.lang = 'en-GB';
    rec.interimResults = false;
    rec.onresult = (e) => onText(Array.from(e.results).map((r) => r[0].transcript).join(' '));
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  };
  return (
    <button type="button" className="btn btn-secondary btn-sm" onClick={start} aria-pressed={listening}>
      <Icon name="mic" size={16} /> {listening ? 'Listening… tap to stop' : label}
    </button>
  );
}

export function SectionHead({ title, eyebrow, action }: { title: string; eyebrow?: string; action?: ReactNode }) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
      </div>
      {action}
    </div>
  );
}

export const gbp = (n: number) => `£${n.toFixed(2)}`;

/* ---------- Brand mark: a simple butterfly (EB is often called "butterfly skin") ---------- */
export function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="var(--ink)" strokeWidth="1.3">
      <path d="M19 3c7 1 11 7 10 14s-8 12-15 11S3 22 4 15 12 2 19 3z" fill="var(--matcha-200)" stroke="none" />
      <path d="M16 10v13" />
      <path d="M16 13C13 6 7 5 6 9s4 7 10 6M16 13c3-7 9-8 10-4s-4 7-10 6" />
      <path d="M16 17c-4 0-7 3-5 5s5-1 5-5M16 17c4 0 7 3 5 5s-5-1-5-5" />
    </svg>
  );
}

/* ---------- Image placeholder (lo-fi "Image / prototype") ---------- */
// Flat colour block that stands in for real photography. It carries a text
// description so the content is still clear in Simple View and to screen readers.
const tones = {
  shore: 'var(--base-100)',
  sea: 'var(--blue-100)',
  meadow: 'var(--olive-50)',
  sand: 'var(--base-200)',
} as const;
export type Tone = keyof typeof tones;
export function Placeholder({ label, tone = 'shore', ratio, icon, art, className = '', children }: { label: string; tone?: Tone; ratio?: string; icon?: string; art?: Art; className?: string; children?: ReactNode }) {
  void tone; // tones are retired in iteration 3: every sketch sits on the same pale panel
  return (
    <div className={`media ${className}`} style={{ aspectRatio: ratio }} role="img" aria-label={`${label} (sketch placeholder)`}>
      <LineArt name={art ?? pickArt(label, icon)} />
      <span className="media-label"><small>Sketch placeholder</small></span>
      {children}
    </div>
  );
}

/* ---------- Small helpers ---------- */
export function Kicker({ children }: { children: ReactNode }) {
  return <span className="kicker">{children}</span>;
}

export const relDate = (iso: string) => {
  const d = Math.round((Date.parse('2026-12-09') - Date.parse(iso)) / 86400000);
  if (d <= 0) return 'Today';
  if (d === 1) return 'Yesterday';
  if (d < 7) return `${d} days ago`;
  if (d < 14) return 'A week ago';
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};
