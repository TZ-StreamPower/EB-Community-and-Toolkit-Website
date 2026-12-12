import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { DecisionActions, guideParentId, guidesOf, includesFor, materialsEstimate, PendingReviewNote, ResourceFeedbackDialog, resourceScene, reviewGroup, SavedResourcesDrawer, sceneAlt, toolkitReview } from '../components/toolkit';
import { gbp, Icon, Notice, Placeholder, VoiceButton } from '../components/ui';
import { activityLabel, resourceKicker, resourceTypeLabel, toolkitNo } from '../data/labels';
import type { Resource, ResourceType } from '../data/types';
import { useDemo } from '../store/demo';
import { sceneUrl } from '../data/illustrations';

const types: ResourceType[] = ['solution', 'guide', 'design-file', 'template'];
const activities = ['Daily living', 'Education', 'Art & hobbies', 'Care organisation'];
const reviewGroups = ['Concept', 'Community feedback', 'Professional review'];
// The main link on a card names the activity it helps with, where we know it. Other records use their number.
const ctaLabel: Partial<Record<string, string>> = { 'r-1': 'Explore the drawing grip' };
const LAST_OPENED = 'eb-tk-last-opened';

// Search, activity and Saved stay visible. Type and review status live in Refine, once each. All filters combine (AND).
interface Filters { type: ResourceType | 'all'; activity: string; review: string; savedOnly: boolean; q: string }
// Everyday words people search with that are not in the title (from the Home search, e.g. "grip"). Keyed by record id.
const keywords: Partial<Record<string, string>> = {
  'r-1': 'grip pen pencil brush drawing holder sleeve hand art',
  'r-2': 'organiser organizer supplies dressings storage tray shelf care',
  'r-3': 'desk tray organiser organizer school study workspace laser',
  'r-4': 'worksheet form goals plan request template',
  'r-5': 'guide instructions how to make grip drawing large print screen reader',
};
const searchText = (r: Resource) => `${keywords[r.id] ?? ''} ${r.public!.goal} ${r.title} ${r.public!.summary} ${resourceTypeLabel[r.type]} ${activityLabel[r.activity]} ${includesFor(r)} ${toolkitNo(r.id)} ${toolkitNo(r.id).replace('Toolkit ', '')}`.toLowerCase();
const matches = (r: Resource, f: Filters, saved: string[]) =>
  (f.type === 'all' || r.type === f.type)
  && (f.activity === 'all' || activityLabel[r.activity] === f.activity)
  && (f.review === 'all' || reviewGroup(r.public!.review) === f.review)
  && (!f.savedOnly || saved.includes(r.id))
  && f.q.toLowerCase().split(/\s+/).filter(Boolean).every((word) => searchText(r).includes(word));
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

