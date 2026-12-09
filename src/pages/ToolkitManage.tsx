import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { toolkitReview } from '../components/toolkit';
import { gbp, Icon, Notice, Placeholder } from '../components/ui';
import { toolkitNo } from '../data/labels';
import type { Risk } from '../data/types';
import { useDemo } from '../store/demo';
import { ToolkitModeSwitch } from './ToolkitLibrary';

const sections = ['Needs & suitability', 'Design files', 'Materials & cost', 'Making steps', 'Risks & review', 'Versions & feedback'];
const H = ({ n, children, action }: { n: number; children: string; action?: React.ReactNode }) => (
  <div className="row between" style={{ marginBottom: 'var(--s4)' }}>
    <h2 style={{ fontSize: 'var(--fs-xl)', margin: 0 }}><span className="sec-num">0{n}</span>{children}</h2>{action}
  </div>
);

export default function ToolkitManage() {
  const { id } = useParams();
  const s = useDemo();
  const res = s.resources.find((r) => r.id === id);
  const [mat, setMat] = useState({ name: '', qty: '', cost: '', supplier: '' });
  const [risk, setRisk] = useState('');
  if (!res) return <div className="container empty"><h1>Resource not found</h1><Link to="/toolkit">Back to the library</Link></div>;
  const d = res.draft;
  const manageId = res.id;

  const head = (
    <header className="page-head">
      <p className="breadcrumb"><Link to="/toolkit">Toolkit</Link> / Resource library</p>
      <h1>Solutions Library</h1>
      <p className="lede">Document, maintain and share the resources people use to adapt and make locally.</p>
      <div style={{ marginTop: 'var(--s5)' }}><ToolkitModeSwitch mode="manage" manageId={manageId} /></div>
    </header>
  );

  if (!d) {
    return (
      <div className="container">
        {head}
        <div className="card flat stack" style={{ maxWidth: 720 }}>
          <h2>{res.title}</h2>
          <p>Public record {res.public?.version} is live. There is no working draft.</p>
          <p className="small muted">Starting a draft copies the public record. Users keep seeing {res.public?.version} until a new version is reviewed and published.</p>
          <div className="row"><button className="btn btn-primary" onClick={() => { s.startNewDraft(res.id); s.toast('New working draft started'); }}>Start a new draft</button><Link className="btn btn-secondary" to={`/toolkit/${res.id}`}>View public record</Link></div>
          <h3>Other records you can manage</h3>
          <ul className="side-list">{s.resources.filter((r) => r.id !== res.id).map((r) => <li key={r.id}><Link to={`/toolkit/${r.id}/manage`}>{r.title} {r.draft ? `· draft ${r.draft.version}` : ''}</Link></li>)}</ul>
        </div>
      </div>
    );
  }

  const total = d.materials.reduce((t, m) => t + m.unitCost * (parseFloat(m.qty) || 1), 0);
  const state = res.draftState ?? 'editing';
  const submit = () => {
    if (!d.changeSummary.trim()) { s.toast('Please describe what changed and why (section 06) before submitting.'); document.getElementById('sec-6')?.scrollIntoView(); return; }
    s.submitDraft(res.id); s.toast('Submitted for review (simulated). The public record is unchanged.');
  };
  const actions = (
    <div className="row between">
      <div className="row">
        <button className="btn btn-secondary" onClick={() => s.toast('Draft saved. Changes stay private until published.')}>Save draft</button>
        <Link className="btn btn-secondary" to={`/toolkit/${res.id}?preview=draft`}>Preview user view</Link>
      </div>
      <div className="row">
        {state === 'editing' && <button className="btn btn-primary" onClick={submit}>Submit for review</button>}
        {state === 'submitted' && <button className="btn btn-secondary" onClick={() => { s.simulateApproval(res.id); s.toast('Demo reviewer approved this version (simulated)'); }}>Simulate reviewer approval</button>}
        {state === 'approved' && <button className="btn btn-primary" disabled={!res.publishConsent} onClick={() => { s.publishDraft(res.id); s.toast(`Published ${d.version}. It is now the public record.`); }}>Publish {d.version}</button>}
      </div>
    </div>
  );

  return (
    <div className="container">
      {head}
      <h2 style={{ fontSize: 'var(--fs-2xl)' }}>{res.title}</h2>
      <div style={{ marginBottom: 'var(--s5)' }}>{actions}</div>
      <div className="with-aside">
        <nav className="panel sticky" aria-label="Record sections">
          <h4>Record sections</h4>
          <p className="xs muted">{toolkitNo(res.id)} · Draft {d.version} · <span className={`status ${d.review}`} style={{ padding: '0 8px' }}>{state === 'editing' ? 'Editing' : state === 'submitted' ? 'Submitted' : 'Approved'}</span></p>
          <ul className="side-list">{sections.map((t, i) => <li key={t}><a href={`#sec-${i + 1}`} onClick={(e) => { e.preventDefault(); document.getElementById(`sec-${i + 1}`)?.scrollIntoView({ behavior: 'smooth' }); }}>0{i + 1} {t}</a></li>)}</ul>
          <hr />
          <h4>One shared record</h4>
          <p className="xs">You are editing the files and guidance people find in the library.</p>
          <p className="xs">The public record stays at <b>{res.public?.version ?? 'none'}</b> while this revision is a draft.</p>
          <Link className="btn btn-secondary btn-sm btn-block" to={`/toolkit/${res.id}?preview=draft`}>Preview user view</Link>
        </nav>

        <div className="stack">
          <section id="sec-1" className="card flat">
            <H n={1}>Needs & suitability</H>
            <div className="grid-2" style={{ gap: 'var(--s4)' }}>
              <div className="field"><label htmlFor="goal">Patient-defined goal</label><textarea id="goal" className="input" style={{ minHeight: 90 }} value={d.goal} onChange={(e) => s.updateDraft(res.id, { goal: e.target.value })} /></div>
              <div className="field"><label htmlFor="suit">Suitable activities and individual needs</label><textarea id="suit" className="input" style={{ minHeight: 90 }} value={d.suitableFor.join('\n')} onChange={(e) => s.updateDraft(res.id, { suitableFor: e.target.value.split('\n') })} /><span className="hint">One per line. Describe preferences, fit and support needs to consider.</span></div>
            </div>
            <p className="xs muted" style={{ marginTop: 'var(--s3)' }}>Record the participant's own goal. Share only information they have agreed to make public.</p>
          </section>

          <section id="sec-2" className="card flat">
            <H n={2} action={<button className="btn btn-secondary btn-sm" onClick={() => s.addFile(res.id, { name: `holder-source-${d.files.length + 1}.cad`, kind: 'CAD', version: d.version, source: 'Placeholder upload' })}><Icon name="upload" size={16} /> Upload files</button>}>Design files</H>
            <div className="grid-2" style={{ gridTemplateColumns: '220px 1fr', gap: 'var(--s4)' }}>
              <button className="drop-zone" onClick={() => s.addFile(res.id, { name: `holder-prototype-${d.files.length + 1}.stl`, kind: 'STL', version: d.version, source: 'Placeholder upload' })}>
                <b className="small">Upload design source files</b><br /><span className="xs muted">Drop files here or choose files. CAD, STL and supporting documents.</span>
              </button>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="stack-sm">
                {d.files.map((f) => <li key={f.id} className="file-row"><b>{f.name}</b><span className="xs muted">{f.kind} · {f.version}</span><button className="btn btn-quiet btn-sm" onClick={() => s.removeFile(res.id, f.id)}>Remove</button></li>)}
                {d.files.length === 0 && <li className="small muted">No files yet.</li>}
              </ul>
            </div>
          </section>

          <section id="sec-3" className="card flat">
            <H n={3}>Materials & estimated cost</H>
            <table className="table">
              <thead><tr><th>Material / part</th><th>Quantity</th><th>Unit cost</th><th>Supplier / notes</th><th><span className="visually-hidden">Actions</span></th></tr></thead>
              <tbody>
                {d.materials.map((m) => <tr key={m.id}><td>{m.name}</td><td>{m.qty}</td><td>{gbp(m.unitCost)}</td><td className="small">{m.supplier}</td><td><button className="btn btn-quiet btn-sm" onClick={() => s.removeMaterial(res.id, m.id)} aria-label={`Remove ${m.name}`}><Icon name="trash" size={16} /></button></td></tr>)}
                <tr>
                  <td><input className="input" aria-label="Material or part" placeholder="Add material or part" value={mat.name} onChange={(e) => setMat({ ...mat, name: e.target.value })} /></td>
                  <td><input className="input" aria-label="Quantity" placeholder="Enter qty" value={mat.qty} onChange={(e) => setMat({ ...mat, qty: e.target.value })} /></td>
                  <td><input className="input" aria-label="Unit cost in pounds" placeholder="Enter cost" inputMode="decimal" value={mat.cost} onChange={(e) => setMat({ ...mat, cost: e.target.value })} /></td>
                  <td><input className="input" aria-label="Supplier or note" placeholder="Add source or note" value={mat.supplier} onChange={(e) => setMat({ ...mat, supplier: e.target.value })} /></td>
                  <td />
                </tr>
              </tbody>
            </table>
            <div className="row between" style={{ marginTop: 'var(--s3)' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => { if (!mat.name) return; s.addMaterial(res.id, { name: mat.name, qty: mat.qty || '1', unitCost: parseFloat(mat.cost) || 0, supplier: mat.supplier || 'To be confirmed' }); setMat({ name: '', qty: '', cost: '', supplier: '' }); }}>Add material</button>
              <span className="small"><b>Estimated total:</b> {d.materials.length ? gbp(total) : 'To be confirmed'}</span>
            </div>
          </section>

          <section id="sec-4" className="card flat">
            <H n={4} action={<button className="btn btn-secondary btn-sm" onClick={() => s.addStep(res.id, { title: 'Describe the next making step', body: 'Add plain-language instructions alongside the image.', imageAlt: '' })}>Add step</button>}>Accessible making instructions</H>
            <ol style={{ listStyle: 'none', padding: 0, margin: 0 }} className="stack-sm">
              {d.steps.map((st, i) => (
                <li key={st.id} className="step-row">
                  <span className="sec-num" style={{ fontSize: 'var(--fs-lg)' }}>0{i + 1}</span>
                  <div className="stack-sm">
                    <input className="input" aria-label={`Step ${i + 1} title`} value={st.title} onChange={(e) => s.updateStep(res.id, st.id, { title: e.target.value })} />
                    <textarea className="input" style={{ minHeight: 64 }} aria-label={`Step ${i + 1} instructions`} value={st.body} onChange={(e) => s.updateStep(res.id, st.id, { body: e.target.value })} />
                  </div>
                  <Placeholder label="Step image" tone="sand" />
                  <div className="field"><label className="xs" htmlFor={`alt-${st.id}`}>Image text</label><input id={`alt-${st.id}`} className="input" placeholder="Describe this step" value={st.imageAlt} onChange={(e) => s.updateStep(res.id, st.id, { imageAlt: e.target.value })} />{!st.imageAlt && <span className="hint" style={{ color: 'var(--st-risk)' }}>Needed for accessible guides</span>}</div>
                  <button className="btn btn-quiet btn-sm" aria-label={`Remove step ${i + 1}`} onClick={() => s.removeStep(res.id, st.id)}><Icon name="trash" size={16} /></button>
                </li>
              ))}
            </ol>
          </section>

          <section id="sec-5" className="card flat">
            <H n={5} action={<span className={`status ${d.review}`}>{toolkitReview[d.review]}</span>}>Risks & review record</H>
            <div className="grid-2" style={{ gap: 'var(--s4)' }}>
              <div className="stack-sm">
                <p className="bold small" style={{ margin: 0 }}>Risks, limits and points to assess</p>
                {d.risks.map((r) => (
                  <div key={r.id} className="file-row"><span>{r.text}</span>
                    <select className="input" style={{ width: 'auto', minHeight: 36 }} aria-label={`Status of ${r.text}`} value={r.status} onChange={(e) => s.setRiskStatus(res.id, r.id, e.target.value as Risk['status'])}>
                      <option value="open">Open</option><option value="mitigated">Addressed</option><option value="needs-professional">Needs professional</option>
                    </select>
                  </div>
                ))}
                <form className="row" onSubmit={(e) => { e.preventDefault(); if (risk.trim()) { s.addRisk(res.id, risk.trim()); setRisk(''); } }}>
                  <input className="input" style={{ flex: 1 }} aria-label="New risk" placeholder="Describe fit, use limits and unresolved concerns." value={risk} onChange={(e) => setRisk(e.target.value)} />
                  <button className="btn btn-secondary btn-sm" type="submit">Add</button>
                </form>
              </div>
              <div className="stack-sm">
                <p className="bold small" style={{ margin: 0 }}>Professional review</p>
                <div className="panel blue small" style={{ padding: 'var(--s3)' }}>{d.reviewNote}</div>
                {state === 'editing' && <button className="btn btn-blue btn-sm" onClick={submit}>Request professional review</button>}
                <p className="xs muted">Concept only. Not clinically validated. Keep the review status visible with the resource.</p>
              </div>
            </div>
          </section>

          <section id="sec-6" className="card flat">
            <H n={6}>Versions, changes & feedback</H>
            <div className="grid-2" style={{ gap: 'var(--s4)', gridTemplateColumns: '260px 1fr' }}>
              <div className="version-pair">
                <div className="v public"><b>Public record {res.public?.version ?? '—'}</b><br /><span className="xs muted">{res.public ? `Concept · ${toolkitReview[res.public.review]}` : 'Not published yet'}</span></div>
                <div className="v draft"><b>Working draft {d.version}</b><br /><span className="xs muted">Private until reviewed and published</span></div>
                {res.projectId && <Link className="btn btn-secondary btn-sm" to={`/co-create/projects/${res.projectId}`}>View project feedback</Link>}
              </div>
              <div className="field">
                <label htmlFor="chg">What changed and why?</label>
                <textarea id="chg" className="input" style={{ minHeight: 90 }} placeholder="Describe the revision and link the feedback." value={d.changeSummary} onChange={(e) => s.updateDraft(res.id, { changeSummary: e.target.value })} />
                <span className="hint">Draft changes do not replace the public record until reviewed and shared.</span>
              </div>
            </div>
            {res.feedback.length > 0 && (
              <div className="stack-sm" style={{ marginTop: 'var(--s4)' }}>
                <p className="bold small" style={{ margin: 0 }}>User feedback on the public record</p>
                {res.feedback.map((f) => (
                  <div key={f.id} className="file-row"><span className="small">“{f.body}” <span className="xs muted">· {f.authorName} · {f.kind === 'adaptation-request' ? 'adaptation request' : 'feedback'}</span></span>
                    <span className="row" style={{ gap: 4 }}>
                      {f.status === 'new' ? <>
                        <button className="btn btn-quiet btn-sm" onClick={() => s.setFeedbackStatus(res.id, f.id, 'recorded')}>Record</button>
                        <button className="btn btn-quiet btn-sm" onClick={() => { s.setFeedbackStatus(res.id, f.id, 'revision-requested'); s.updateDraft(res.id, { changeSummary: `${d.changeSummary} User feedback: ${f.body}`.trim() }); }}>Use in this revision</button>
                      </> : <span className="tag">{f.status === 'recorded' ? 'Recorded' : 'In this revision'}</span>}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <label className="consent-bar">
            <input type="checkbox" checked={!!res.publishConsent} onChange={(e) => s.setPublishConsent(res.id, e.target.checked)} />
            <span><b className="small">Confirm that participant information, images and files can be shared under the chosen licence.</b><br /><span className="xs muted">Review the user-facing preview before submitting this revision. Publishing needs this and an approved review.</span></span>
          </label>
          {state === 'approved' && !res.publishConsent && <Notice kind="info">Approved. Tick the consent box to publish {d.version}.</Notice>}
          {actions}
        </div>
      </div>
    </div>
  );
}
