import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BodyDialog, draftChanges, materialsTotal, toolkitReview } from '../components/toolkit';
import { gbp, Icon, Notice, Placeholder, relDate } from '../components/ui';
import { toolkitNo } from '../data/labels';
import type { MakingStep, ResourceFeedback, Risk } from '../data/types';
import { useDemo } from '../store/demo';
import { ToolkitModeSwitch } from './ToolkitLibrary';

const sections = ['Needs & suitability', 'Design files', 'Materials & cost', 'Making steps', 'Risks & review', 'Versions & feedback'];
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const lines = (list: string[]) => list.map((x) => x.trim()).filter(Boolean);
// Placeholder uploads are named after the record, for example "care-supplies-organiser-source-2.step".
const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Required fields of section 01, in page order, with the id of the control to focus.
const required = [
  { key: 'summary', id: 'summary', message: 'Describe the resource in one or two sentences.' },
  { key: 'goal', id: 'goal', message: 'Write the goal in the participant\'s own words.' },
  { key: 'suitableFor', id: 'suit', message: 'Add at least one line saying who or what this may suit.' },
  { key: 'notSuitableFor', id: 'notsuit', message: 'Add at least one limit, so people can tell when not to use it.' },
  { key: 'consentScope', id: 'consent-scope', message: 'Say what the participant agreed to share. Nothing is published without it.' },
] as const;
// "1,50" and "1.50" both mean one pound fifty. An empty cost counts as 0 (to be confirmed).
// When a row is removed its button goes with it. Focus moves to the same button on the next row, else the previous row,
// else a control that is always there. (A comma-separated id list: see the focus effect in the page.)
const neighbours = (rows: { id: string }[], i: number, prefix: string, fallback: string) =>
  [rows[i + 1], rows[i - 1]].filter(Boolean).map((r) => `${prefix}-${r.id}-remove`).concat(fallback).join(',');
const parseCost = (raw: string) => (raw.trim() === '' ? 0 : Number(raw.trim().replace(',', '.')));
const FieldError = ({ id, children }: { id: string; children?: string }) =>
  children ? <span id={id} className="tk-error" role="alert"><Icon name="alert" size={14} /> {children}</span> : null;
