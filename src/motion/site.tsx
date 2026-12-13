/* The motion system on the live site (Tony, 12 Dec, second pass).
   - Tokens: B (EB adaptation) by default, C (accessible minimal) in Simple View, and no
     motion at all when the site's "Reduce motion" setting or the OS asks for it.
   - No matrix page transition on the site: pages change at once (it stays in the playground).
   - Masked typography (REF-01): on every page the main heading rises letter by letter from
     its own line mask, and section headings do the same the first time they scroll into view.
   - The core design flows (create a post, the project workspace, toolkit editing) get no
     heading motion, so they stay quick to work in.

   D12 / Codex brief, P0 (13 Dec): two versions for Tony to compare.
   - Version A (default build): every navigation is instant. No heading reveal on any page,
     including first visits, Back/Forward, search and the grip → maker path. Motion stays only
     inside components the person drives themselves (the archive shelf, the Showcase fan),
     and there only as state feedback.
   - Version B (build with VITE_MOTION=B): A, plus the masked heading on a page's first visit
     in the session, reached by a link (not Back/Forward), in Standard View only.
   Simple View, the site's Reduce motion and the OS setting each switch every reveal off, and
   turning any of them on finishes a reveal that is running. */

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useLocation, useNavigationType, useOutlet } from 'react-router-dom';
import { clock } from './core/clock';
import { variants, type MotionTokens } from './tokens';

/** 'A' = instant navigation everywhere (default); 'B' = A plus a first-visit heading reveal. */
export const siteMotionVersion: 'A' | 'B' = import.meta.env.VITE_MOTION === 'B' ? 'B' : 'A';

/** Finish every heading reveal that is still running (used when Simple View or Reduce motion turns on). */
export function finishReveals() {
  document.querySelectorAll<HTMLElement>('.m-revealing').forEach((h) => h.getAnimations({ subtree: true }).forEach((a) => a.finish()));
}

/** Routes where work happens: no heading motion there. */
const workflow = [/^\/community\/new/, /^\/co-create\/projects\//, /^\/toolkit\/manage/, /^\/toolkit\/[^/]+\/manage/];
const isWorkflow = (path: string) => workflow.some((re) => re.test(path));

export function useSiteMotion(settings: { view: string; reducedMotion: boolean }): MotionTokens {
  const [osReduced, setOsReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setOsReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return useMemo(() => {
    const base = settings.view === 'simple' ? variants.C : variants.B;
    return { ...base, reducedMotion: settings.reducedMotion || osReduced };
  }, [settings.view, settings.reducedMotion, osReduced]);
}

/**
 * Letters of a heading rise from below their own line mask, left to right.
 * React owns the heading's text, so the letters are drawn on a copy laid exactly over it
 * (hidden from screen readers) while the real text is made transparent; when the last
 * letter lands the copy is removed and the real text shows again. Nothing in the page's
 * own markup changes.
 */
export function maskReveal(h: HTMLElement, t: MotionTokens, delay = 0) {
  if (t.reducedMotion || h.dataset.mReveal === 'on') return;
  const text = (h.textContent ?? '').trim();
  if (!text || text.length > 90) return;
  const cs = getComputedStyle(h);
  h.dataset.mReveal = 'on';
  const prevPos = h.style.position;
  if (cs.position === 'static') h.style.position = 'relative';
  const layer = document.createElement('span');
  layer.className = 'm-reveal-layer';
  layer.setAttribute('aria-hidden', 'true');
  layer.style.color = cs.color;
  layer.style.padding = cs.padding;
  layer.style.boxSizing = 'border-box';
  const chars: HTMLElement[] = [];
  text.split(/\s+/).forEach((word, wi, all) => {
    const w = document.createElement('span');
    w.className = 'm-word';
    for (const ch of word) {
      const m = document.createElement('span');
      m.className = 'm-char';
      const c = document.createElement('span');
      c.className = 'm-char-in';
      c.textContent = ch;
      m.appendChild(c);
      w.appendChild(m);
      chars.push(c);
    }
    layer.appendChild(w);
    if (wi < all.length - 1) layer.appendChild(document.createTextNode(' '));
  });
  h.classList.add('m-revealing');
  h.appendChild(layer);
  const rise = `${t.distance.typeRise * 100}%`;
  const frames: Keyframe[] =
    t.variant === 'C'
      ? [{ transform: `translateY(${rise})`, opacity: 0 }, { transform: 'none', opacity: 1 }]
      : [{ transform: `translateY(${rise}) rotate(${t.rotation.typeSlant}deg)` }, { transform: 'none' }];
  // long headings keep the whole reveal under about 0.9 s
  const stagger = Math.min(t.stagger.letter, 520 / Math.max(1, chars.length));
  const anims = chars.map((c, i) =>
    clock.animate(c, frames, { duration: t.duration.typeLetter, delay: delay + i * stagger, easing: t.easing.type, fill: 'backwards' }),
  );
  const done = () => {
    layer.remove();
    h.classList.remove('m-revealing');
    h.style.position = prevPos;
    delete h.dataset.mReveal;
  };
  Promise.all(anims.map((a) => a.finished)).then(done, done);
}

/** Reveal the page heading now, and section headings as they first scroll into view. */
function revealPage(t: MotionTokens) {
  const main = document.getElementById('main');
  if (!main || t.reducedMotion) return () => undefined;
  const h1 = main.querySelector<HTMLElement>('h1');
  if (h1) maskReveal(h1, t);
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        maskReveal(e.target as HTMLElement, t);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  // only headings below the first screen: the ones already visible stay still
  const fold = window.innerHeight * 0.88;
  main.querySelectorAll<HTMLElement>('h2').forEach((h) => {
    if (h.getBoundingClientRect().top > fold && !h.closest('dialog, [role="dialog"], .m-shelf')) io.observe(h);
  });
  return () => io.disconnect();
}

/** Paths already shown in this session: a page's entrance is never replayed. */
const seen = new Set<string>();

/** Renders the route's page. On a new path it reports the swap and plays the heading reveal. */
export function TransitionOutlet({ tokens, onSwap }: { tokens: MotionTokens; onSwap: (path: string) => void }): ReactNode {
  const loc = useLocation();
  const navType = useNavigationType();
  const outlet = useOutlet();
  useEffect(() => {
    onSwap(loc.pathname);
    const initialLoad = seen.size === 0;
    const firstVisit = !seen.has(loc.pathname);
    seen.add(loc.pathname);
    if (siteMotionVersion !== 'B' || tokens.variant === 'C' || tokens.reducedMotion) return;
    if (isWorkflow(loc.pathname) || (navType === 'POP' && !initialLoad) || !firstVisit) return;
    let stop: () => void = () => undefined;
    // wait one frame so the page is laid out and scrolled to the top
    const raf = requestAnimationFrame(() => (stop = revealPage(tokens)));
    return () => {
      cancelAnimationFrame(raf);
      stop();
    };
    // tokens are read once per page; a settings change applies from the next page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loc.pathname]);
  return outlet;
}
