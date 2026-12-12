/* The playground demos. Each one shows one mechanism from the references, using the
   reusable components in ../components. None of them starts on its own: every demo
   waits for a Play button, a scroll or a drag. */

import { useCallback, useEffect, useRef, useState } from 'react';
import { MatrixOverlay, type MatrixHandle } from '../components/MatrixOverlay';
import { Depixelate } from '../components/Depixelate';
import { MaskedText } from '../components/MaskedText';
import { FanStack } from '../components/FanStack';
import { SpineShelf, type ShelfItem } from '../components/SpineShelf';
import { archive, fanItems, heroImages } from '../archive';
import type { MotionTokens } from '../tokens';

export interface DemoProps {
  tokens: MotionTokens;
  /** bumps when the global Replay is pressed */
  replay: number;
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Run fn when the global Replay is pressed (not on first render: nothing autoplays). */
function useReplay(replay: number, fn: () => void) {
  const first = useRef(replay);
  const f = useRef(fn);
  f.current = fn;
  useEffect(() => {
    if (replay !== first.current) f.current();
  }, [replay]);
}

/* ---------- 1. Matrix page transition (REF-01 R1-M2 + R1-M3) ---------- */

const pages = [
  { title: 'Community', sub: 'Stories, questions and needs from people living with EB.', img: heroImages[0] },
  { title: 'Toolkit Library', sub: 'Open designs, guides and templates, reviewed together.', img: heroImages[1] },
];

export function MatrixDemo({ tokens, replay }: DemoProps) {
  const matrix = useRef<MatrixHandle>(null);
  const [page, setPage] = useState(0);
  const [play, setPlay] = useState(0);
  const [erase, setErase] = useState(0);
  const [hold, setHold] = useState(false);
  const busy = useRef(false);

  const go = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    const t = tokens;
    // phase 1 (REF-01 37 s): the old text erases right to left
    if (!t.reducedMotion && t.variant !== 'C') {
      setErase((e) => e + 1);
      await wait(Math.min(420, pages[page].title.length * t.stagger.letter * 0.7 + 160));
    }
    await matrix.current?.run(() => {
      setErase(0);
      setHold(true);
      setPage((p) => 1 - p);
    });
    // the title rises once the tiles have opened (REF-01 53–55 s)
    setHold(false);
    setPlay((p) => p + 1);
    busy.current = false;
  }, [tokens, page]);

  useReplay(replay, go);

  const p = pages[page];
  return (
    <div className="lab-page" data-page={page}>
      <div className="lab-page-head">
        <MaskedText
          key={`t${page}`}
          as="h3"
          className="lab-page-title"
          text={tokens.variant === 'A' ? `${p.title}©` : p.title}
          mode={erase ? 'erase' : 'rise'}
          play={erase || play}
          hold={hold}
          tokens={tokens}
        />
        <MaskedText
          key={`s${page}`}
          as="p"
          className="lab-page-sub"
          text={p.sub}
          mode={erase ? 'erase' : 'type'}
          play={erase || play}
          hold={hold}
          delay={erase ? 0 : tokens.duration.typeLetter + 120}
          tokens={tokens}
        />
      </div>
      <img className="lab-page-img" src={p.img} alt="" />
      <MatrixOverlay ref={matrix} tokens={tokens} settle={tokens.variant === 'A' ? 'colour' : 'content'} />
      <div className="lab-stage-actions">
        <button type="button" className="m-btn m-btn--primary" onClick={go}>
          Go to {pages[1 - page].title} →
        </button>
      </div>
    </div>
  );
}

/* ---------- 2. Image de-pixelation (REF-01 R1-M5) ---------- */

export function DepixDemo({ tokens, replay }: DemoProps) {
  const [play, setPlay] = useState(0);
  const [i, setI] = useState(2);
  useReplay(replay, () => setPlay((p) => p + 1));
  return (
    <div className="lab-depix">
      <Depixelate
        src={heroImages[i]}
        alt="An illustration from the EB site"
        tokens={tokens}
        play={play}
        className="lab-depix-img"
        ground={tokens.variant === 'A' ? '#141414' : '#dde4eb'}
      />
      <div className="lab-stage-actions">
        <button type="button" className="m-btn m-btn--primary" onClick={() => setPlay((p) => p + 1)}>
          Play reveal
        </button>
        <button
          type="button"
          className="m-btn"
          onClick={() => {
            setI((x) => (x + 1) % heroImages.length);
            setPlay((p) => p + 1);
          }}
        >
          Next image
        </button>
      </div>
    </div>
  );
}

/* ---------- 3. Masked typography (REF-01 R1-M2 phase 4) ---------- */