const Required = () => <span className="tk-required"> (required)</span>;
// Section 05: how each risk status is shown next to its selector.
const riskTag: Record<Risk['status'], { label: string; cls: string }> = {
  open: { label: 'Open', cls: 'risk' },
  mitigated: { label: 'Addressed', cls: 'green' },
  'needs-professional': { label: 'For a professional', cls: 'blue' },
};
// Section 06: how each feedback status is shown to the authors.
const feedbackTag = (status: ResourceFeedback['status'], version: string) =>
  status === 'new' ? { label: 'New', cls: 'tk-tag-new' } : status === 'recorded' ? { label: 'Recorded', cls: 'green' } : { label: `Revision requested for ${version}`, cls: 'blue' };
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
  const [riskError, setRiskError] = useState(false);
  // Sections 04 to 06: a one-line confirmation of the last change to the steps, the row to highlight,
  // whether "Submit for review" was already stopped by an unfinished step, and where focus goes after the next render.
  const [stepNote, setStepNote] = useState<{ text: string; undo?: { step: MakingStep; index: number } } | null>(null);
  const [flash, setFlash] = useState<{ id: string; n: number } | null>(null);
  const [tried, setTried] = useState(false);
  const focusNext = useRef<string | null>(null);
  // Publishing: the confirmation dialog, the note shown when its consent box is not ticked, and when "Save draft" was last used.
  const [publishOpen, setPublishOpen] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  // The page stays mounted when another record is opened, so the unsaved entry rows and notes are cleared.
  useEffect(() => { setMat({ name: '', qty: '', cost: '', supplier: '' }); setMatError({}); setRisk(''); setRiskError(false); setStepNote(null); setFlash(null); setTried(false); setPublishOpen(false); setConsentError(false); setSavedAt(null); }, [id]);
  // Moving or removing a step re-renders the list, which drops keyboard focus. Put it back on the control that was used
  // (a comma-separated list of ids: the first one that exists and is not disabled gets focus).
  useEffect(() => {
    const want = focusNext.current;
    if (!want) return;
    focusNext.current = null;
    const el = want === 'last-step-title'
      ? [...document.querySelectorAll<HTMLElement>('[data-step-title]')].pop()
      : want.split(',').map((x) => document.getElementById(x) as HTMLButtonElement | null).find((e) => e && !e.disabled);
    el?.focus();
  });
  if (!res) return <div className="container empty"><h1>Resource not found</h1><Link to="/toolkit">Back to the library</Link></div>;
  const d = res.draft;

  // A shorter head than the library's (same order: breadcrumb, title, mode switch), so the form starts on the
  // first screen of a 1280 x 720 display. The line that explains the page sits beside the switch on wide screens.
  const head = (
    <header className="page-head tk-manage-head">
      <p className="breadcrumb"><Link to="/toolkit">Toolkit</Link> / <Link to="/toolkit/manage">Contribute & manage</Link> / {res.title}</p>
      <h1>Toolkit<span className="visually-hidden">: editing {res.title}</span></h1>
      <div className="tk-manage-head-row">
        <ToolkitModeSwitch mode="manage" />
        <Link className="small" to="/toolkit/manage"><Icon name="back" size={14} /> All records in progress</Link>
      </div>
    </header>
  );

  if (!d) {
    const waiting = res.feedback.filter((f) => f.status === 'new').length;
    return (
      <div className="container">
        {head}
        <div className="card flat stack" style={{ maxWidth: 720 }}>
          <h2 id="record-title" tabIndex={-1}>{res.title}</h2>
          <p>Public record <b>{res.public?.version}</b> is live. There is no working draft.</p>
          {res.history[0] && (
            <div className="version-pair">
              <div className="v public"><b>{res.history[0].version} · {res.history[0].summary}</b><br /><span className="xs muted">Published: {relDate(res.history[0].date)} · {res.history[0].reason}</span></div>
            </div>
          )}
          {waiting > 0 && <Notice kind="info" title={`${plural(waiting, 'new entry', 'new entries')} from users`}>Start a new draft to record the feedback or to request a revision.</Notice>}
          <p className="small muted">Starting a draft copies the public record. Users keep seeing {res.public?.version} until a new version is reviewed and published.</p>
          <div className="row">
            <button className="btn btn-primary" onClick={() => { s.startNewDraft(res.id); s.toast('New working draft started. The public record is unchanged.'); window.scrollTo({ top: 0 }); focusNext.current = 'record-title'; }}>Start a new draft</button>
            <Link className="btn btn-secondary" to={`/toolkit/${res.id}`}>View public record</Link>
            <Link className="btn btn-secondary" to={`/toolkit/${res.id}?tab=history`}>See version history</Link>
          </div>
          <h3>Other records you can manage</h3>
          <ul className="side-list">{s.resources.filter((r) => r.id !== res.id).map((r) => <li key={r.id}><Link to={`/toolkit/${r.id}/manage`}>{r.title} {r.draft ? `· draft ${r.draft.version}` : ''}</Link></li>)}</ul>
        </div>
      </div>
    );
  }

  const total = materialsTotal(d.materials);
  const state = res.draftState ?? 'editing';
  const stateLabel = state === 'editing' ? 'Editing' : state === 'submitted' ? 'Submitted' : 'Approved';
  // Section 06 and the publish dialog: what differs from the public record, and whether the authors said why.
  const changes = draftChanges(res.public, d);
  const noSummary = !d.changeSummary.trim();
  // Section 01: live check of the required fields. An empty one shows a note under the field and blocks "Submit for review".
  const empty = { summary: !d.summary.trim(), goal: !d.goal.trim(), suitableFor: lines(d.suitableFor).length === 0, notSuitableFor: lines(d.notSuitableFor).length === 0, consentScope: !d.consentScope.trim() };
  const problems = required.filter((r) => empty[r.key]);
  const errorOf = (key: (typeof required)[number]['key']) => (empty[key] ? required.find((r) => r.key === key)!.message : undefined);
  // Unfinished items per section, shown in the section list (index 0 is section 01, index 3 is section 04).
  const toFill: Record<number, number> = { 0: problems.length, 3: d.steps.filter((st) => !st.title.trim() || !st.body.trim()).length };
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
  const flashRow = (rowId: string) => setFlash((f) => ({ id: rowId, n: (f?.n ?? 0) + 1 }));
  const flashClass = (rowId: string) => (flash?.id === rowId ? (flash.n % 2 ? ' tk-flash-a' : ' tk-flash-b') : '');
  // Section 04: steps are reordered, removed and restored through updateDraft, so the store needs no extra action.
  const stepName = (st: MakingStep) => (st.title.trim() ? `“${st.title.trim()}”` : 'The untitled step');
  const stepProblems = d.steps.flatMap((st, i) => (!st.title.trim() || !st.body.trim() ? [i] : []));
  const addStep = () => {
    s.addStep(res.id, { title: '', body: '', imageAlt: '' });
    setStepNote({ text: `Step ${d.steps.length + 1} added. Give it a title and instructions.` });
    focusNext.current = 'last-step-title';
  };
  const moveStep = (index: number, by: -1 | 1) => {
    const to = index + by;
    if (to < 0 || to >= d.steps.length) return;
    const steps = [...d.steps];
    const [moved] = steps.splice(index, 1);
    steps.splice(to, 0, moved);
    s.updateDraft(res.id, { steps });
    setStepNote({ text: `${stepName(moved)} moved ${by < 0 ? 'up' : 'down'}. It is now step ${to + 1} of ${steps.length}.` });
    flashRow(moved.id);
    focusNext.current = (by < 0 ? ['up', 'down'] : ['down', 'up']).concat('title').map((x) => `step-${moved.id}-${x}`).join(',');
  };
  const removeStep = (index: number) => {
    const step = d.steps[index];
    s.removeStep(res.id, step.id);
    setStepNote({ text: `Step ${index + 1} ${step.title.trim() ? `“${step.title.trim()}” ` : ''}removed.`, undo: { step, index } });
    focusNext.current = 'step-undo';
  };
  const undoRemove = () => {
    if (!stepNote?.undo) return;
    const { step, index } = stepNote.undo;
    const steps = [...d.steps];
    const at = Math.min(index, steps.length);
    steps.splice(at, 0, step);
    s.updateDraft(res.id, { steps });
    setStepNote({ text: `${stepName(step)} is back as step ${at + 1}.` });
    flashRow(step.id);
    focusNext.current = ['up', 'down', 'title'].map((x) => `step-${step.id}-${x}`).join(',');
  };
  // Section 05
  const riskCount = (st: Risk['status']) => d.risks.filter((r) => r.status === st).length;
  const riskSummary = d.risks.length === 0
    ? 'No risks recorded yet.'
    : `${plural(d.risks.length, 'point')}: ${riskCount('open')} open · ${riskCount('mitigated')} addressed · ${riskCount('needs-professional')} for a professional`;
  const addRisk = () => {
    if (!risk.trim()) { setRiskError(true); document.getElementById('new-risk')?.focus(); return; }
    s.addRisk(res.id, risk.trim());
    setRisk(''); setRiskError(false);
  };
  // After approval the next step is "Publish" in the action bar. Focus goes there: the button in section 05 is removed.
  const approve = () => { s.simulateApproval(res.id); s.toast('Demo reviewer approved this version (simulated)'); focusNext.current = 'draft-primary'; };
  const reviewSteps = [
    { label: `Working draft ${d.version}`, note: 'Being edited. Users cannot see it.' },
    { label: 'Submitted for review', note: 'A reviewer looks at the risks and limits (simulated).' },
    { label: 'Approved by the reviewer', note: 'A simulated review, not a clinical assessment.' },
    { label: 'Published as the public record', note: `Needs the approval and the consent box. Until then users see ${res.public ? res.public.version : 'no public record'}.` },
  ];
  const reviewAt = state === 'editing' ? 0 : state === 'submitted' ? 1 : 2;
  // Section 06
  const fbCount = (st: ResourceFeedback['status']) => res.feedback.filter((f) => f.status === st).length;
  const feedbackSummary = `${plural(res.feedback.length, 'entry', 'entries')}: ${fbCount('new')} new · ${fbCount('recorded')} recorded · ${fbCount('revision-requested')} in this revision`;
  const recordFeedback = (f: ResourceFeedback) => {
    s.setFeedbackStatus(res.id, f.id, 'recorded');
    flashRow(f.id);
    s.toast('Feedback recorded. It stays with the record for later versions.');
    focusNext.current = `fb-${f.id}-revise,fb-${f.id}`;
  };
  const requestRevision = (f: ResourceFeedback) => {
    // The text of an adaptation request is personal. Only a neutral line goes into the change summary, which becomes public.
    const line = f.kind === 'adaptation-request' ? 'Responds to an adaptation request.' : `Responds to user feedback: “${f.body}”`;
    s.setFeedbackStatus(res.id, f.id, 'revision-requested');
    if (!d.changeSummary.includes(line)) s.updateDraft(res.id, { changeSummary: `${d.changeSummary.trim()} ${line}`.trim() });
    flashRow(f.id);
    s.toast(`Revision requested. A line was added to “What changed and why” for ${d.version}.${state === 'approved' ? ' The draft changed after approval, so it needs a new review.' : ''}`);
    // Both buttons of the entry are gone now. Focus stays on the entry itself.
    focusNext.current = `fb-${f.id}`;
  };
  const submit = () => {
    if (problems.length > 0) {
      s.toast(`${plural(problems.length, 'required field')} in section 01 ${problems.length === 1 ? 'is' : 'are'} empty. Fill ${problems.length === 1 ? 'it' : 'them'} in before submitting.`);
      const first = document.getElementById(problems[0].id);
      first?.scrollIntoView({ block: 'center' });
      first?.focus();
      return;
    }
    if (stepProblems.length > 0) {
      setTried(true);
      const st = d.steps[stepProblems[0]];
      s.toast(`Step ${stepProblems[0] + 1} needs a title and instructions. Fill it in or remove it before submitting.`);
      const el = document.getElementById(`step-${st.id}-${st.title.trim() ? 'body' : 'title'}`);
      el?.scrollIntoView({ block: 'center' });
      el?.focus();
      return;
    }
    if (noSummary) {
      setTried(true);
      s.toast('Say what changed and why in section 06 before submitting.');
      const el = document.getElementById('chg');
      el?.scrollIntoView({ block: 'center' });
      el?.focus();
      return;
    }
    s.submitDraft(res.id); s.toast('Submitted for review (simulated). The public record is unchanged.');
  };
  const saveDraft = () => {
    const at = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setSavedAt(at);
    s.toast(`Draft ${d.version} saved at ${at}. Only the authors can see it.`);
  };
  const openPublish = () => { setConsentError(false); setPublishOpen(true); };
  // The store refuses to publish without approval and consent as well. This is the visible half of that rule.
  const confirmPublish = () => {
    if (!res.publishConsent) { setConsentError(true); document.getElementById('publish-consent')?.focus(); return; }
    const version = d.version;
    s.publishDraft(res.id);
    setPublishOpen(false);
    s.toast(`Published ${version}. It is now the public record and the version history is updated.`);
    // The page becomes the short "no working draft" view: go to its top and put focus on the title.
    window.scrollTo({ top: 0 });
    focusNext.current = 'record-title';
  };
  // One action bar for the draft. On wide screens it stays at the bottom of the window.
  const actions = (
    <div id="draft-actions" className="tk-actionbar" role="region" aria-label="Draft actions">
      <div className="tk-actionbar-state">
        <span><b className="small">Working draft {d.version}</b> <span className={`status ${d.review}`}>{stateLabel}</span></span>
        <span className="xs muted" role="status">{savedAt ? `Saved at ${savedAt}.` : 'Changes are kept as you type.'} Users see {res.public ? `public record ${res.public.version}` : 'no public record yet'}.</span>
      </div>
      <div className="row">
        <button className="btn btn-secondary" onClick={saveDraft}>Save draft</button>
        <Link className="btn btn-secondary" to={`/toolkit/${res.id}?preview=draft`}>Preview user view</Link>
        {/* One button element for the three steps: keyboard focus stays on it when "Submit" becomes "Simulate" and then "Publish". */}
        <button id="draft-primary" className="btn btn-primary" onClick={state === 'editing' ? submit : state === 'submitted' ? approve : openPublish}>
          {state === 'editing' ? 'Submit for review' : state === 'submitted' ? 'Simulate reviewer approval' : `Publish ${d.version}`}
        </button>
      </div>
    </div>
  );

  return (
    <div className="container">
      {head}
      <h2 id="record-title" tabIndex={-1} style={{ fontSize: 'var(--fs-2xl)', marginBottom: 'var(--s4)' }}>{res.title}</h2>
      <div className="with-aside">
        <nav className="panel sticky" aria-label="Record sections">
          <h2 className="as-h4">Record sections</h2>
          <p className="xs muted">{toolkitNo(res.id)} · Draft {d.version} · <span className={`status ${d.review}`} style={{ padding: '0 8px' }}>{stateLabel}</span></p>
          <ul className="side-list">{sections.map((t, i) => <li key={t}><a href={`#sec-${i + 1}`} onClick={(e) => { e.preventDefault(); document.getElementById(`sec-${i + 1}`)?.scrollIntoView({ behavior: 'smooth' }); }}>0{i + 1} {t}{toFill[i] > 0 && <span className="tag risk tk-count">{toFill[i]} to fill in</span>}</a></li>)}</ul>
          {/* A shortcut to the action bar, which comes after the whole form in the page order. Always shown on narrow screens;
              on wide screens (where the bar is on screen anyway) it appears when it gets keyboard focus. */}
          <p className="xs tk-skip-actions" style={{ margin: 'var(--s2) 0 0' }}><a href="#draft-actions" onClick={(e) => { e.preventDefault(); document.getElementById('draft-actions')?.scrollIntoView({ block: 'nearest' }); document.getElementById('draft-primary')?.focus({ preventScroll: true }); }}>Save, preview and submit</a></p>
          <hr />
          <h2 className="as-h4">One shared record</h2>
          <p className="xs">You are editing the files and guidance people find in the library.</p>
          <p className="xs">The public record stays at <b>{res.public?.version ?? 'none'}</b> while this revision is a draft.</p>
          <Link className="btn btn-secondary btn-sm btn-block" to={`/toolkit/${res.id}?preview=draft`}>Preview user view</Link>
        </nav>

        <div className="stack">
          <section id="sec-1" className="card flat tk-form">
            <H n={1} action={problems.length > 0 ? <span className="tag risk" role="status">{problems.length} required {problems.length === 1 ? 'field is' : 'fields are'} empty</span> : <span className="tag green" role="status">All required fields filled</span>}>Needs & suitability</H>
            <div className="field" style={{ marginBottom: 'var(--s4)' }}>
              <label htmlFor="summary">Short description<Required /></label>
              <textarea id="summary" className="input" style={{ minHeight: 64 }} required aria-invalid={empty.summary} aria-describedby={empty.summary ? 'summary-error' : 'summary-hint'} value={d.summary} onChange={(e) => s.updateDraft(res.id, { summary: e.target.value })} />
              <span id="summary-hint" className="hint">One or two sentences. Shown under the title in the library and on the record.</span>
              <FieldError id="summary-error">{errorOf('summary')}</FieldError>
            </div>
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
            <H n={2} action={<button id="file-upload" className="btn btn-secondary btn-sm" onClick={() => { const name = `${slug(res.title)}-source-${d.files.length + 1}.step`; s.addFile(res.id, { name, kind: 'CAD', version: d.version, source: 'Placeholder upload' }); s.toast(`Added ${name} as ${d.version} (simulated upload)`); }}><Icon name="upload" size={16} /> Upload files</button>}>Design files</H>
            <div className="grid-2 tk-files" style={{ gap: 'var(--s4)' }}>
              <button className="drop-zone" onClick={() => { const name = `${slug(res.title)}-print-${d.files.length + 1}.stl`; s.addFile(res.id, { name, kind: 'STL', version: d.version, source: 'Placeholder upload' }); s.toast(`Added ${name} as ${d.version} (simulated upload)`); }}>
                <b className="small">Upload design source files</b><br /><span className="xs muted">Drop files here or choose files. CAD, STL and supporting documents.</span>
              </button>
              <div>
                <p className="xs muted" style={{ margin: '0 0 var(--s2)' }} role="status">{plural(d.files.length, 'file')} in this draft. The tag shows the version each file was added in.</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="stack-sm">
                  {d.files.map((f, i) => (
                    <li key={f.id} className="file-row tk-file-row">
                      <span className="tk-file-name"><b>{f.name}</b><br /><span className="xs muted">{f.kind} · {f.source}</span></span>
                      <span className="row" style={{ gap: 'var(--s2)', flexWrap: 'nowrap' }}>
                        <span className={`tag ${f.version === d.version ? 'green' : ''}`}>{f.version}{f.version === d.version ? ' · new' : ''}</span>
                        <button id={`file-${f.id}-remove`} className="btn btn-quiet btn-sm" onClick={() => { s.removeFile(res.id, f.id); s.toast(`Removed ${f.name} from the draft.${res.public ? ' The public record is unchanged.' : ''}`); focusNext.current = neighbours(d.files, i, 'file', 'file-upload'); }}>Remove<span className="visually-hidden"> {f.name}</span></button>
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
                  {d.materials.map((m, i) => <tr key={m.id}><td>{m.name}</td><td>{m.qty}</td><td>{gbp(m.unitCost)}</td><td>{gbp(materialsTotal([m]))}</td><td className="small">{m.supplier}</td><td><button id={`mat-${m.id}-remove`} className="btn btn-quiet btn-sm" onClick={() => { s.removeMaterial(res.id, m.id); s.toast(`Removed ${m.name}. The estimated total is updated.`); focusNext.current = neighbours(d.materials, i, 'mat', 'mat-name'); }} aria-label={`Remove ${m.name}`}><Icon name="trash" size={16} /></button></td></tr>)}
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

          <section id="sec-4" className="card flat tk-form">
            <H n={4} action={<button className="btn btn-secondary btn-sm" onClick={addStep}><Icon name="plus" size={16} /> Add step</button>}>Accessible making instructions</H>
            <p className="xs muted tk-status-line" role="status">
              {stepNote ? stepNote.text : d.steps.length === 0 ? 'No steps yet.' : `${plural(d.steps.length, 'step')} in this draft.${d.steps.length > 1 ? ' The arrows change the order.' : ''}`}
              {stepNote?.undo && <> <button id="step-undo" className="tk-linkbtn" onClick={undoRemove}>Undo</button></>}
            </p>
            {d.steps.length === 0 && <p className="small muted" style={{ margin: 0 }}>Choose “Add step” to write the first one. A record can be published without a guide, for example a set of files.</p>}
            <ol style={{ listStyle: 'none', padding: 0, margin: 0 }} className="stack-sm">
              {d.steps.map((st, i) => {
                const noTitle = !st.title.trim();
                const noBody = !st.body.trim();
                return (
                  <li key={st.id} className={`step-row${flashClass(st.id)}`}>
                    <span className="sec-num" style={{ fontSize: 'var(--fs-lg)' }}>{String(i + 1).padStart(2, '0')}</span>
                    <div className="stack-sm">
                      <input id={`step-${st.id}-title`} data-step-title className="input" aria-label={`Step ${i + 1} title`} placeholder="Name this step" aria-invalid={tried && noTitle} value={st.title} onChange={(e) => s.updateStep(res.id, st.id, { title: e.target.value })} />
                      <textarea id={`step-${st.id}-body`} className="input" style={{ minHeight: 64 }} aria-label={`Step ${i + 1} instructions`} placeholder="Say what to do, in plain language." aria-invalid={tried && noBody} value={st.body} onChange={(e) => s.updateStep(res.id, st.id, { body: e.target.value })} />
                      {(noTitle || noBody) && <span className="hint" style={{ color: 'var(--st-risk)' }}>{noTitle && noBody ? 'A title and instructions are' : noTitle ? 'A title is' : 'Instructions are'} needed before you submit.</span>}
                    </div>
                    <Placeholder label="Step image" tone="sand" />
                    <div className="field"><label className="xs" htmlFor={`alt-${st.id}`}>Image text</label><input id={`alt-${st.id}`} className="input" placeholder="Describe this step" value={st.imageAlt} onChange={(e) => s.updateStep(res.id, st.id, { imageAlt: e.target.value })} />{!st.imageAlt && <span className="hint" style={{ color: 'var(--st-risk)' }}>Needed for accessible guides</span>}</div>
                    <div className="tk-step-tools">
                      <button id={`step-${st.id}-up`} className="btn btn-quiet btn-sm tk-rot-up" aria-label={`Move step ${i + 1} up`} disabled={i === 0} onClick={() => moveStep(i, -1)}><Icon name="arrow" size={16} /></button>
                      <button id={`step-${st.id}-down`} className="btn btn-quiet btn-sm tk-rot-down" aria-label={`Move step ${i + 1} down`} disabled={i === d.steps.length - 1} onClick={() => moveStep(i, 1)}><Icon name="arrow" size={16} /></button>
                      <button className="btn btn-quiet btn-sm" aria-label={`Remove step ${i + 1}`} onClick={() => removeStep(i)}><Icon name="trash" size={16} /></button>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <section id="sec-5" className="card flat tk-form">
            <H n={5} action={<span className={`status ${d.review}`}>{toolkitReview[d.review]}</span>}>Risks & review record</H>
            <div className="grid-2" style={{ gap: 'var(--s4)' }}>
              <div className="stack-sm">
                <p className="bold small" style={{ margin: 0 }}>Risks, limits and points to assess</p>
                <p className="xs muted" role="status" style={{ margin: 0 }}>{riskSummary}</p>
                {d.risks.map((r) => (
                  <div key={r.id} className={`file-row tk-file-row${flashClass(r.id)}`}>
                    <span className="tk-file-name"><span className={`tag ${riskTag[r.status].cls}`}>{riskTag[r.status].label}</span><br /><span className="tk-risk-text">{r.text}</span></span>
                    <span>
                      <select className="input" style={{ width: 'auto', minHeight: 36 }} aria-label={`Status of ${r.text}`} value={r.status} onChange={(e) => { s.setRiskStatus(res.id, r.id, e.target.value as Risk['status']); flashRow(r.id); }}>
                        <option value="open">Open</option><option value="mitigated">Addressed</option><option value="needs-professional">Needs professional</option>
                      </select>
                    </span>
                  </div>
                ))}
                <form className="row" onSubmit={(e) => { e.preventDefault(); addRisk(); }}>
                  <input id="new-risk" className="input" style={{ flex: 1 }} aria-label="New risk" placeholder="Describe fit, use limits and unresolved concerns." aria-invalid={riskError} aria-describedby={riskError ? 'new-risk-error' : undefined} value={risk} onChange={(e) => { setRisk(e.target.value); if (riskError) setRiskError(false); }} />
                  <button className="btn btn-secondary btn-sm" type="submit">Add</button>
                </form>
                <FieldError id="new-risk-error">{riskError ? 'Describe the risk or limit first.' : undefined}</FieldError>
              </div>
              <div className="stack-sm">
                <p className="bold small" style={{ margin: 0 }}>Review record</p>
                <ol className="timeline">
                  {reviewSteps.map((st, i) => (
                    <li key={st.label} className={i === reviewAt ? 'current' : ''} aria-current={i === reviewAt ? 'step' : undefined}>
                      <b className={`small${i > reviewAt ? ' muted' : ''}`}>{st.label}</b>{i < reviewAt && <> <span className="tag green">Done</span></>}{i === reviewAt && <> <span className="tag blue">Now</span></>}
                      <p className="xs muted" style={{ margin: 0 }}>{st.note}</p>
                    </li>
                  ))}
                </ol>
                <div className="panel blue small" style={{ padding: 'var(--s3)' }}>{d.reviewNote}</div>
                {state !== 'approved' && <button className={`btn btn-sm ${state === 'editing' ? 'btn-blue' : 'btn-secondary'}`} onClick={state === 'editing' ? submit : approve}>{state === 'editing' ? 'Request professional review' : 'Simulate reviewer approval'}</button>}
                {state === 'approved' && <p className="small" style={{ margin: 0 }}>Approved. Choose “Publish {d.version}” in the action bar. It asks you to confirm consent first.</p>}
                <p className="xs muted">Concept only. Not clinically validated. Keep the review status visible with the resource.</p>
              </div>
            </div>
          </section>

          <section id="sec-6" className="card flat tk-form">
            <H n={6}>Versions, changes & feedback</H>
            <div className="grid-2 tk-versions" style={{ gap: 'var(--s4)' }}>
              <div className="version-pair">
                <div className="v public"><b>Public record {res.public?.version ?? '—'}</b><br /><span className="xs muted">{res.public ? `Concept · ${toolkitReview[res.public.review]}` : 'Not published yet'}</span></div>
                <div className="v draft"><b>Working draft {d.version}</b><br /><span className="xs muted">Private until reviewed and published</span></div>
                {res.projectId && <Link className="btn btn-secondary btn-sm" to={`/co-create/projects/${res.projectId}`}>View project feedback</Link>}
              </div>
              <div className="field">
                <label htmlFor="chg">What changed and why?<Required /></label>
                <textarea id="chg" className="input" style={{ minHeight: 90 }} placeholder="Describe the revision and link the feedback." required aria-invalid={tried && noSummary} aria-describedby={tried && noSummary ? 'chg-error' : 'chg-hint'} value={d.changeSummary} onChange={(e) => s.updateDraft(res.id, { changeSummary: e.target.value })} />
                <span id="chg-hint" className="hint">Shown in the version history once {d.version} is published. Draft changes do not replace the public record until reviewed and shared.</span>
                <FieldError id="chg-error">{tried && noSummary ? 'Say what changed in this version and why.' : undefined}</FieldError>
              </div>
            </div>
            <div className="tk-changes" style={{ marginTop: 'var(--s4)' }}>
              <p className="bold small" style={{ margin: 0 }}>{res.public ? `Working draft ${d.version} compared with public record ${res.public.version}` : `Working draft ${d.version}`} <span className="tag" role="status">{res.public ? plural(changes.length, 'difference') : 'Not published yet'}</span></p>
              {changes.length === 0 ? <p className="small muted" style={{ margin: 'var(--s2) 0 0' }}>Nothing differs from the public record yet.</p> : <ul>{changes.map((c) => <li key={c}>{c}</li>)}</ul>}
            </div>
            <div className="stack-sm" style={{ marginTop: 'var(--s4)' }}>
              <div className="row between">
                <p className="bold small" style={{ margin: 0 }}>User feedback on the public record</p>
                <span className="xs muted" role="status">{res.feedback.length === 0 ? 'No entries yet' : feedbackSummary}</span>
              </div>
              {res.feedback.length === 0 && <p className="small muted" style={{ margin: 0 }}>Feedback and adaptation requests sent from the public page appear here.</p>}
              {res.feedback.map((f) => {
                const tag = feedbackTag(f.status, d.version);
                return (
                  <div key={f.id} id={`fb-${f.id}`} tabIndex={-1} className={`file-row tk-file-row${flashClass(f.id)}`}>
                    <span className="small tk-file-name">“{f.body}”<br /><span className="xs muted">{f.authorName} · {relDate(f.createdAt)} · {f.kind === 'adaptation-request' ? 'Adaptation request' : 'Feedback'}</span></span>
                    <span className="row" style={{ gap: 'var(--s2)', justifyContent: 'flex-end' }}>
                      <span className={`tag ${tag.cls}`}>{tag.label}</span>
                      {f.status === 'new' && <button className="btn btn-secondary btn-sm" onClick={() => recordFeedback(f)}>Record feedback<span className="visually-hidden"> from {f.authorName}</span></button>}
                      {f.status !== 'revision-requested' && <button id={`fb-${f.id}-revise`} className="btn btn-secondary btn-sm" onClick={() => requestRevision(f)}>Request revision<span className="visually-hidden"> for the entry from {f.authorName}</span></button>}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <label className="consent-bar">
            <input type="checkbox" checked={!!res.publishConsent} onChange={(e) => { s.setPublishConsent(res.id, e.target.checked); if (e.target.checked) setConsentError(false); }} />
            <span><b className="small">Confirm that participant information, images and files can be shared under the chosen licence.</b><br /><span className="xs muted">Review the user-facing preview before submitting this revision. Publishing needs this and an approved review. The same box is in the publish dialog.</span></span>
          </label>
          {state === 'approved' && <Notice kind="info" title={`${d.version} is approved`}>{res.publishConsent ? `Choose “Publish ${d.version}” to make it the public record.` : `Choose “Publish ${d.version}”. Nothing is published until the consent box is ticked.`}</Notice>}
          {actions}
        </div>
      </div>
      <BodyDialog open={publishOpen} onClose={() => setPublishOpen(false)} title={`Publish ${d.version} as the public record?`} wide>
        <div className="stack tk-publish">
          <p style={{ margin: 0 }}>{res.public
            ? `${d.version} replaces ${res.public.version} for everyone who opens this record. ${res.public.version} stays in the version history.`
            : `${d.version} becomes the first public version. Until now only the authors could see this record.`}</p>
          <div className="panel tk-changes">
            <p className="bold small" style={{ margin: 0 }}>What changed and why</p>
            <p className="small" style={{ margin: '4px 0 0' }}>{d.changeSummary}</p>
            {res.public && changes.length > 0 && <ul>{changes.map((c) => <li key={c}>{c}</li>)}</ul>}
          </div>
          <label className="consent-bar">
            <input id="publish-consent" type="checkbox" checked={!!res.publishConsent} aria-invalid={consentError} aria-describedby={consentError ? 'publish-consent-error' : undefined} onChange={(e) => { s.setPublishConsent(res.id, e.target.checked); if (e.target.checked) setConsentError(false); }} />
            <span className="small"><b>I confirm that participant information, images and files can be shared under {res.licence}.</b></span>
          </label>
          <FieldError id="publish-consent-error">{consentError ? 'Tick the box to confirm consent. Nothing is published without it.' : undefined}</FieldError>
          <div className="row" style={{ justifyContent: 'flex-end' }}>
            <button className="btn btn-secondary" onClick={() => setPublishOpen(false)}>Not yet</button>
            <button className="btn btn-primary tk-guard" aria-disabled={!res.publishConsent} onClick={confirmPublish}>Publish {d.version}</button>
          </div>
        </div>
      </BodyDialog>
    </div>
  );
}
