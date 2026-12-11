import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { includesFor, localMakerLink, materialsTotal, ResourceFeedbackDialog, resourceScene, reviewGroup, SavedResourcesDrawer, sceneAlt, toolkitReview } from '../components/toolkit';
import { gbp, Icon, Notice, Placeholder, VoiceButton } from '../components/ui';
import { activityLabel, resourceKicker, resourceTypeLabel, toolkitNo } from '../data/labels';
import type { Resource, ResourceType } from '../data/types';
import { useDemo } from '../store/demo';
import { sceneUrl } from '../data/illustrations';

const typeChips: (ResourceType | 'all')[] = ['all', 'solution', 'guide', 'design-file', 'template'];
const activities = ['Daily living', 'Education', 'Art & hobbies', 'Care organisation'];
const reviewGroups = ['Concept', 'Community feedback', 'Professional review'];

// One set of filters. The three groups, "saved only" and the search all combine (AND).
interface Filters { type: ResourceType | 'all'; activity: string; review: string; savedOnly: boolean; q: string }
const searchText = (r: Resource) => `${r.title} ${r.public!.summary} ${resourceTypeLabel[r.type]} ${activityLabel[r.activity]} ${includesFor(r)} ${toolkitNo(r.id)}`.toLowerCase();
const matches = (r: Resource, f: Filters, saved: string[]) =>
  (f.type === 'all' || r.type === f.type)
  && (f.activity === 'all' || activityLabel[r.activity] === f.activity)
  && (f.review === 'all' || reviewGroup(r.public!.review) === f.review)
  && (!f.savedOnly || saved.includes(r.id))
  && f.q.toLowerCase().split(/\s+/).filter(Boolean).every((word) => searchText(r).includes(word));
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function ToolkitModeSwitch({ mode, manageId }: { mode: 'use' | 'manage'; manageId: string }) {
  return (
    <div className="seg" role="group" aria-label="Toolkit mode">
      <Link to="/toolkit" aria-current={mode === 'use' ? 'page' : undefined}>Find & use resources</Link>
      <Link to={`/toolkit/${manageId}/manage`} aria-current={mode === 'manage' ? 'page' : undefined}>Contribute & manage</Link>
    </div>
  );
}

