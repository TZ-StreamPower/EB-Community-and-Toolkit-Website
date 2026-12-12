/* The motion system on the live site.
   - Tokens: B (EB adaptation) by default, C (accessible minimal) in Simple View, and no
     motion at all when the site's "Reduce motion" setting or the OS asks for it.
   - Page transition (L1): the matrix covers the screen, the page is swapped and scrolled to
     the top underneath it, then tiles open onto the new page and its heading rises.
     On the site it plays only the first time a section is entered in a visit, and runs about
     0.4 s (Tony, 12 Dec). Later moves between sections are an instant change.
   - The core design flows (create a post, the project workspace, toolkit editing) keep a
     plain instant change, so they stay quick to work in. */

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { MatrixOverlay, type MatrixHandle } from './components/MatrixOverlay';
import { clock } from './core/clock';
import { variants, type MotionTokens } from './tokens';

/** Routes where work happens: no page transition into, out of or inside them. */
const workflow = [/^\/community\/new/, /^\/co-create\/projects\//, /^\/toolkit\/manage/, /^\/toolkit\/[^/]+\/manage/];
const isWorkflow = (path: string) => workflow.some((re) => re.test(path));
/** the top-level section of a path: "/", "/community", "/toolkit" … */
const sectionOf = (path: string) => `/${path.split('/')[1] ?? ''}`;
/** the site's matrix runs about 0.4 s in total (the playground keeps the full timing) */
const SITE_MATRIX_MS = 340;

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
    return {
      ...base,
      duration: { ...base.duration, matrix: Math.min(base.duration.matrix, SITE_MATRIX_MS) },
      reducedMotion: settings.reducedMotion || osReduced,
    };
  }, [settings.view, settings.reducedMotion, osReduced]);
}

/** The new page's main heading rises through a mask that sits on its own line (REF-01). */
function revealHeading(t: MotionTokens) {
  if (t.reducedMotion) return;
  const h = document.querySelector<HTMLElement>('#main h1');
  if (!h) return;
  const rise = Math.round(t.distance.typeRise * 100);
  clock.animate(
    h,
    [
      { transform: `translateY(${rise}%)`, clipPath: `inset(0 0 ${rise}% 0)`, opacity: t.variant === 'C' ? 0 : 1 },
      { transform: 'none', clipPath: 'inset(0 0 0 0)', opacity: 1 },
    ],
    { duration: Math.min(t.duration.typeLetter + 200, 280), easing: t.easing.type },
  );
}

/**
 * Renders the route's page and runs the transition when the path changes.
 * While the tiles cover the screen the old page stays rendered; the swap happens underneath.
 * onSwap runs at the moment of the swap (scroll to top, move focus to main).
 */
export function TransitionOutlet({ tokens, onSwap }: { tokens: MotionTokens; onSwap: (path: string) => void }): ReactNode {
  const loc = useLocation();
  const outlet = useOutlet();
  const [shown, setShown] = useState(loc.pathname);
  const frozen = useRef(outlet);
  const matrix = useRef<MatrixHandle>(null);
  const running = useRef(false);
  const visited = useRef(new Set([sectionOf(loc.pathname)]));
  const latest = useRef(loc.pathname);
  latest.current = loc.pathname;
  const tok = useRef(tokens);
  tok.current = tokens;
  const swap = useRef(onSwap);
  swap.current = onSwap;

  if (shown === loc.pathname) frozen.current = outlet;

  useEffect(() => {
    const to = loc.pathname;
    if (to === shown || running.current) return;
    const t = tok.current;
    const firstVisit = !visited.current.has(sectionOf(to));
    visited.current.add(sectionOf(to));
    if (!firstVisit || t.reducedMotion || isWorkflow(shown) || isWorkflow(to) || !matrix.current) {
      setShown(to);
      swap.current(to);
      return;
    }
    running.current = true;
    matrix.current
      .run(() => {
        setShown(latest.current);
        swap.current(latest.current);
      })
      .then(() => {
        running.current = false;
        revealHeading(tok.current);
        // a second click during the transition: show where the user ended up
        if (latest.current !== to) {
          setShown(latest.current);
          swap.current(latest.current);
        }
      });
  }, [loc.pathname, shown]);

  return (
    <>
      {shown === loc.pathname ? outlet : frozen.current}
      <MatrixOverlay ref={matrix} tokens={tokens} settle="content" />
    </>
  );
}
