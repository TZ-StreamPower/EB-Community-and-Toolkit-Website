import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { memberById, useDemo } from '../store/demo';
import type { ReviewState } from '../data/types';

/* ---------- Icons (inline, 24px, stroke) ---------- */
const paths: Record<string, ReactNode> = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  bookmark: <path d="M6 4h12v16l-6-4-6 4z" />,
  flag: <path d="M5 21V4h11l-2 4 2 4H5" />,
  comment: <path d="M4 5h16v11H9l-5 4z" />,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
  shield: <path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></>,
  alert: <><path d="M12 3 2 20h20z" /><path d="M12 10v4M12 17v.5" /></>,
  check: <path d="m5 12 5 5 9-10" />,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6" /></>,
  map: <><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z" /><path d="M9 4v14M15 6v14" /></>,
  file: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /></>,
  tool: <path d="M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9a4 4 0 0 1-2-2z" />,
  leaf: <path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15M5 19l7-7" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  back: <path d="M19 12H5M11 6l-6 6 6 6" />,
  upload: <path d="M12 16V4M6 10l6-6 6 6M4 20h16" />,
  edit: <path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4" />,
  history: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5M12 7v5l3 2" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />,
  trash: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />,
  text: <path d="M4 7V5h16v2M12 5v14M9 19h6" />,
  share: <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6" /></>,
  chevron: <path d="m6 9 6 6 6-6" />,
  logout: <><path d="M10 4H5v16h5" /><path d="M14 8l4 4-4 4M18 12H9" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
};

/** `filled` paints the shape, for an active state (a liked heart, a saved bookmark). */
export function Icon({ name, size = 20, label, filled }: { name: keyof typeof paths | string; size?: number; label?: string; filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} style={{ flex: 'none' }}>
      {paths[name]}
    </svg>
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
/**
 * Modal focus (2.1.2, 2.4.3): on open, focus the first control inside; Tab and Shift+Tab stay
 * inside; Esc closes; on close, focus returns to whatever opened it.
 */
export function useModalFocus(open: boolean, ref: RefObject<HTMLElement | null>, onClose: () => void) {
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const focusables = () =>
      [...(ref.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])') ?? [])].filter((el) => el.getClientRects().length > 0);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { close.current(); return; }
      if (e.key !== 'Tab') return;
      const list = focusables();
      if (!list.length) return;
      const first = list[0], last = list[list.length - 1];
      const inside = ref.current?.contains(document.activeElement);
      if (e.shiftKey && (document.activeElement === first || !inside)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !inside)) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (prev && document.contains(prev)) prev.focus();
    };
  }, [open, ref]);
}

export function Dialog({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useModalFocus(open, ref, onClose);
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
  // 2.2.1: a message stays about 8 s, and does not leave while the pointer or focus is on it
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!toastMsg || held) return;
    const t = setTimeout(clearToast, 8000);
    return () => clearTimeout(t);
  }, [toastMsg, toastKey, clearToast, held]);
  if (!toastMsg) return null;
  return (
    <div className="toast" role="status" aria-live="polite" key={toastKey} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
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
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M15 15C12 7 6 3 3 5s1 9 12 10z" fill="var(--green-900)" />
      <path d="M17 15c3-8 9-12 12-10s-1 9-12 10z" fill="var(--blue-900)" />
      <path d="M15 17c-8 1-11 6-9 9s7 0 9-9z" fill="var(--green-400)" />
      <path d="M17 17c8 1 11 6 9 9s-7 0-9-9z" fill="var(--blue-400)" />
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
export function Placeholder({ label, tone = 'shore', ratio, icon, src, position, className = '', children }: { label: string; tone?: Tone; ratio?: string; icon?: string; src?: string; position?: string; className?: string; children?: ReactNode }) {
  if (src) {
    return (
      <div className={`media has-img ${className}`} style={{ aspectRatio: ratio }}>
        <img src={src} alt={label} loading="lazy" style={{ objectPosition: position }} />
        {children}
      </div>
    );
  }
  return (
    <div className={`media ${className}`} style={{ background: tones[tone], aspectRatio: ratio }} role="img" aria-label={`${label} (prototype image placeholder)`}>
      <span className="media-label">
        {icon && <Icon name={icon} size={22} />}
        <span>{label}</span>
        <small>Image · prototype</small>
      </span>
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
