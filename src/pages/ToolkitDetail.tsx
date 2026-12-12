import { useEffect, useState } from 'react';
import ToolkitStory from '../components/ToolkitStory';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { BodyDialog, CURRENT_USER_NAME, DecisionActions, designTeam, draftChanges, feedbackStatusLabel, guideParentId, guidesOf, lineCost, localMakerLink, makingSkill, materialsEstimate, PendingReviewNote, ResourceFeedbackDialog, resourceScene, sceneAlt, sentStatusLabel, toolkitReview } from '../components/toolkit';
import { gbp, Icon, Notice, Placeholder, relDate, Tabs } from '../components/ui';
import { activityLabel, resourceKicker, toolkitNo } from '../data/labels';
import type { Resource } from '../data/types';
import { memberById, useDemo } from '../store/demo';
import { sceneUrl, type Scene } from '../data/illustrations';

type Tab = 'overview' | 'making' | 'adapt' | 'history';
const tabIds: Tab[] = ['overview', 'adapt', 'making', 'history'];
// "15 g" → "g". Used to show the unit rate under each subtotal.
const unitOf = (qty: string) => qty.trim().replace(/^[\d.,/\s]+/, '').trim();
// Pictures of a record. Toolkit 001 has three renders. Another solution keeps the three product views, two of them
// as placeholders until its authors add pictures. Guides, files and templates have a single picture and no carousel.
interface Shot { label: string; scene?: Scene }
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
// A change summary can run to several sentences. The first one is the title of the version, the rest is detail.
const firstSentence = (t: string): [string, string] => { const m = t.match(/^(.+?[.!?])\s+(\S.*)$/s); return m ? [m[1], m[2]] : [t, '']; };
const galleryOf = (r: Resource): Shot[] =>
  r.id === 'r-1' ? [{ label: 'Side view', scene: 'grip' }, { label: 'In use', scene: 'gripAlt' }, { label: 'Parts', scene: 'sketch' }]
  : r.type === 'solution' ? [{ label: 'Side view', scene: resourceScene(r) }, { label: 'In use' }, { label: 'Parts' }]
  : [{ label: 'Overview', scene: resourceScene(r) }];