// Below 1100 px the preview rail is not beside the list, so Quick preview opens inside the card, next to its button.
function useNarrow() {
  const q = '(max-width: 1100px)';
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setNarrow(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return narrow;
}

// The two Toolkit modes are two pages, so they are shown as page tabs (underlined), not as buttons.
// "Contribute & manage" opens the list of all records in progress; a record's editor sits one level below it.
export function ToolkitModeSwitch({ mode }: { mode: 'use' | 'manage' }) {
  return (
    <nav className="page-tabs" aria-label="Toolkit mode">
      <Link to="/toolkit" aria-current={mode === 'use' ? 'page' : undefined}>Find & use resources</Link>
      <Link to="/toolkit/manage" aria-current={mode === 'manage' ? 'page' : undefined}>Contribute & manage</Link>
    </nav>
  );
}

/** Quick preview: fit first, then the same three routes as the record page. Shared by the rail and the inline narrow-screen version. */
function Preview({ r, onAsk, onOpen }: { r: Resource; onAsk: () => void; onOpen: () => void }) {
  const pub = r.public!;
  const est = materialsEstimate(pub.materials);
  return (
    <div className="stack">
      <div>
        <h3 style={{ margin: '0 0 4px' }}>{r.title}</h3>
        <p className="xs muted" style={{ margin: 0 }}>{toolkitNo(r.id)} · Public record {pub.version}</p>
        <p style={{ margin: '8px 0 0' }}><span className={`status ${pub.review}`}>{pub.review === 'concept' ? 'Concept' : `Concept · ${toolkitReview[pub.review]}`}</span></p>
      </div>
      <div>
        <h4>Does it fit?</h4>
        <ul className="tk-fit">{pub.suitableFor.slice(0, 2).map((t) => <li key={t}><Icon name="check" size={16} /><span>{t}</span></li>)}</ul>
        <ul className="tk-fit">{pub.notSuitableFor.slice(0, 2).map((t) => <li key={t}><Icon name="alert" size={16} /><span>Not for: {t}</span></li>)}</ul>
      </div>
      <PendingReviewNote c={pub} />
      {r.type === 'solution' ? <DecisionActions res={r} c={pub} onAsk={onAsk} headingLevel={3} /> : null}
      <p className="xs muted" style={{ margin: 0 }}>
        <b>Package:</b> {[
          pub.files.length ? plural(pub.files.length, 'demo file') : '',
          pub.materials.length ? `materials estimate ${gbp(est.total)}${est.unknown.length ? ' + unknown items' : ''}` : '',
          pub.steps.length ? plural(pub.steps.length, 'making step') : '',
        ].filter(Boolean).join(' · ') || 'Guide only'} · {r.licence}
      </p>
      <Link className="btn btn-secondary btn-block" to={`/toolkit/${r.id}`} onClick={onOpen}>Open the full record<span className="visually-hidden">: {r.title}</span></Link>
    </div>
  );
}

export default function ToolkitLibrary() {
  const resources = useDemo((s) => s.resources);
  const saved = useDemo((s) => s.savedResourceIds);
  const toggleSaveResource = useDemo((s) => s.toggleSaveResource);
  const toast = useDemo((s) => s.toast);
  // Query, filters and the previewed record live in the address, so Back from a record restores exactly this view.
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const rawType = params.get('type') as ResourceType | null;
  const type: ResourceType | 'all' = rawType && types.includes(rawType) ? rawType : 'all';
  const activity = activities.includes(params.get('activity') ?? '') ? params.get('activity')! : 'all';
  const review = reviewGroups.includes(params.get('review') ?? '') ? params.get('review')! : 'all';
  const savedOnly = params.get('saved') === '1';
  const selId = params.get('sel');
  const set = (next: Record<string, string | null>) => {
    const p = new URLSearchParams(params);
    for (const [k, v] of Object.entries(next)) { if (v === null || v === '' || v === 'all') p.delete(k); else p.set(k, v); }
    setParams(p, { replace: true });
  };
  const setQ = (v: string) => set({ q: v });

  const [savedOpen, setSavedOpen] = useState(false);
  const view = useDemo((s) => s.settings.view);
  // Refine starts closed on narrow screens and in Simple View, so the first results are on the first screen.
  const [refineOpen, setRefineOpen] = useState(false);
  const narrow = useNarrow();
  const [inlineOpen, setInlineOpen] = useState<string | null>(null);
  const order = ['r-1', 'r-5', 'r-4', 'r-2', 'r-3'];
  const rank = (id: string) => (order.indexOf(id) + 1) || 99;
  const published = resources.filter((r) => r.public).sort((a, b) => rank(a.id) - rank(b.id));
  const byId = (id?: string) => published.find((r) => r.id === id);
  const [dlg, setDlg] = useState<null | 'feedback' | 'adaptation-request'>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const filters: Filters = { type, activity, review, savedOnly, q };
  const list = published.filter((r) => matches(r, filters, saved));
  // How many results each option would give with the other filters left as they are.
  const count = (change: Partial<Filters>) => published.filter((r) => matches(r, { ...filters, ...change }, saved)).length;
  const active = [
    activity !== 'all' && { key: 'activity', label: activity, remove: () => set({ activity: null }) },
    type !== 'all' && { key: 'type', label: resourceTypeLabel[type], remove: () => set({ type: null }) },
    review !== 'all' && { key: 'review', label: review, remove: () => set({ review: null }) },
    savedOnly && { key: 'saved', label: 'Saved only', remove: () => set({ saved: null }) },
    q.trim() !== '' && { key: 'q', label: `“${q.trim()}”`, remove: () => setQ('') },
  ].filter((a): a is { key: string; label: string; remove: () => void } => !!a);
  // The preview follows the results: if a filter hides the previewed record, the first result is shown instead.
  const sel: Resource | undefined = list.find((r) => r.id === selId) ?? list[0];
  const savedCount = saved.filter((id) => published.some((r) => r.id === id)).length;
  const toggleSave = (r: Resource) => {
    toast(saved.includes(r.id) ? `Removed “${r.title}” from saved resources` : `Saved “${r.title}”. Open Saved resources to find it again.`);
    toggleSaveResource(r.id);
  };
  const clear = () => { setParams(new URLSearchParams(), { replace: true }); requestAnimationFrame(() => searchRef.current?.focus()); };
  const refineOn = [type !== 'all', review !== 'all'].filter(Boolean).length;
  const remember = (id: string) => { try { sessionStorage.setItem(LAST_OPENED, id); } catch { /* private mode */ } };
  const preview = (r: Resource) => {
    if (narrow) setInlineOpen(inlineOpen === r.id ? null : r.id);
    set({ sel: r.id });
  };

  // Coming back from a record (Back button), focus returns to the link that opened it.
  useEffect(() => {
    let id: string | null = null;
    try { id = sessionStorage.getItem(LAST_OPENED); sessionStorage.removeItem(LAST_OPENED); } catch { /* private mode */ }
    if (id) requestAnimationFrame(() => document.getElementById(`tk-open-${id}`)?.focus());
  }, []);

  return (
    <div className="container">
      <header className="page-head">
        <h1>Solutions Library</h1>
        <p className="lede">Find something that helps with an activity, check whether it fits you, then ask for a change, find a maker nearby or make it yourself.</p>
        <div style={{ marginTop: 'var(--s5)' }}><ToolkitModeSwitch mode="use" /></div>
      </header>

      {/* The four steps come before the results, short enough to skip. */}
      <ol className="tk-how" aria-label="How the toolkit works">
        {[['Check', 'who it suits and what is still uncertain'], ['Adapt', 'ask privately for a change'], ['Make', 'yourself or with a maker nearby'], ['Improve', 'share what worked']].map(([k, d], i) => (
          <li key={k}><span className="tk-how-n">{i + 1}</span><b>{k}</b> <span className="muted">{d}</span></li>
        ))}
      </ol>

      {/* Voice input is one of the platform-wide access features: the search can be spoken as well as typed. */}
      <div className="row tk-search-row">
        <div className="search" style={{ flex: '1 1 320px', maxWidth: 820 }}>
          <Icon name="search" />
          <label className="visually-hidden" htmlFor="tq">Search the library</label>
          <input id="tq" ref={searchRef} className="input" placeholder="Search by activity, tool or number, e.g. drawing or 005" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <VoiceButton label="Search by voice" onText={(t) => setQ(t.trim())} />
        <button className="chip" aria-haspopup="dialog" aria-expanded={savedOpen} onClick={() => setSavedOpen(true)}><Icon name="bookmark" size={14} /> Saved ({savedCount})</button>
      </div>
      <div className="chips tk-activity" role="group" aria-label="Activity" style={{ margin: 'var(--s4) 0 var(--s5)' }}>
        {['all', ...activities].map((a) => {
          const n = count({ activity: a });
          return <button key={a} className="chip" aria-pressed={activity === a} disabled={n === 0 && activity !== a} onClick={() => set({ activity: a })}>{a === 'all' ? 'All activities' : a} <span className="tk-chip-n">{n}</span></button>;
        })}
      </div>

      <div className="three-col">
        <aside aria-labelledby="refine-h">
          <h2 id="refine-h" style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--fs-md)' }}>
            <span className="tk-refine-label">Refine</span>
            <button type="button" className="btn btn-secondary btn-block tk-refine-toggle" aria-expanded={refineOpen} aria-controls="refine-panel" onClick={() => setRefineOpen(!refineOpen)}>
              <span>Refine{refineOn > 0 && <span className="tk-count"> {plural(refineOn, 'filter')} on</span>}</span>
              <span className={refineOpen ? 'tk-rot-up' : 'tk-rot-down'}><Icon name="arrow" size={16} /></span>
            </button>
          </h2>
          <div id="refine-panel" className="panel stack tk-refine-panel" data-open={refineOpen} data-simple={view === 'simple'} style={{ padding: 'var(--s4)' }}>
            <div><h4>Resource type</h4><ul className="side-list">
              {types.map((t) => { const n = count({ type: t }); return <li key={t}><button aria-pressed={type === t} disabled={n === 0 && type !== t} onClick={() => set({ type: type === t ? null : t })}>{resourceTypeLabel[t]}<span className="tk-count">{n}</span></button></li>; })}
            </ul></div>
            <hr />
            <div><h4>Review status</h4><ul className="side-list">
              {reviewGroups.map((g) => { const n = count({ review: g }); return <li key={g}><button aria-pressed={review === g} disabled={n === 0 && review !== g} onClick={() => set({ review: review === g ? null : g })}>{g}<span className="tk-count">{n}</span></button></li>; })}
            </ul></div>
            <hr />
            <label className="row small" style={{ gap: 'var(--s2)' }}><input type="checkbox" checked={savedOnly} onChange={(e) => set({ saved: e.target.checked ? '1' : null })} /> Saved only ({count({ savedOnly: true })})</label>
            <button className="btn btn-quiet btn-sm" onClick={clear}>Clear filters</button>
          </div>
        </aside>

        <section aria-labelledby="res-h">
          <div className="row between"><h2 id="res-h" style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--fs-md)' }}>Resources for everyday life</h2><span className="xs muted" role="status">{active.length ? `${list.length} of ${plural(published.length, 'example resource')}` : plural(list.length, 'example resource')}</span></div>
          {active.length > 0 && (
            <div className="tk-active" role="group" aria-label="Active filters">
              {active.map((a) => <button key={a.key} className="chip" onClick={a.remove} aria-label={`Remove filter: ${a.label}`}>{a.label} <Icon name="close" size={14} /></button>)}
              {active.length > 1 && <button className="btn btn-quiet btn-sm" onClick={clear}>Clear all</button>}
            </div>
          )}
          <div className="stack">
            {list.map((r, i) => {
              const pub = r.public!;
              const isSel = !narrow && sel?.id === r.id;
              const parent = byId(guideParentId(r));
              const guides = guidesOf(published, r.id);
              const open = narrow && inlineOpen === r.id;
              return (
                // Only the links and buttons act. A click elsewhere on the card does nothing, so the destination is always predictable.
                <article key={r.id} className={`card flat ${isSel ? 'selected' : ''}`} aria-current={isSel ? 'true' : undefined}>
                  <span className="kicker">{resourceKicker[r.type]}</span>
                  <div className="row" style={{ alignItems: 'flex-start', marginTop: 'var(--s3)', flexWrap: 'nowrap' }}>
                    <div className="thumb"><Placeholder label={sceneAlt[resourceScene(r)] ?? r.title} tone={(['sea', 'meadow', 'sand'] as const)[i % 3]} src={sceneUrl(resourceScene(r))} /></div>
                    <div style={{ minWidth: 0 }}>
                      <h3 style={{ margin: '0 0 4px' }}><Link id={`tk-open-${r.id}`} className="tk-titlelink" to={`/toolkit/${r.id}`} onClick={() => remember(r.id)}>{r.title}</Link></h3>
                      <p className="small muted" style={{ margin: '0 0 6px' }}>{pub.summary}</p>
                      <p className="xs" style={{ margin: 0 }}><b>Includes:</b> {includesFor(r)}</p>
                      {guides.map((g) => <p key={g.id} className="small tk-guide-link"><Icon name="file" size={14} /> <Link to={`/toolkit/${g.id}`} onClick={() => remember(g.id)}>Read the illustrated guide</Link> <span className="xs muted">· {toolkitNo(g.id)}, reviewed separately</span></p>)}
                      {parent && <p className="small tk-guide-link"><Icon name="back" size={14} /> Guide for <Link to={`/toolkit/${parent.id}`} onClick={() => remember(parent.id)}>{toolkitNo(parent.id)} · {parent.title}</Link></p>}
                    </div>
                  </div>
                  <div className="card-foot">
                    <span className="xs muted">{toolkitNo(r.id)} · {pub.version} · {toolkitReview[pub.review]}</span>
                    <div className="row">
                      <button className="btn btn-quiet btn-sm" aria-pressed={saved.includes(r.id)} onClick={() => toggleSave(r)}><Icon name="bookmark" size={16} /> {saved.includes(r.id) ? 'Saved' : 'Save'}<span className="visually-hidden"> {r.title}</span></button>
                      {narrow
                        ? <button className="btn btn-secondary btn-sm" aria-expanded={open} aria-controls={`pv-${r.id}`} onClick={() => preview(r)}>Quick preview<span className="visually-hidden"> of {r.title}</span></button>
                        : <button className="btn btn-secondary btn-sm" aria-pressed={isSel} aria-controls="tk-preview" onClick={() => preview(r)}>Quick preview<span className="visually-hidden"> of {r.title}</span></button>}
                      {ctaLabel[r.id] && <Link className="btn btn-primary btn-sm" to={`/toolkit/${r.id}`} onClick={() => remember(r.id)}>{ctaLabel[r.id]}</Link>}
                    </div>
                  </div>
                  {narrow && <div id={`pv-${r.id}`} className="tk-inline-preview" hidden={!open}>{open && <Preview r={r} onAsk={() => setDlg('adaptation-request')} onOpen={() => remember(r.id)} />}</div>}
                </article>
              );
            })}
            {list.length === 0 && (
              <div className="empty tk-empty">
                <h3>No resources match yet</h3>
                <p>Try removing a filter. If nothing here fits, tell the community what you need: a need you share can become a co-created solution in this library.</p>
                <div className="row">
                  <button className="btn btn-secondary" onClick={clear}>Clear filters ({published.length})</button>
                  <Link className="btn btn-primary" to="/community/new?type=need">Share a need</Link>
                </div>
                <p className="xs">Makers only see a need after you switch on maker collaboration for it.</p>
              </div>
            )}
          </div>
        </section>

        {!narrow && (
          <aside id="tk-preview" className="panel blue sticky stack" aria-label="Quick preview">
            <span className="kicker">Quick preview</span>
            <p className="visually-hidden" role="status">{sel ? `Preview shows ${sel.title}` : 'Nothing to preview'}</p>
            {sel && sel.public
              ? <Preview r={sel} onAsk={() => setDlg('adaptation-request')} onOpen={() => remember(sel.id)} />
              : <p className="small" style={{ margin: 0 }}>Nothing to preview. When results are listed, choose Quick preview on one to see who it suits and what you can do next.</p>}
          </aside>
        )}
      </div>
      {sel && <ResourceFeedbackDialog res={sel} kind={dlg ?? 'feedback'} open={!!dlg} onClose={() => setDlg(null)} />}

      <SavedResourcesDrawer open={savedOpen} onClose={() => setSavedOpen(false)} onShowOnlySaved={() => set({ saved: '1' })} />

      <div style={{ marginTop: 'var(--s6)' }}><Notice kind="proto">Toolkit records are prototype examples. Concepts are not clinically validated. Check suitability with your own care team.</Notice></div>
    </div>
  );
}
