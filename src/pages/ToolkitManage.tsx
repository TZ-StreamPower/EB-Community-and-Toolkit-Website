import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { materialsTotal, toolkitReview } from '../components/toolkit';
import { gbp, Icon, Notice, Placeholder } from '../components/ui';
import { toolkitNo } from '../data/labels';
import type { Risk } from '../data/types';
import { useDemo } from '../store/demo';
import { ToolkitModeSwitch } from './ToolkitLibrary';

const sections = ['Needs & suitability', 'Design files', 'Materials & cost', 'Making steps', 'Risks & review', 'Versions & feedback'];
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const lines = (list: string[]) => list.map((x) => x.trim()).filter(Boolean);
// Placeholder uploads are named after the record, for example "care-supplies-organiser-source-2.step".
const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Required fields of section 01, in page order, with the id of the control to focus.
const required = [
  { key: 'goal', id: 'goal', message: 'Write the goal in the participant\'s own words.' },
  { key: 'suitableFor', id: 'suit', message: 'Add at least one line saying who or what this may suit.' },
  { key: 'notSuitableFor', id: 'notsuit', message: 'Add at least one limit, so people can tell when not to use it.' },
  { key: 'consentScope', id: 'consent-scope', message: 'Say what the participant agreed to share. Nothing is published without it.' },
] as const;
// "1,50" and "1.50" both mean one pound fifty. An empty cost counts as 0 (to be confirmed).
const parseCost = (raw: string) => (raw.trim() === '' ? 0 : Number(raw.trim().replace(',', '.')));
const FieldError = ({ id, children }: { id: string; children?: string }) =>
  children ? <span id={id} className="tk-error" role="alert"><Icon name="alert" size={14} /> {children}</span> : null;
