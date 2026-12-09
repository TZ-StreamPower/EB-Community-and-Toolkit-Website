import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ResourceFeedbackDialog, toolkitReview } from '../components/toolkit';
import { gbp, Icon, Notice, Placeholder, Tabs } from '../components/ui';
import { activityLabel, resourceKicker, toolkitNo } from '../data/labels';
import { memberById, useDemo } from '../store/demo';
import { sceneFor, sceneUrl } from '../data/illustrations';

type Tab = 'overview' | 'making' | 'adapt' | 'history';
const views = ['Side view', 'In use', 'Parts'] as const;

export default function ToolkitDetail() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const { resources, toast } = useDemo();
  const res = resources.find((r) => r.id === id);
  const preview = params.get('preview') === 'draft';
  const [tab, setTab] = useState<Tab>((params.get('tab') as Tab) || 'overview');
  const [view, setView] = useState(0);
  const [dlg, setDlg] = useState<null | 'feedback' | 'adaptation-request'>(null);
  useEffect(() => { setTab((params.get('tab') as Tab) || 'overview'); }, [id, params]);

  if (!res) return <div className="container empty"><h1>Resource not found</h1><Link to="/toolkit">Back to the library</Link></div>;
  const c = preview && res.draft ? res.draft : res.public;
  if (!c) return (
    <div className="container empty">
      <h1>{res.title}</h1>
      <p>This record has no public version yet. It is a working draft.</p>
      <Link className="btn btn-primary" to={`/toolkit/${res.id}/manage`}>Open in Contribute & manage</Link>
    </div>
  );
  const author = res.authors.map((a) => memberById(a)).find((m) => m?.role === 'maker') ?? memberById(res.authors[0]);
  const total = c.materials.reduce((s, m) => s + m.unitCost * (parseFloat(m.qty) || 1), 0);
  const related = res.related.map((rid) => resources.find((r) => r.id === rid)).filter((r) => r?.public);

  return (
    <>
      {preview && (
        <div style={{ background: 'var(--blue-900)', color: '#fff' }}>
          <div className="container row between" style={{ paddingBlock: 10 }}>
            <span className="small"><b>Preview of working draft {c.version}.</b> Users still see public record {res.public?.version ?? '(none)'} until this is reviewed and published.</span>
            <Link className="btn btn-secondary btn-sm" to={`/toolkit/${res.id}/manage`}>Back to editing</Link>
          </div>
        </div>
      )}
      <div className="container">
        <p className="breadcrumb" style={{ marginTop: 'var(--s6)' }}><Link to="/toolkit">Toolkit</Link> / {resourceKicker[res.type]}</p>
        <section className="grid-2" style={{ marginTop: 'var(--s4)', alignItems: 'start' }}>
          <div>
            <div className="carousel">
              <Placeholder label={`${res.title}: ${views[view].toLowerCase()}`} tone={(['sea', 'meadow', 'sand'] as const)[view]} icon="tool" src={res.id === 'r-1' ? sceneUrl((['grip', 'gripAlt', 'sketch'] as const)[view]) : view === 0 ? sceneFor(res.title) : undefined} />
              <button className="icon-btn nav prev" aria-label="Previous image" onClick={() => setView((v) => (v + 2) % 3)}><Icon name="back" /></button>
              <button className="icon-btn nav next" aria-label="Next image" onClick={() => setView((v) => (v + 1) % 3)}><Icon name="arrow" /></button>
            </div>
            <div className="thumbs" role="group" aria-label="Image views">
              {views.map((v, i) => <button key={v} aria-pressed={view === i} onClick={() => setView(i)}>{v}</button>)}
            </div>
          </div>
          <div>
            <h1 style={{ fontSize: 'var(--fs-2xl)' }}>{res.title}</h1>
            <p className="small muted" style={{ margin: 0 }}>Author: {author?.name.replace(' (Maker)', '')}{author?.role === 'maker' ? ' · Maker' : ''} · with {res.authors.length - 1} co-designer{res.authors.length === 2 ? '' : 's'}</p>
            <p className="small muted">{toolkitNo(res.id)} · Version {c.version.replace('v', '')} · Open-source concept · {activityLabel[res.activity]}</p>
            <div className="row">
              <span className={`status ${c.review}`}>{c.review === 'concept' ? 'Concept' : `Concept · ${toolkitReview[c.review]}`}</span>
              {c.review !== 'reviewed' && <span className="tag risk">Not clinically validated</span>}
            </div>
            <p style={{ marginTop: 'var(--s4)' }}>{c.summary}</p>
            <h2 style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--fs-md)', marginTop: 'var(--s5)' }}>Suitability & limitations</h2>
            <div className="grid-2" style={{ gap: 'var(--s4)' }}>
              <div><p className="xs bold" style={{ margin: 0 }}>May suit</p><ul className="small" style={{ paddingLeft: 18, margin: 0 }}>{c.suitableFor.map((s) => <li key={s}>{s}</li>)}</ul></div>
              <div><p className="xs bold" style={{ margin: 0 }}>Not suitable for</p><ul className="small" style={{ paddingLeft: 18, margin: 0 }}>{c.notSuitableFor.map((s) => <li key={s}>{s}</li>)}</ul></div>
            </div>
            <p className="xs muted" style={{ marginTop: 'var(--s3)' }}>{c.reviewNote}</p>
          </div>
        </section>
      </div>

      <section className="band-sand section" style={{ marginTop: 'var(--s6)' }}>
        <div className="container">
          <Tabs<Tab> label="Toolkit sections" value={tab} onChange={setTab} tabs={[{ id: 'overview', label: 'Overview' }, { id: 'making', label: 'Making' }, { id: 'adapt', label: 'Adapt' }, { id: 'history', label: 'Version history' }]} />
          <div role="tabpanel">
            {tab === 'overview' && (
              <div id="package">
                <h2>Everything in the making package</h2>
                <div className="grid-2">
                  <div className="card flat">
                    <span className="kicker">01 / Design files</span>
                    <h3 style={{ marginTop: 6 }}>CAD / STL and editable source</h3>
                    <p className="small muted">Placeholder package · No clinical design files included.</p>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="stack-sm">
                      {c.files.map((f) => <li key={f.id} className="file-row"><span><Icon name="file" size={16} /> {f.name} <span className="xs muted">· {f.kind} · {f.version}</span></span><button className="btn btn-quiet btn-sm" onClick={() => toast('Download is simulated in the prototype')}>Download</button></li>)}
                      {c.files.length === 0 && <li className="small muted">No files in this record.</li>}
                    </ul>
                  </div>
                  <div className="card flat">
                    <span className="kicker">02 / Cost</span>
                    <h3 style={{ marginTop: 6 }}>Bill of materials</h3>
                    <table className="table">
                      <thead><tr><th>Material</th><th>Qty</th><th>Est.</th></tr></thead>
                      <tbody>{c.materials.map((m) => <tr key={m.id}><td>{m.name}{m.localNote && <div className="xs muted">{m.localNote}</div>}</td><td>{m.qty}</td><td>{gbp(m.unitCost)}</td></tr>)}</tbody>
                    </table>
                    <p className="small" style={{ marginTop: 'var(--s3)' }}><b>Estimated total:</b> {c.materials.length ? `about ${gbp(total)}` : 'To be confirmed'} · <Link to="/resources?type=supplier">Local availability</Link></p>
                  </div>
                </div>
                <p className="xs muted" style={{ marginTop: 'var(--s3)' }}>Open licence — proposed ({res.licence}). Final terms accompany the published package.</p>
              </div>
            )}
            {tab === 'making' && (
              <div className="stack" style={{ maxWidth: 760 }}>
                <h2>Accessible making guide</h2>
                <p className="muted">Plain-language steps. Every image has a text description, so the guide also works as text only.</p>
                <ol style={{ listStyle: 'none', padding: 0 }} className="stack">
                  {c.steps.map((s, i) => (
                    <li key={s.id} className="card flat listing">
                      <Placeholder label={s.imageAlt} tone="sea" />
                      <div><span className="kicker">Step {i + 1}</span><h3 style={{ margin: '4px 0' }}>{s.title}</h3><p style={{ margin: 0 }}>{s.body}</p><p className="xs muted" style={{ margin: '6px 0 0' }}>Image: {s.imageAlt}</p></div>
                    </li>
                  ))}
                </ol>
                {c.risks.length > 0 && <Notice kind="safety" title="Before you make it">{c.risks.map((r) => <p key={r.id} style={{ margin: 0 }}>{r.text} — {r.status === 'mitigated' ? 'addressed' : r.status === 'needs-professional' ? 'needs professional review' : 'open'}</p>)}</Notice>}
              </div>
            )}
            {tab === 'adapt' && (
              <div className="grid-2">
                <div><h2>What you can personalise</h2><p>{c.preferences}</p><p className="small muted">{c.consentScope}</p></div>
                <div className="stack-sm">
                  <button className="btn btn-primary" onClick={() => setDlg('adaptation-request')}>Request adaptation</button>
                  <Link className="btn btn-secondary" to="/resources?type=maker">Find a local maker</Link>
                  <Link className="btn btn-secondary" to="/toolkit/r-4">Use the open adaptation template</Link>
                </div>
              </div>
            )}
            {tab === 'history' && (
              <div className="grid-2">
                <ol className="timeline">
                  {res.draft && <li><b>{res.draft.version} · Working draft (not public)</b><p className="small muted" style={{ margin: 0 }}>{res.draft.changeSummary || 'Changes in progress.'}</p></li>}
                  {res.history.map((h, i) => <li key={h.version + h.date} className={i === 0 ? 'current' : ''}><b>{h.version} · {h.summary}</b><p className="small muted" style={{ margin: 0 }}>{h.date} · {h.reason}</p></li>)}
                </ol>
                <div className="stack-sm">
                  <h3>Feedback on this resource</h3>
                  {res.feedback.map((f) => <div key={f.id} className="card flat"><p className="small" style={{ margin: 0 }}>“{f.body}”</p><p className="xs muted" style={{ margin: '4px 0 0' }}>{f.authorName} · {f.kind === 'adaptation-request' ? 'Adaptation request' : 'Feedback'} · {f.status}</p></div>)}
                  <button className="btn btn-secondary" onClick={() => setDlg('feedback')}>Give feedback</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="container">
        <section className="grid-2 section">
          <div>
            <h2>Make it work for you</h2>
            <p className="muted">Describe how you draw, what feels difficult and what you want to keep doing. You decide what to share and who to work with.</p>
            <button className="btn btn-primary" onClick={() => setDlg('adaptation-request')}>Request adaptation</button>
          </div>
          <div>
            <h2>Version history</h2>
            <div className="card flat">
              <span className="kicker">Current version · example</span>
              <h3 style={{ marginTop: 6 }}>Version {c.version.replace('v', '')} — {res.history[0]?.summary ?? 'Initial concept'}</h3>
              <p className="small muted">{c.changeSummary} {c.reviewNote}</p>
              {res.projectId
                ? <Link className="btn btn-blue btn-sm" to={`/co-create/projects/${res.projectId}`}>Read discussion & feedback</Link>
                : <button className="btn btn-blue btn-sm" onClick={() => setTab('history')}>Read feedback</button>}
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section>
            <div className="section-head"><h2>More related ideas</h2><Link to="/toolkit" className="btn btn-quiet">Browse all solutions <Icon name="arrow" size={16} /></Link></div>
            <div className="grid-3">
              {related.map((r, i) => r && (
                <Link key={r.id} to={`/toolkit/${r.id}`} className="tile">
                  <Placeholder label={r.title} tone={(['meadow', 'sea', 'sand'] as const)[i % 3]} src={sceneFor(r.title, i % 2 === 1)} />
                  <span className="kicker">{r.type === 'template' ? 'Editable resource' : `${activityLabel[r.activity]} · ${toolkitReview[r.public!.review]}`}</span>
                  <h3>{r.title}</h3>
                  <p>{r.public!.summary.split('.')[0]}.</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
      <ResourceFeedbackDialog res={res} kind={dlg ?? 'feedback'} open={!!dlg} onClose={() => setDlg(null)} />
    </>
  );
}