export default function ToolkitDetail() {
  const { id } = useParams();
  const [params, setParams] = useSearchParams();
  const { resources } = useDemo();
  const res = resources.find((r) => r.id === id);
  const previewAsked = params.get('preview') === 'draft';
  // The open tab lives in the address (?tab=adapt), so refresh, Back and shared links keep it. Old links to ?tab=making still work.
  const tabParam = params.get('tab') as Tab | null;
  const tab: Tab = tabParam && tabIds.includes(tabParam) ? tabParam : 'overview';
  const setTab = (t: Tab) => { const p = new URLSearchParams(params); if (t === 'overview') p.delete('tab'); else p.set('tab', t); setParams(p); };
  const [view, setView] = useState(0);
  const [dlg, setDlg] = useState<null | 'feedback' | 'adaptation-request'>(null);
  const [zoom, setZoom] = useState<number | null>(null);
  useEffect(() => { setView(0); setZoom(null); }, [id]);

  if (!res) return <div className="container empty"><h1>Resource not found</h1><Link to="/toolkit">Back to the library</Link></div>;
  // The draft is shown only on request (the authors' "Preview user view"). Everything else on this page reads the public record.
  const preview = previewAsked && !!res.draft;
  const c = preview ? res.draft! : res.public;
  if (!c) return (
    <div className="container empty">
      <h1>{res.title}</h1>
      <p>This record has no public version yet. It is a working draft.</p>
      <Link className="btn btn-primary" to={`/toolkit/${res.id}/manage`}>Open in Contribute & manage</Link>
    </div>
  );
  const author = res.authors.map((a) => memberById(a)).find((m) => m?.role === 'maker') ?? memberById(res.authors[0]);
  const est = materialsEstimate(c.materials);
  // Adaptation requests the current user sent for this record. They live in the store, so the state survives a refresh.
  const myRequests = res.feedback.filter((f) => f.kind === 'adaptation-request' && f.authorName === CURRENT_USER_NAME);
  const skill = makingSkill(c);
  // Public feedback on this record. Adaptation requests are personal: the sender sees them under Adapt, the authors in Contribute & manage.
  const publicFeedback = res.feedback.filter((f) => f.kind === 'feedback');
  // Open a tab from a button further down the page and bring the tabs into view. The button that was used is in a block
  // that is not shown on the Adapt and Version history tabs, so keyboard focus moves to the tab that was opened.
  const openTab = (t: Tab, focusSel = '#toolkit-sections [role="tab"][aria-selected="true"]') => {
    setTab(t);
    document.getElementById('toolkit-sections')?.scrollIntoView({ block: 'start' });
    // After a dialog closes it hands focus back to its opener; wait for that before moving focus to the new place.
    window.setTimeout(() => document.querySelector<HTMLElement>(focusSel)?.focus({ preventScroll: true }), 80);
  };
  const zoomed = zoom !== null ? c.steps[zoom] : undefined;
  const draftDiff = preview ? draftChanges(res.public, c) : [];
  const [versionTitle, versionDetail] = preview ? ['Working draft, not public', c.changeSummary] : firstSentence(res.history[0]?.summary ?? 'Initial concept');
  const gallery = galleryOf(res);
  const count = gallery.length;
  const shot = gallery[Math.min(view, count - 1)];
  const step = (by: number) => setView((v) => (v + by + count) % count);
  // Arrow keys change the picture from anywhere inside the gallery; the buttons also work with Enter and Space.
  const onGalleryKey = (e: React.KeyboardEvent) => {
    if (count < 2) return;
    const next = e.key === 'ArrowRight' ? (view + 1) % count : e.key === 'ArrowLeft' ? (view + count - 1) % count : e.key === 'Home' ? 0 : e.key === 'End' ? count - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    setView(next);
  };
  const parent = resources.find((r) => r.id === guideParentId(res) && r.public);
  const guides = guidesOf(resources, res.id);
  const related = res.related.map((rid) => resources.find((r) => r.id === rid)).filter((r) => r?.public);
  const teasers = tab === 'overview' || tab === 'making';

  return (
    <>
      {preview && (
        <div className="tk-preview-bar" role="region" aria-label="Draft preview">
          <div className="container row between">
            <span className="small"><b>Preview of working draft {c.version}</b> · {res.draftState === 'approved' ? 'Approved, not published yet' : res.draftState === 'submitted' ? 'Submitted for review' : 'Being edited'}. Users still see {res.public ? `public record ${res.public.version}` : 'no public record'} until this draft is reviewed and published.</span>
            <span className="row">
              <Link className="btn btn-secondary btn-sm" to={`/toolkit/${res.id}/manage`}>Back to editing</Link>
              {res.public && <Link className="btn btn-secondary btn-sm" to={`/toolkit/${res.id}`}>See the public record</Link>}
            </span>
          </div>
          <div className="container">
            <details>
              <summary>{res.public ? `What is different from ${res.public.version} (${draftDiff.length})` : 'What this draft is'}</summary>
              {c.changeSummary.trim() && <p>{c.changeSummary}</p>}
              <ul>{draftDiff.map((x) => <li key={x}>{x}</li>)}</ul>
            </details>
          </div>
        </div>
      )}
      {previewAsked && !preview && (
        <div className="container" style={{ paddingTop: 'var(--s4)' }}><Notice kind="info" title="There is no working draft to preview">This is the public record {res.public?.version}.</Notice></div>
      )}
      <div className="container">
        {/* Padding, not a margin: a top margin here collapses through the page and leaves a plain strip above the background picture. */}
        <p className="breadcrumb tk-detail-top"><Link to="/toolkit">Toolkit</Link> / {resourceKicker[res.type]}</p>
        <section className="grid-2" style={{ marginTop: 'var(--s4)', alignItems: 'start' }}>
          {count < 2 ? (
            <div className="carousel">
              <Placeholder label={shot.scene ? sceneAlt[shot.scene] ?? res.title : res.title} tone="sea" icon="tool" src={shot.scene && sceneUrl(shot.scene)} />
            </div>
          ) : (
            <div role="group" aria-roledescription="carousel" aria-label={`Pictures of ${res.title}`} aria-describedby="gallery-keys" onKeyDown={onGalleryKey}>
              <div className="carousel">
                <Placeholder label={shot.scene ? `${shot.label}. ${sceneAlt[shot.scene] ?? res.title}` : `${res.title}, ${shot.label.toLowerCase()}: picture to come`} tone={(['sea', 'meadow', 'sand'] as const)[view % 3]} icon="tool" src={shot.scene && sceneUrl(shot.scene)} />
                <button className="icon-btn nav prev" aria-label="Previous picture" onClick={() => step(-1)}><Icon name="back" /></button>
                <button className="icon-btn nav next" aria-label="Next picture" onClick={() => step(1)}><Icon name="arrow" /></button>
              </div>
              <p className="xs muted tk-gallery-status" aria-live="polite">Picture {view + 1} of {count} · {shot.label}</p>
              <div className="thumbs tk-thumbs" role="group" aria-label="Choose a picture">
                {gallery.map((g, i) => <button key={g.label} aria-pressed={view === i} onClick={() => setView(i)}>{g.scene && <img src={sceneUrl(g.scene)} alt="" />}<span>{g.label}</span></button>)}
              </div>
              <p id="gallery-keys" className="visually-hidden">Use the left and right arrow keys to change the picture.</p>
            </div>
          )}
          <div>
            <h1 style={{ fontSize: 'var(--fs-2xl)' }}>{res.title}</h1>
            {preview && <p style={{ margin: '0 0 var(--s2)' }}><span className="tag blue">Draft preview · not public</span></p>}
            <p className="small muted" style={{ margin: 0 }}>Author: {author?.name.replace(' (Maker)', '')}{author?.role === 'maker' ? ' · Maker' : ''} · with {res.authors.length - 1} co-designer{res.authors.length === 2 ? '' : 's'}</p>
            <p className="small muted">{toolkitNo(res.id)} · Version {c.version.replace('v', '')} · Open-source concept · {activityLabel[res.activity]}</p>
            <div className="row">
              <span className={`status ${c.review}`}>{c.review === 'concept' ? 'Concept' : `Concept · ${toolkitReview[c.review]}`}</span>
              <span className="tag risk">Not clinically validated</span>
            </div>
            <p style={{ marginTop: 'var(--s4)' }}>{c.summary}</p>
            <h2 style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--fs-md)', marginTop: 'var(--s5)' }}>Suitability & limitations</h2>
            <div className="grid-2" style={{ gap: 'var(--s4)' }}>
              <div><p className="xs bold" style={{ margin: '0 0 4px' }}>May suit</p><ul className="tk-fit">{c.suitableFor.map((s) => <li key={s}><Icon name="check" size={16} /><span>{s}</span></li>)}</ul></div>
              <div><p className="xs bold" style={{ margin: '0 0 4px' }}>Not suitable for</p><ul className="tk-fit">{c.notSuitableFor.map((s) => <li key={s}><Icon name="alert" size={16} /><span>{s}</span></li>)}</ul></div>
            </div>
            <p className="xs muted" style={{ marginTop: 'var(--s2)' }}>{c.reviewNote} Not sure it suits you? Ask your own care team, or <Link to="/resources?type=professional">find professional support</Link>.</p>
            {guides.map((g) => <p key={g.id} className="small tk-guide-link"><Icon name="file" size={14} /> <Link to={`/toolkit/${g.id}`}>Read the illustrated guide</Link> <span className="xs muted">· {toolkitNo(g.id)} · its own review status: {toolkitReview[g.public!.review]}</span></p>)}
            {parent && <p className="small tk-guide-link"><Icon name="back" size={14} /> This guide belongs to <Link to={`/toolkit/${parent.id}`}>{toolkitNo(parent.id)} · {parent.title}</Link>. Check fit and ask for changes there.</p>}
            <div className="stack" style={{ marginTop: 'var(--s5)' }}>
              <PendingReviewNote c={c} />
              {res.type === 'solution' && <DecisionActions res={res} c={c} draft={preview} onAsk={() => setDlg('adaptation-request')} onMaking={() => openTab('making')} />}
            </div>
          </div>
        </section>
      </div>

      <section id="toolkit-sections" className="band-sand section tk-sections" style={{ marginTop: 'var(--s5)', scrollMarginTop: 96 }}>
        <div className="container">
          <Tabs<Tab> label="Toolkit sections" value={tab} onChange={setTab} tabs={[{ id: 'overview', label: 'Overview' }, { id: 'adapt', label: 'Adapt' }, { id: 'making', label: 'Making' }, { id: 'history', label: 'Version history' }]} />
          <div role="tabpanel">
            {tab === 'overview' && (
              <div className="grid-2">
                <div className="stack">
                  <h2>At a glance</h2>
                  <dl className="kv">
                    <dt>Goal</dt><dd>“{c.goal}”</dd>
                    <dt>Started from</dt><dd>{res.origin}{res.id === 'r-1' && <> · <Link to="/community/p-1">Maya’s shared goal</Link> <span className="xs muted">(shared with her consent)</span></>}</dd>
                    <dt>Personalise</dt><dd>{c.preferences}</dd>
                  </dl>
                  <p className="small muted" style={{ margin: 0 }}>Design files and step-by-step making are under <button className="tk-linkbtn" onClick={() => openTab('making')}>Making</button>. Requests and nearby makers are under <button className="tk-linkbtn" onClick={() => openTab('adapt')}>Adapt</button>.</p>
                </div>
                <div className="card flat">
                  <span className="kicker">Cost</span>
                  <h3 style={{ marginTop: 6 }}>Materials estimate</h3>
                  {c.materials.length === 0 ? <p className="small muted">No materials listed in this record.</p> : (
                    <table className="table tk-cost">
                      <thead><tr><th>Material</th><th>Quantity</th><th>Subtotal</th></tr></thead>
                      <tbody>{c.materials.map((m) => { const line = lineCost(m); const unit = unitOf(m.qty); return (
                        <tr key={m.id}><td>{m.name}{m.localNote && <div className="xs muted">{m.localNote}</div>}</td><td>{m.qty}</td><td><b>{line === null ? 'Unknown' : gbp(line)}</b><div className="xs muted">{gbp(m.unitCost)} per {unit || 'item'}</div></td></tr>
                      ); })}</tbody>
                      <tfoot><tr><th colSpan={2}>Estimated materials total</th><td><b>{gbp(est.total)}</b>{est.unknown.length > 0 && <div className="xs">+ {est.unknown.length} item{est.unknown.length === 1 ? '' : 's'} with unknown quantity</div>}</td></tr></tfoot>
                    </table>
                  )}
                  <p className="xs muted" style={{ marginTop: 'var(--s3)' }}>Materials only. Printing time, postage and a maker’s fee are not included. <Link to="/resources?type=supplier">Local availability</Link></p>
                </div>
              </div>
            )}
            {tab === 'making' && (
              <div className="stack" style={{ maxWidth: 760 }}>
                <h2>How it’s made</h2>
                <p className="muted">For you or a maker. Plain-language steps; every image has a text description, so the guide also works as text only.</p>
                <div className="card flat" id="package">
                  <span className="kicker">Design files</span>
                  <h3 style={{ marginTop: 6 }}>Files for a maker</h3>
                  <p className="small muted">Prototype package. These are named placeholders: no real or clinical design files are included.</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="stack-sm">
                    {c.files.map((f) => <li key={f.id} className="file-row"><span><Icon name="file" size={16} /> {f.name} <span className="xs muted">· {f.kind} · {f.version}</span></span><span className="tag">Demo file · unavailable</span></li>)}
                    {c.files.length === 0 && <li className="small muted">No files in this record.</li>}
                  </ul>
                </div>
                {c.steps.length === 0 && <Notice kind="info" title="No step-by-step guide in this record yet">Ask the design team under Adapt, or look at the related resources further down this page.</Notice>}
                <ol style={{ listStyle: 'none', padding: 0 }} className="stack">
                  {c.steps.map((s, i) => (
                    <li key={s.id} className="card flat listing">
                      <div className="tk-step-pic">
                        <Placeholder label={s.imageAlt} tone="sea" />
                        <button className="btn btn-quiet btn-sm" onClick={() => setZoom(i)}><Icon name="search" size={14} /> Enlarge<span className="visually-hidden"> the picture for step {i + 1}: {s.title}</span></button>
                      </div>
                      <div><span className="kicker">Step {i + 1} of {c.steps.length}</span><h3 style={{ margin: '4px 0' }}>{s.title}</h3><p style={{ margin: 0 }}>{s.body}</p><p className="xs muted" style={{ margin: '6px 0 0' }}>Image: {s.imageAlt}</p></div>
                    </li>
                  ))}
                </ol>
                {c.risks.length > 0 && <Notice kind="safety" title="Before you make it">{c.risks.map((r) => <p key={r.id} style={{ margin: 0 }}>{r.text} — {r.status === 'mitigated' ? 'addressed' : r.status === 'needs-professional' ? 'needs professional review' : 'open'}</p>)}</Notice>}
              </div>
            )}
            {tab === 'adapt' && (
              <div className="grid-2">
                <div>
                  <h2>Make it work for you</h2><p>{c.preferences}</p><p className="small muted">{c.consentScope}</p>
                  <div className="stack-sm" style={{ marginTop: 'var(--s5)' }}>
                    <h3 id="my-requests" tabIndex={-1} style={{ margin: 0 }}>Your private {myRequests.length === 1 ? 'request' : 'requests'}</h3>
                    {myRequests.length === 0 && <p className="small muted" style={{ margin: 0 }}>None yet. A request goes only to the design team ({designTeam(res)}).</p>}
                    {myRequests.map((f) => (
                      <Notice key={f.id} kind={f.status === 'new' ? 'info' : 'ok'} title={sentStatusLabel[f.status]}>
                        <p style={{ margin: '4px 0' }}>“{f.body}”</p>
                        <p className="xs muted">{relDate(f.createdAt)} · Seen only by {designTeam(res)} · demo storage in this browser.</p>
                      </Notice>
                    ))}
                  </div>
                </div>
                <div className="stack" style={{ alignSelf: 'start' }}>
                  {preview ? <Notice kind="info" title="Requests are off in a draft preview">They always refer to the public record.</Notice> : (
                    <div className="row">
                      <button className="btn btn-primary" onClick={() => setDlg('adaptation-request')}>{myRequests.length ? 'Send another request' : 'Ask the design team for a change'}</button>
                      <Link className="btn btn-secondary" to={localMakerLink(c, res)}>Find someone nearby{skill ? ` for ${skill}` : ''}</Link>
                    </div>
                  )}
                  {res.id !== 'r-4' && (
                    <div className="card flat">
                      <span className="kicker">Separate worksheet · Toolkit 004</span>
                      <h3 style={{ margin: '6px 0 4px' }}>Plan your request first (optional)</h3>
                      <p className="small muted" style={{ margin: '0 0 var(--s3)' }}>The open adaptation template helps you write down your goal before asking. It is its own record: its “Reviewed” status covers the worksheet only, not this design.</p>
                      <Link className="btn btn-secondary btn-sm" to="/toolkit/r-4">Open the worksheet</Link>
                    </div>
                  )}
                </div>
              </div>
            )}
            {tab === 'history' && (
              <div className="grid-2">
                <div>
                  <h2>Versions of this record</h2>
                  <ol className="timeline">
                    {preview && <li><b>{c.version} · Working draft</b> <span className="tag blue">Not public</span><p className="small muted" style={{ margin: 0 }}>{c.changeSummary || 'Changes in progress.'} It replaces the public record only after review, consent and publishing.</p></li>}
                    {res.history.map((h, i) => {
                      const [title, detail] = firstSentence(h.summary);
                      return (
                        <li key={h.version + h.date} className={i === 0 ? 'current' : ''}>
                          <b>{h.version} · {title}</b>{i === 0 && <> <span className="tag green">Public record</span></>}
                          {detail && <p className="small" style={{ margin: 0 }}>{detail}</p>}
                          <p className="small muted" style={{ margin: 0 }}>{relDate(h.date)} · {h.reason}</p>
                        </li>
                      );
                    })}
                    {res.history.length === 0 && <li><b>No public version yet</b></li>}
                  </ol>
                </div>
                <div className="stack-sm">
                  <div className="row between"><h2 style={{ margin: 0 }}>Feedback on this resource</h2><span className="tag green" aria-live="polite">{plural(publicFeedback.length, 'entry', 'entries')}</span></div>
                  {publicFeedback.length === 0 && <p className="small muted">No feedback yet. Yours would be the first.</p>}
                  {publicFeedback.map((f) => <div key={f.id} className="card flat"><p className="small" style={{ margin: 0 }}>“{f.body}”</p><p className="xs muted" style={{ margin: '4px 0 0' }}>{f.authorName} · {relDate(f.createdAt)} · {feedbackStatusLabel[f.status]}</p></div>)}
                  <button className="btn btn-secondary" onClick={() => setDlg('feedback')}>Give feedback</button>
                  <p className="xs muted" style={{ margin: 0 }}>Feedback goes to the authors and is listed in section 06 of Contribute & manage.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="container">
        {/* The two blocks point to the Adapt and Version history tabs. On those two tabs they would repeat what is
            already on the screen (a second "Request adaptation", a second "Version history"), so they are left out there. */}
        {teasers && (
        <section className="grid-2 section">
          <div>
            <h2>Share what worked</h2>
            <p className="muted">Tried it? A short public note helps the next person decide. Your private request notes are never copied into a post.</p>
            <p className="small"><b>Who sees it:</b> everyone in the community, under your display name. You choose the wording before posting.</p>
            <Link className="btn btn-secondary" to={`/community/new?type=experience`}>Share what worked</Link>
          </div>
          <div>
            <h2>Version history</h2>
            <div className="card flat">
              <span className="kicker">{preview ? 'Draft version · example' : 'Current version · example'}</span>
              <h3 style={{ marginTop: 6 }}>Version {c.version.replace('v', '')} — {versionTitle}</h3>
              <p className="small muted">{versionDetail} {c.reviewNote}</p>
              <div className="row">
                <button className="btn btn-blue btn-sm" onClick={() => openTab('history')}>Version history and feedback ({publicFeedback.length})</button>
                {res.projectId && <Link className="btn btn-secondary btn-sm" to={`/co-create/projects/${res.projectId}`}>Read the project discussion</Link>}
              </div>
            </div>
          </div>
        </section>
        )}

        {res.id === 'r-1' && !preview && <ToolkitStory />}

        {related.length > 0 && (
          <section style={teasers ? undefined : { paddingTop: 'var(--s7)' }}>
            <div className="section-head"><h2>More related ideas</h2><Link to="/toolkit" className="btn btn-quiet">Browse all solutions <Icon name="arrow" size={16} /></Link></div>
            <div className="grid-3">
              {related.map((r, i) => r && (
                <Link key={r.id} to={`/toolkit/${r.id}`} className="tile">
                  <Placeholder label={sceneAlt[resourceScene(r)] ?? r.title} tone={(['meadow', 'sea', 'sand'] as const)[i % 3]} src={sceneUrl(resourceScene(r))} />
                  <span className="kicker">{r.type === 'template' ? 'Editable resource' : `${activityLabel[r.activity]} · ${toolkitReview[r.public!.review]}`}</span>
                  <h3>{r.title}</h3>
                  <p>{r.public!.summary.split('.')[0]}.</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
      <ResourceFeedbackDialog res={res} kind={dlg ?? 'feedback'} open={!!dlg} onClose={() => setDlg(null)} onSent={dlg === 'adaptation-request' ? () => openTab('adapt', '#my-requests') : undefined} />
      <BodyDialog open={!!zoomed} onClose={() => setZoom(null)} title={zoomed ? `Step ${zoom! + 1} of ${c.steps.length}: ${zoomed.title}` : 'Step'} wide>
        {zoomed && (
          <div className="stack">
            <Placeholder label={zoomed.imageAlt} tone="sea" ratio="16 / 9" icon="tool" />
            <p style={{ margin: 0 }}>{zoomed.body}</p>
            <p className="xs muted" style={{ margin: 0 }}>Image description: {zoomed.imageAlt}</p>
            <div className="row between">
              {/* aria-disabled, not disabled: a disabled button drops keyboard focus when the last step is reached. */}
              <button className="btn btn-secondary btn-sm tk-guard" aria-disabled={zoom === 0} onClick={() => { if (zoom! > 0) setZoom(zoom! - 1); }}><Icon name="back" size={14} /> Previous step</button>
              <button className="btn btn-secondary btn-sm tk-guard" aria-disabled={zoom === c.steps.length - 1} onClick={() => { if (zoom! < c.steps.length - 1) setZoom(zoom! + 1); }}>Next step <Icon name="arrow" size={14} /></button>
            </div>
          </div>
        )}
      </BodyDialog>
    </>
  );
}