export default function ToolkitLibrary() {
  const resources = useDemo((s) => s.resources);
  const saved = useDemo((s) => s.savedResourceIds);
  const toggleSaveResource = useDemo((s) => s.toggleSaveResource);
  const toast = useDemo((s) => s.toast);
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [type, setType] = useState<ResourceType | 'all'>('all');
  const [activity, setActivity] = useState<string>('all');
  const [review, setReview] = useState<string>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  // Below 1100 px the page is one column and the filter panel comes before the results. It starts closed there,
  // so the first results are on the first screen. On wide screens the panel is always shown.
  const [refineOpen, setRefineOpen] = useState(false);
  const order = ['r-1', 'r-5', 'r-4', 'r-2', 'r-3'];
  const rank = (id: string) => (order.indexOf(id) + 1) || 99;
  const published = resources.filter((r) => r.public).sort((a, b) => rank(a.id) - rank(b.id));
  const [selId, setSelId] = useState(published[0]?.id);
  const [dlg, setDlg] = useState<null | 'feedback' | 'adaptation-request'>(null);

  const filters: Filters = { type, activity, review, savedOnly, q };
  const list = published.filter((r) => matches(r, filters, saved));
  // How many results each option would give with the other filters left as they are.
  const count = (change: Partial<Filters>) => published.filter((r) => matches(r, { ...filters, ...change }, saved)).length;
  const active = [
    activity !== 'all' && { key: 'activity', label: activity, remove: () => setActivity('all') },
    type !== 'all' && { key: 'type', label: resourceTypeLabel[type], remove: () => setType('all') },
    review !== 'all' && { key: 'review', label: review, remove: () => setReview('all') },
    savedOnly && { key: 'saved', label: 'Saved only', remove: () => setSavedOnly(false) },
    q.trim() !== '' && { key: 'q', label: `“${q.trim()}”`, remove: () => setQ('') },
  ].filter((a): a is { key: string; label: string; remove: () => void } => !!a);
  // The selection follows the results: if a filter hides the selected record, the first result is shown instead.
  const sel: Resource | undefined = list.find((r) => r.id === selId) ?? list[0];
  const savedCount = saved.filter((id) => published.some((r) => r.id === id)).length;
  const toggleSave = (r: Resource) => {
    toast(saved.includes(r.id) ? `Removed “${r.title}” from saved resources` : `Saved “${r.title}”. Open Saved resources to find it again.`);
    toggleSaveResource(r.id);
  };
  const manageId = resources.find((r) => r.draft)?.id ?? 'r-1';
  const clear = () => { setType('all'); setActivity('all'); setReview('all'); setSavedOnly(false); setQ(''); };
  const refineOn = [activity !== 'all', type !== 'all', review !== 'all'].filter(Boolean).length;

  return (
    <div className="container">
      <header className="page-head">
        <p className="breadcrumb">Toolkit / Shared resource library</p>
        <h1>Solutions Library</h1>
        <p className="lede">Solutions, making guides, open files and tools — ready to explore, personalise and share.</p>
        <div style={{ marginTop: 'var(--s5)' }}><ToolkitModeSwitch mode="use" manageId={manageId} /></div>
      </header>

      {/* Voice input is one of the platform-wide access features: the search can be spoken as well as typed. */}
      <div className="row tk-search-row">
        <div className="search" style={{ flex: '1 1 320px', maxWidth: 820 }}>
          <Icon name="search" />
          <label className="visually-hidden" htmlFor="tq">Search the library</label>
          <input id="tq" className="input" placeholder="Search solutions, tools, tutorials or open files" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <VoiceButton label="Search by voice" onText={(t) => setQ(t.trim())} />
      </div>
      <div className="row between" style={{ margin: 'var(--s4) 0 var(--s5)' }}>
        <div className="chips">
          {typeChips.map((t) => <button key={t} className="chip" aria-pressed={type === t} onClick={() => setType(t)}>{t === 'all' ? 'All resources' : resourceTypeLabel[t]}</button>)}
        </div>
        <button className="chip" aria-haspopup="dialog" aria-expanded={savedOpen} onClick={() => setSavedOpen(true)}><Icon name="bookmark" size={14} /> Saved resources ({savedCount})</button>
      </div>

      <div className="three-col">
        <aside aria-labelledby="refine-h">
          <h2 id="refine-h" style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--fs-md)' }}>
            <span className="tk-refine-label">Refine results</span>
            <button type="button" className="btn btn-secondary btn-block tk-refine-toggle" aria-expanded={refineOpen} aria-controls="refine-panel" onClick={() => setRefineOpen(!refineOpen)}>
              <span>Refine results{refineOn > 0 && <span className="tk-count"> {plural(refineOn, 'filter')} on</span>}</span>
              <span className={refineOpen ? 'tk-rot-up' : 'tk-rot-down'}><Icon name="arrow" size={16} /></span>
            </button>
          </h2>
          <div id="refine-panel" className="panel stack tk-refine-panel" data-open={refineOpen} style={{ padding: 'var(--s4)' }}>
            <div><h4>Activity</h4><ul className="side-list">
              {['all', ...activities].map((a) => <li key={a}><button aria-pressed={activity === a} onClick={() => setActivity(a)}>{a === 'all' ? 'All activities' : a}<span className="tk-count">{count({ activity: a })}</span></button></li>)}
            </ul></div>
            <hr />
            <div><h4>Resource type</h4><ul className="side-list">
              {typeChips.slice(1).map((t) => <li key={t}><button aria-pressed={type === t} onClick={() => setType(type === t ? 'all' : t)}>{resourceTypeLabel[t as ResourceType]}<span className="tk-count">{count({ type: t })}</span></button></li>)}
            </ul></div>
            <hr />
            <div><h4>Review status</h4><ul className="side-list">
              {reviewGroups.map((g) => <li key={g}><button aria-pressed={review === g} onClick={() => setReview(review === g ? 'all' : g)}>{g}<span className="tk-count">{count({ review: g })}</span></button></li>)}
            </ul></div>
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
              const isSel = sel?.id === r.id;
              return (
                <article key={r.id} className={`card flat ${isSel ? 'selected' : ''}`}>
                  <span className="kicker">{resourceKicker[r.type]}</span>
                  <div className="row" style={{ alignItems: 'flex-start', marginTop: 'var(--s3)', flexWrap: 'nowrap' }}>
                    <div className="thumb"><Placeholder label={sceneAlt[resourceScene(r)] ?? r.title} tone={(['sea', 'meadow', 'sand'] as const)[i % 3]} src={sceneUrl(resourceScene(r))} /></div>
                    <div style={{ minWidth: 0 }}>
                      <h3 style={{ margin: '0 0 4px' }}><button className="tk-titlebtn" onClick={() => setSelId(r.id)} aria-pressed={isSel}>{r.title}</button></h3>
                      <p className="small muted" style={{ margin: '0 0 6px' }}>{pub.summary}</p>
                      <p className="xs" style={{ margin: 0 }}><b>Includes:</b> {includesFor(r)}</p>
                    </div>
                  </div>
                  <div className="card-foot">
                    <span className="xs muted">{toolkitNo(r.id)} · {pub.version} · {toolkitReview[pub.review]}</span>
                    <div className="row">
                      <button className="btn btn-quiet btn-sm" aria-pressed={saved.includes(r.id)} onClick={() => toggleSave(r)}><Icon name="bookmark" size={16} /> {saved.includes(r.id) ? 'Saved' : 'Save'}<span className="visually-hidden"> {r.title}</span></button>
                      <Link className="btn btn-secondary btn-sm" to={`/toolkit/${r.id}`}>View toolkit</Link>
                    </div>
                  </div>
                </article>
              );
            })}
            {list.length === 0 && (
              <div className="empty tk-empty">
                <h3>No resources match yet</h3>
                <p>Try removing a filter. If nothing here fits, tell the community what you need: a need you share can become a co-created solution in this library.</p>
                <div className="row">
                  <button className="btn btn-secondary" onClick={clear}>Clear filters</button>
                  <Link className="btn btn-primary" to="/community/new?type=need">Share a need</Link>
                </div>
                <p className="xs">Makers only see a need after you switch on maker collaboration for it.</p>
              </div>
            )}
          </div>
        </section>

        {!sel && (
          <aside className="panel blue sticky" aria-label="Selected toolkit">
            <span className="kicker">Selected toolkit</span>
            <p className="small" style={{ margin: '6px 0 0' }}>Nothing is selected. When results are listed, choose one to see who it suits, what the package contains and the next steps.</p>
          </aside>
        )}
        {sel && sel.public && (
          <aside className="panel blue sticky stack" aria-label="Selected toolkit">
            <div>
              <span className="kicker">Selected toolkit</span>
              <h3 style={{ margin: '6px 0 4px' }}>{sel.title}</h3>
              <p className="xs muted" style={{ margin: 0 }}>{toolkitNo(sel.id)} · Public record {sel.public.version}</p>
              <div className="row between" style={{ marginTop: 8 }}>
                <span className={`status ${sel.public.review}`}>{sel.public.review === 'concept' ? 'Concept' : `Concept · ${toolkitReview[sel.public.review]}`}</span>
                <button className="btn btn-quiet btn-sm" aria-pressed={saved.includes(sel.id)} onClick={() => toggleSave(sel)}><Icon name="bookmark" size={16} /> {saved.includes(sel.id) ? 'Saved' : 'Save'}</button>
              </div>
            </div>
            <div>
              <h4>Check suitability first</h4>
              <p className="xs bold" style={{ margin: '0 0 4px' }}>May suit</p>
              <ul className="tk-fit">{sel.public.suitableFor.slice(0, 3).map((t) => <li key={t}><Icon name="check" size={16} /><span>{t}</span></li>)}</ul>
              <p className="xs bold" style={{ margin: '0 0 4px' }}>Not suitable for</p>
              <ul className="tk-fit">{sel.public.notSuitableFor.slice(0, 3).map((t) => <li key={t}><Icon name="alert" size={16} /><span>{t}</span></li>)}</ul>
              <Link className="xs" to={`/toolkit/${sel.id}`}>Read the full suitability notes and limits</Link>
            </div>
            <hr style={{ margin: 0 }} />
            <div>
              <h4>Resources in this package</h4>
              <dl className="kv">
                <dt>Design files</dt><dd>{sel.public.files.length ? `${sel.public.files.length} · ${[...new Set(sel.public.files.map((f) => f.kind))].join(', ')}` : 'None in this record'}</dd>
                <dt>Materials</dt><dd>{sel.public.materials.length ? `${plural(sel.public.materials.length, 'item')} · about ${gbp(materialsTotal(sel.public.materials))}` : 'None needed'}</dd>
                <dt>Making guide</dt><dd>{sel.public.steps.length ? `${plural(sel.public.steps.length, 'step')}, text and pictures` : 'Not included'}</dd>
                <dt>Licence</dt><dd>{sel.licence}</dd>
              </dl>
              <p className="xs muted" style={{ marginTop: 6 }}>Example files. Costs are estimates.</p>
            </div>
            <div className="stack-sm">
              <Link className="btn btn-blue btn-block" to={`/toolkit/${sel.id}?tab=making`}>Read accessible guide</Link>
              <Link className="btn btn-secondary btn-block" to={`/toolkit/${sel.id}#package`}>Download open files</Link>
              <button className="btn btn-secondary btn-block" onClick={() => setDlg('adaptation-request')}>Request personalised adaptation</button>
              <Link className="btn btn-secondary btn-block" to={localMakerLink(sel.public)}>Find a local maker</Link>
              <button className="btn btn-quiet btn-block" onClick={() => setDlg('feedback')}>Give feedback on this resource</button>
              <Link className="btn btn-quiet btn-block" to="/resources?type=professional">Find professional support</Link>
            </div>
            <ResourceFeedbackDialog res={sel} kind={dlg ?? 'feedback'} open={!!dlg} onClose={() => setDlg(null)} />
          </aside>
        )}
      </div>

      <SavedResourcesDrawer open={savedOpen} onClose={() => setSavedOpen(false)} onShowOnlySaved={() => setSavedOnly(true)} />

      <section className="band-steps grid-4" style={{ marginTop: 'var(--s7)' }} aria-label="How to use the toolkit">
        {[['01 / Check', 'Find the right starting point', 'Compare intended use and review status.'], ['02 / Adapt', 'Make room for your needs', 'Choose what to personalise or request help.'], ['03 / Make', 'Learn and reproduce locally', 'Use accessible guides, files and local skills.'], ['04 / Improve', 'Share what you learn', 'Your feedback helps shape the next version.']].map(([k, t, d]) => (
          <div key={k}><span className="kicker">{k}</span><h3>{t}</h3><p>{d}</p></div>
        ))}
      </section>
      <div style={{ marginTop: 'var(--s4)' }}><Notice kind="proto">Toolkit records are prototype examples. Concepts are not clinically validated. Check suitability with your own care team.</Notice></div>
    </div>
  );
}