export function TypeDemo({ tokens, replay }: DemoProps) {
  const [play, setPlay] = useState(0);
  const [mode, setMode] = useState<'rise' | 'erase'>('rise');
  useReplay(replay, () => {
    setMode('rise');
    setPlay((p) => p + 1);
  });
  return (
    <div className="lab-type">
      <MaskedText as="h3" className="lab-type-title" text="A Living Archive" mode={mode} play={play} tokens={tokens} />
      <MaskedText
        as="p"
        className="lab-type-sub"
        text="Made with people living with EB, kept open for the next person."
        mode={mode === 'rise' ? 'type' : 'erase'}
        play={play}
        delay={mode === 'rise' ? tokens.duration.typeLetter + 140 : 0}
        tokens={tokens}
      />
      <div className="lab-stage-actions">
        <button
          type="button"
          className="m-btn m-btn--primary"
          onClick={() => {
            setMode('rise');
            setPlay((p) => p + 1);
          }}
        >
          Play in
        </button>
        <button
          type="button"
          className="m-btn"
          onClick={() => {
            setMode('erase');
            setPlay((p) => p + 1);
          }}
        >
          Play out
        </button>
      </div>
    </div>
  );
}

/* ---------- 4. Layered cards on scroll (REF-01 R1-M1) ---------- */

export function FanDemo({ tokens }: DemoProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const get = useCallback(() => scroller.current, []);
  return (
    <div className="lab-fan" ref={scroller} tabIndex={0} aria-label="Scrollable list of projects. Scroll to fan the cards.">
      <p className="lab-hint">Scroll inside this frame. Hover or Tab to a card to open its fan without scrolling.</p>
      <FanStack items={fanItems} tokens={tokens} scroller={get} />
      <p className="lab-hint">End of list</p>
    </div>
  );
}

/* ---------- 5. Spatial shelf (REF-02) ---------- */

export function ShelfDemo({ tokens }: DemoProps) {
  const [opened, setOpened] = useState<string>('');
  return (
    <div className="lab-shelf">
      <SpineShelf
        items={archive}
        tokens={tokens}
        label="Open-source archive"
        anchor={tokens.variant === 'A' ? 0.42 : 0.5}
        onOpen={(it) => setOpened(it.title)}
      />
      <p className="lab-hint" aria-live="polite">
        {opened ? `Open pressed: ${opened}. The combined demo below shows where this leads.` : 'Drag, swipe, click a spine, or use the arrow keys.'}
      </p>
    </div>
  );
}

/* ---------- 6. Combined: "A Living Archive" ---------- */

export function CombinedDemo({ tokens }: DemoProps) {
  const matrix = useRef<MatrixHandle>(null);
  const [view, setView] = useState<{ kind: 'shelf' } | { kind: 'detail'; index: number }>({ kind: 'shelf' });
  const [play, setPlay] = useState(0);
  const [lastIndex, setLastIndex] = useState(0);
  const [hold, setHold] = useState(false);
  const [pix, setPix] = useState(0);
  const back = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  const open = async (_it: ShelfItem, index: number) => {
    await matrix.current?.run(
      () => {
        setLastIndex(index);
        setHold(true);
        setView({ kind: 'detail', index });
        // the image starts refining under the tiles, so they open onto a mosaic of it
        setPix((p) => p + 1);
      },
      { direction: 'up' },
    );
    setHold(false);
    setPlay((p) => p + 1);
    // the user pressed Open, so moving focus to the new view's heading follows their action
    document.getElementById('lab-detail-title')?.focus();
  };
  const close = async () => {
    await matrix.current?.run(() => setView({ kind: 'shelf' }), { direction: 'down' });
    document.querySelector<HTMLElement>('.lab-combined .m-spine-clip[aria-current="true"]')?.focus();
  };

  const rec = view.kind === 'detail' ? archive[view.index] : null;
  return (
    <div className="lab-combined">
      {rec ? (
        <article className="lab-detail">
          <button type="button" ref={back} className="m-btn" onClick={close}>
            ← Back to the archive
          </button>
          <div className="lab-detail-grid">
            <Depixelate src={rec.src} alt={rec.alt} tokens={tokens} play={pix} className="lab-detail-img" ground={tokens.variant === 'A' ? '#141414' : '#dde4eb'} />
            <div className="lab-detail-text">
              <p className="lab-detail-kind">{rec.kind}</p>
              <h3 id="lab-detail-title" tabIndex={-1} ref={title} className="lab-detail-title">
                <MaskedText text={rec.title} mode="rise" play={play} hold={hold} tokens={tokens} />
              </h3>
              <MaskedText as="p" className="lab-detail-summary" text={rec.summary} mode="type" play={play} hold={hold} delay={tokens.duration.typeLetter + 200} tokens={tokens} />
              <p className="lab-detail-meta">{rec.meta}</p>
            </div>
          </div>
        </article>
      ) : (
        <SpineShelf items={archive} tokens={tokens} label="Archive shelf" initial={lastIndex} onOpen={open} anchor={0.5} />
      )}
      <MatrixOverlay ref={matrix} tokens={tokens} settle="content" />
    </div>
  );
}