const Required = () => <span className="tk-required"> (required)</span>;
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
  const [matError, setMatError] = useState<{ name?: string; cost?: string }>({});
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

  const total = materialsTotal(d.materials);
  const state = res.draftState ?? 'editing';
  // Section 01: live check of the required fields. An empty one shows a note under the field and blocks "Submit for review".
  const empty = { goal: !d.goal.trim(), suitableFor: lines(d.suitableFor).length === 0, notSuitableFor: lines(d.notSuitableFor).length === 0, consentScope: !d.consentScope.trim() };
  const problems = required.filter((r) => empty[r.key]);
  const errorOf = (key: (typeof required)[number]['key']) => (empty[key] ? required.find((r) => r.key === key)!.message : undefined);
  // Section 03: the row being typed. Its line total is shown before the row is added.
  const newCost = parseCost(mat.cost);
  const newCostOk = Number.isFinite(newCost) && newCost >= 0;
  const newLine = mat.cost.trim() !== '' && newCostOk ? gbp(materialsTotal([{ id: 'new', name: '', qty: mat.qty.trim() || '1', unitCost: newCost, supplier: '' }])) : '–';
  const addMaterial = () => {
    const name = mat.name.trim();
    const error = { name: name ? undefined : 'Enter the material or part first.', cost: newCostOk ? undefined : 'Use a number, for example 1.20.' };
    setMatError(error);
    if (error.name || error.cost) { document.getElementById(error.name ? 'mat-name' : 'mat-cost')?.focus(); return; }
    s.addMaterial(res.id, { name, qty: mat.qty.trim() || '1', unitCost: newCost, supplier: mat.supplier.trim() || 'To be confirmed' });
    setMat({ name: '', qty: '', cost: '', supplier: '' });
    s.toast(`Added ${name}. The estimated total is updated.`);
    document.getElementById('mat-name')?.focus();
  };
  const onMatKey = (e: React.KeyboardEvent) => { if (e.key === 'Enter') { e.preventDefault(); addMaterial(); } };
  const submit = () => {
    if (problems.length > 0) {
      s.toast(`${plural(problems.length, 'required field')} in section 01 ${problems.length === 1 ? 'is' : 'are'} empty. Fill ${problems.length === 1 ? 'it' : 'them'} in before submitting.`);
      const first = document.getElementById(problems[0].id);
      first?.scrollIntoView({ block: 'center' });
      first?.focus();
      return;
    }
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
          <ul className="side-list">{sections.map((t, i) => <li key={t}><a href={`#sec-${i + 1}`} onClick={(e) => { e.preventDefault(); document.getElementById(`sec-${i + 1}`)?.scrollIntoView({ behavior: 'smooth' }); }}>0{i + 1} {t}{i === 0 && problems.length > 0 && <span className="tag risk tk-count">{problems.length} to fill in</span>}</a></li>)}</ul>
          <hr />
          <h4>One shared record</h4>
          <p className="xs">You are editing the files and guidance people find in the library.</p>
          <p className="xs">The public record stays at <b>{res.public?.version ?? 'none'}</b> while this revision is a draft.</p>
          <Link className="btn btn-secondary btn-sm btn-block" to={`/toolkit/${res.id}?preview=draft`}>Preview user view</Link>
        </nav>

        <div className="stack">
          <section id="sec-1" className="card flat tk-form">
            <H n={1} action={problems.length > 0 ? <span className="tag risk" role="status">{problems.length} required {problems.length === 1 ? 'field is' : 'fields are'} empty</span> : <span className="tag green" role="status">All required fields filled</span>}>Needs & suitability</H>
            <div className="grid-2" style={{ gap: 'var(--s4)' }}>
              <div className="field">
                <label htmlFor="goal">Patient-defined goal<Required /></label>
                <textarea id="goal" className="input" style={{ minHeight: 90 }} required aria-invalid={empty.goal} aria-describedby={empty.goal ? 'goal-error' : undefined} value={d.goal} onChange={(e) => s.updateDraft(res.id, { goal: e.target.value })} />
                <FieldError id="goal-error">{errorOf('goal')}</FieldError>
              </div>
              <div className="field">
                <label htmlFor="consent-scope">What the participant agreed to share<Required /></label>
                <textarea id="consent-scope" className="input" style={{ minHeight: 90 }} required aria-invalid={empty.consentScope} aria-describedby={empty.consentScope ? 'consent-scope-error' : undefined} value={d.consentScope} onChange={(e) => s.updateDraft(res.id, { consentScope: e.target.value })} />
                <FieldError id="consent-scope-error">{errorOf('consentScope')}</FieldError>
              </div>
              <div className="field">
                <label htmlFor="suit">Suitable activities and individual needs<Required /></label>
                <textarea id="suit" className="input" style={{ minHeight: 90 }} required aria-invalid={empty.suitableFor} aria-describedby={empty.suitableFor ? 'suit-error' : 'suit-hint'} value={d.suitableFor.join('\n')} onChange={(e) => s.updateDraft(res.id, { suitableFor: e.target.value.split('\n') })} onBlur={() => s.updateDraft(res.id, { suitableFor: lines(d.suitableFor) })} />
                <span id="suit-hint" className="hint">One per line. Describe preferences, fit and support needs to consider.</span>
                <FieldError id="suit-error">{errorOf('suitableFor')}</FieldError>
              </div>
              <div className="field">
                <label htmlFor="notsuit">Not suitable for<Required /></label>
                <textarea id="notsuit" className="input" style={{ minHeight: 90 }} required aria-invalid={empty.notSuitableFor} aria-describedby={empty.notSuitableFor ? 'notsuit-error' : 'notsuit-hint'} value={d.notSuitableFor.join('\n')} onChange={(e) => s.updateDraft(res.id, { notSuitableFor: e.target.value.split('\n') })} onBlur={() => s.updateDraft(res.id, { notSuitableFor: lines(d.notSuitableFor) })} />
                <span id="notsuit-hint" className="hint">One per line. Limits, and situations where a professional should be asked first.</span>
                <FieldError id="notsuit-error">{errorOf('notSuitableFor')}</FieldError>
              </div>
            </div>
            <div className="field" style={{ marginTop: 'var(--s4)' }}>
              <label htmlFor="prefs">What can be personalised</label>
              <input id="prefs" className="input" value={d.preferences} onChange={(e) => s.updateDraft(res.id, { preferences: e.target.value })} />
              <span className="hint">Optional. Shown on the Adapt tab of the public page.</span>
            </div>
            <p className="xs muted" style={{ marginTop: 'var(--s3)' }}>Record the participant's own goal. Share only information they have agreed to make public.</p>
          </section>

          <section id="sec-2" className="card flat">
            <H n={2} action={<button className="btn btn-secondary btn-sm" onClick={() => { const name = `${slug(res.title)}-source-${d.files.length + 1}.step`; s.addFile(res.id, { name, kind: 'CAD', version: d.version, source: 'Placeholder upload' }); s.toast(`Added ${name} as ${d.version} (simulated upload)`); }}><Icon name="upload" size={16} /> Upload files</button>}>Design files</H>
            <div className="grid-2 tk-files" style={{ gap: 'var(--s4)' }}>
              <button className="drop-zone" onClick={() => { const name = `${slug(res.title)}-print-${d.files.length + 1}.stl`; s.addFile(res.id, { name, kind: 'STL', version: d.version, source: 'Placeholder upload' }); s.toast(`Added ${name} as ${d.version} (simulated upload)`); }}>
                <b className="small">Upload design source files</b><br /><span className="xs muted">Drop files here or choose files. CAD, STL and supporting documents.</span>
              </button>
              <div>
                <p className="xs muted" style={{ margin: '0 0 var(--s2)' }} role="status">{plural(d.files.length, 'file')} in this draft. The tag shows the version each file was added in.</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="stack-sm">
                  {d.files.map((f) => (
                    <li key={f.id} className="file-row tk-file-row">
                      <span className="tk-file-name"><b>{f.name}</b><br /><span className="xs muted">{f.kind} · {f.source}</span></span>
                      <span className="row" style={{ gap: 'var(--s2)', flexWrap: 'nowrap' }}>
                        <span className={`tag ${f.version === d.version ? 'green' : ''}`}>{f.version}{f.version === d.version ? ' · new' : ''}</span>
                        <button className="btn btn-quiet btn-sm" onClick={() => { s.removeFile(res.id, f.id); s.toast(`Removed ${f.name} from the draft.${res.public ? ' The public record is unchanged.' : ''}`); }}>Remove<span className="visually-hidden"> {f.name}</span></button>
                      </span>
                    </li>
                  ))}
                  {d.files.length === 0 && <li className="small muted">No files yet. A record can be published without files, for example a text guide.</li>}
                </ul>
              </div>
            </div>
          </section>

          <section id="sec-3" className="card flat tk-materials">
            <H n={3}>Materials & estimated cost</H>
            <div className="tk-table-wrap tk-form">
              <table className="table">
                <thead><tr><th>Material / part</th><th>Quantity</th><th>Unit cost</th><th>Line total</th><th>Supplier / notes</th><th><span className="visually-hidden">Actions</span></th></tr></thead>
                <tbody>
                  {d.materials.map((m) => <tr key={m.id}><td>{m.name}</td><td>{m.qty}</td><td>{gbp(m.unitCost)}</td><td>{gbp(materialsTotal([m]))}</td><td className="small">{m.supplier}</td><td><button className="btn btn-quiet btn-sm" onClick={() => { s.removeMaterial(res.id, m.id); s.toast(`Removed ${m.name}. The estimated total is updated.`); }} aria-label={`Remove ${m.name}`}><Icon name="trash" size={16} /></button></td></tr>)}
                  {d.materials.length === 0 && <tr><td colSpan={6} className="small muted">No materials yet. Add the first one in the row below.</td></tr>}
                  <tr>
                    <td><input id="mat-name" className="input" aria-label="Material or part (required)" placeholder="Add material or part" aria-invalid={!!matError.name} aria-describedby={matError.name ? 'mat-name-error' : undefined} value={mat.name} onChange={(e) => { setMat({ ...mat, name: e.target.value }); if (matError.name) setMatError({ ...matError, name: undefined }); }} onKeyDown={onMatKey} /></td>
                    <td><input className="input" aria-label="Quantity" placeholder="Enter qty" value={mat.qty} onChange={(e) => setMat({ ...mat, qty: e.target.value })} onKeyDown={onMatKey} /></td>
                    <td><input id="mat-cost" className="input" aria-label="Unit cost in pounds" placeholder="Enter cost" inputMode="decimal" aria-invalid={!!matError.cost} aria-describedby={matError.cost ? 'mat-cost-error' : undefined} value={mat.cost} onChange={(e) => { setMat({ ...mat, cost: e.target.value }); if (matError.cost) setMatError({ ...matError, cost: undefined }); }} onKeyDown={onMatKey} /></td>
                    <td className="small muted"><span className="visually-hidden">Line total of the new row: </span>{newLine}</td>
                    <td><input className="input" aria-label="Supplier or note" placeholder="Add source or note" value={mat.supplier} onChange={(e) => setMat({ ...mat, supplier: e.target.value })} onKeyDown={onMatKey} /></td>
                    <td />
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="xs muted tk-scroll-hint">Scroll the table sideways to see every column.</p>
            <div className="stack-sm" style={{ marginTop: 'var(--s2)' }}>
              <FieldError id="mat-name-error">{matError.name}</FieldError>
              <FieldError id="mat-cost-error">{matError.cost}</FieldError>
            </div>
            <div className="row between" style={{ marginTop: 'var(--s3)' }}>
              <button className="btn btn-secondary btn-sm" onClick={addMaterial}>Add material</button>
              <span className="small" role="status"><b>Estimated total:</b> {d.materials.length ? `${gbp(total)} for ${plural(d.materials.length, 'material')}` : 'To be confirmed'}</span>
            </div>
            <p className="xs muted" style={{ margin: 'var(--s2) 0 0' }}>Line total = unit cost × the number at the start of the quantity. Press Enter in the last row to add it.</p>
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
            <div className="grid-2 tk-versions" style={{ gap: 'var(--s4)' }}>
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
