import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { sceneAlt } from '../components/toolkit';
import { Avatar, Icon, Notice, Placeholder, ProtoTag, relDate, ReviewStatus, VoiceButton } from '../components/ui';
import type { ConceptVersion, Feedback, ProjectStage } from '../data/types';
import { memberById, useDemo } from '../store/demo';
import { sceneUrl, type Scene } from '../data/illustrations';

// The stage follows what has happened in the project. Each entry says what starts it.
const stages: { id: ProjectStage; label: string; starts: string }[] = [
  { id: 'needs', label: 'Needs', starts: 'the goal, written by the person it is for' },
  { id: 'design', label: 'Design', starts: 'the maker adds a concept' },
  { id: 'review', label: 'Review', starts: 'the goal owner approves a concept, or a professional review is requested' },
  { id: 'share', label: 'Share', starts: 'the project is documented to the Toolkit' },
];
const decisionLabel: Record<NonNullable<Feedback['decision']>, string> = { keep: 'Keep as it is', revise: 'Asked for a revision', approve: 'Approved for review' };

// Version thumbnails. A drawing-tool project shows the holder renders (v0.1 side view, v0.2 in use);
// any other project shows the shared sketching scenes, so the picture never contradicts the project.
const holderScene: Record<ConceptVersion['sketch'], Scene> = { 'holder-a': 'grip', 'holder-b': 'gripAlt', 'holder-c': 'sketch' };
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export default function Workspace() {
  const { id } = useParams();
  const nav = useNavigate();
  const s = useDemo();
  const p = s.projects.find((x) => x.id === id);
  const [text, setText] = useState('');
  const [img, setImg] = useState(false);
  // Flow B: the goal of a project started from a maker's idea, while the co-designer is writing it.
  const [goalText, setGoalText] = useState('');
  const [goalError, setGoalError] = useState(false);
  const [stageNote, setStageNote] = useState<ProjectStage | null>(null);
  if (!p) return <div className="container empty"><h1>Project not found</h1><Link to="/co-create">Back to Co-create</Link></div>;
  const owner = memberById(p.goalOwnerId);
  const current = p.concepts[p.concepts.length - 1];
  const versionNo = p.concepts.length;

  // Which concept version a piece of feedback responds to (-1: sent before any concept).
  // New feedback carries conceptId; older demo data falls back on dates.
  const conceptIndexOf = (f: Feedback) => f.conceptId
    ? p.concepts.findIndex((c) => c.id === f.conceptId)
    : p.concepts.reduce((found, c, i) => (c.createdAt <= f.createdAt ? i : found), -1);
  // Revision notes: what the goal owner has said about the current version.
  const notes = current ? p.feedback.filter((f) => f.authorId === p.goalOwnerId && conceptIndexOf(f) === versionNo - 1) : [];
  const awaitingOwner = !!current && notes.length === 0;

  const idea = s.ideas.find((i) => i.id === p.ideaId);
  const activity = s.needs.find((n) => n.id === p.needId)?.activity ?? idea?.activity;
  const record = s.resources.find((r) => r.id === p.resourceId);

  // Where the project stands. Nothing is skipped: goal, concept, the goal owner's approval, then the Toolkit.
  const goalOpen = p.goalConfirmed === false;
  const approved = !!current && p.feedback.some((f) => f.authorId === p.goalOwnerId && f.decision === 'approve' && f.conceptId === current.id);
  const canDocument = !!p.resourceId || approved;
  const stageAt = stages.findIndex((st) => st.id === p.stage);
  const next = goalOpen ? `${owner?.name} writes the goal in their own words.`
    : !current ? 'The maker adds a first concept.'
    : !approved ? (awaitingOwner ? `${owner?.name} responds to v0.${versionNo}.` : `Request a revision, or ${owner?.name} approves v0.${versionNo} for review.`)
    : p.resourceId ? 'The project is documented. Continue in the Toolkit record.'
    : p.review === 'professional-review' ? 'The reviewer responds. The project can already be documented to the Toolkit as a private draft.'
    : p.review === 'reviewed' ? 'Document the project to the Toolkit.'
    : 'Request a professional review, or document the project to the Toolkit as a private draft.';
  // The holder renders belong to a drawing-tools need. A project started from an idea (for example the page turner,
  // also a drawing activity) shows the sketching scenes.
  const thumbScene = (c: ConceptVersion, index: number): Scene =>
    p.needId && activity === 'drawing' ? holderScene[c.sketch] : index % 2 === 0 ? 'sketch' : 'sketchAlt';

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    s.addFeedback(p.id, { authorId: 'm-maya', body: text.trim() + (img ? ' [image attached]' : ''), conceptId: current?.id ?? 'goal' });
    setText(''); setImg(false);
    s.toast(current && p.goalOwnerId === 'm-maya'
      ? `Feedback recorded as revision note ${notes.length + 1} for v0.${versionNo}`
      : 'Feedback added to the discussion');
  };
  const saveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalText.trim()) { setGoalError(true); document.getElementById('goal-text')?.focus(); return; }
    s.setGoal(p.id, goalText);
    setGoalText(''); setGoalError(false);
    s.toast('Goal saved. The maker can now add a first concept.');
    requestAnimationFrame(() => document.getElementById('add-concept')?.focus());
  };
  const approve = () => {
    if (!current || approved) return;
    s.addFeedback(p.id, { authorId: p.goalOwnerId, body: `${current.label} works for me. Happy to move to review.`, decision: 'approve', conceptId: current.id });
    s.setStage(p.id, 'review');
    s.toast(`${owner?.name} approved v0.${versionNo} for review`);
    requestAnimationFrame(() => document.getElementById('add-concept')?.focus());
  };
  const requestReview = () => {
    if (!current) { s.toast('There is nothing to review yet. The maker adds a concept first.'); return; }
    s.requestReview(p.id); s.toast('Review requested (simulated)');
  };
  const inReview = p.review === 'professional-review';
  // When the review is done its button goes away. Focus moves to the next step, the Toolkit button.
  const simulateReview = () => {
    s.simulateReview(p.id); s.toast('Demo reviewer responded (simulated)');
    requestAnimationFrame(() => document.getElementById('to-toolkit')?.focus());
  };
  const toToolkit = () => {
    if (!canDocument) { s.toast(`Not yet. ${owner?.name} approves a concept for review first.`); return; }
    const rid = s.documentToToolkit(p.id);
    s.toast('Documented to the Toolkit as a working draft. The public record is unchanged.');
    nav(`/toolkit/${rid}/manage`);
  };

  return (
    <div className="container">
      <header className="page-head">
        <p className="breadcrumb"><Link to="/co-create">Co-create</Link> / Project workspace</p>
        <h1>{p.title}</h1>
        <p className="lede">A shared workspace for goals, concepts and feedback.</p>
      </header>
      <div className="with-rail">
        <div className="stack">
          <div className="card flat" style={{ background: 'var(--grad-shore)' }}>
            {/* The stage is a result of what happened in the project, so the buttons explain a stage instead of setting it. */}
            <div className="seg cc-stages" role="group" aria-label="Project stage">
              {stages.map((st, i) => (
                <button key={st.id} aria-current={p.stage === st.id ? 'step' : undefined} aria-expanded={stageNote === st.id} onClick={() => setStageNote(stageNote === st.id ? null : st.id)}>
                  {i < stageAt && <Icon name="check" size={14} />}{st.label}<span className="visually-hidden">{i < stageAt ? ', done' : i === stageAt ? ', current stage' : ', not started'}</span>
                </button>
              ))}
            </div>
            <p className="small cc-next" role="status">
              {stageNote && <><b>{stages.find((st) => st.id === stageNote)!.label}</b> starts when {stages.find((st) => st.id === stageNote)!.starts}.<br /></>}
              <b>Next:</b> {next}
            </p>
            {goalOpen ? (
              <form onSubmit={saveGoal} className="stack-sm cc-goal-form" style={{ marginTop: 'var(--s4)' }}>
                <span className="kicker">Goal · to be written by {owner?.name}</span>
                {idea && <p className="small muted" style={{ margin: 0 }}>This project started from {memberById(idea.authorId)?.name.replace(' (Maker)', '')}'s idea: “{idea.summary}”</p>}
                <label className="bold small" htmlFor="goal-text">What do you want to be able to do?</label>
                <textarea id="goal-text" className="input" style={{ minHeight: 84 }} placeholder="In your own words: what you want to do, and what gets in the way." aria-invalid={goalError} aria-describedby={goalError ? 'goal-text-error' : 'goal-text-hint'} value={goalText} onChange={(e) => { setGoalText(e.target.value); if (goalError) setGoalError(false); }} />
                {goalError && <span id="goal-text-error" className="cc-error" role="alert"><Icon name="alert" size={14} /> Write the goal first. One sentence is enough.</span>}
                <div className="row"><VoiceButton onText={(t) => setGoalText((v) => `${v} ${t}`.trim())} /><button className="btn btn-primary" type="submit">Confirm goal</button></div>
                <p id="goal-text-hint" className="xs muted" style={{ margin: 0 }}>Only {owner?.name} can set this goal. The maker's concept follows it, not the other way round.</p>
              </form>
            ) : (
              <>
                <span className="kicker" style={{ display: 'block', marginTop: 'var(--s5)' }}>{owner?.role === 'maker' ? 'Co-designer goal' : 'Patient-defined goal'}</span>
                <p className="goal-quote">“{p.goal}”</p>
                <p className="small muted" style={{ margin: 0 }}>Shared by {owner?.name}. Only {owner?.name} can change this goal.</p>
              </>
            )}
          </div>

          <section className="card flat">
            <div className="row between">
              <h2 style={{ fontSize: 'var(--fs-xl)', margin: 0 }}>{current ? current.label.replace(' · ', ' — ') : 'No concept yet'}</h2>
              {current && <span className="tag blue">Version 0.{versionNo}</span>}
            </div>
            {current ? (
              <>
                <p className="muted" style={{ marginTop: 'var(--s2)' }}>{current.summary}</p>
                <Placeholder label={sceneAlt.sketchAlt!} src={sceneUrl('sketchAlt')} ratio="16 / 7" />
                <p className="small" style={{ marginTop: 'var(--s3)' }}><b>What changed:</b> {current.changes}</p>
                <div className="stack-sm">
                  {approved
                    ? <Notice kind="ok" title={`${owner?.name} approved v0.${versionNo} for review`}>It can go to professional review and be documented to the Toolkit. A new revision would need {owner?.name}'s approval again.</Notice>
                    : awaitingOwner
                      ? <Notice kind="info" title={`v0.${versionNo} is waiting for ${owner?.name}'s feedback`}>Nothing moves forward until {owner?.name} has responded to this version.</Notice>
                      : <Notice kind="ok" title={`${owner?.name}'s feedback is recorded: ${plural(notes.length, 'revision note')} on v0.${versionNo}`}>Next step: request a revision that responds to the notes, or approve this version for review.</Notice>}
                  <Notice kind="proto">Concept only. Not clinically validated.</Notice>
                </div>
              </>
            ) : <p className="muted">{goalOpen ? `The maker adds a first concept once ${owner?.name} has written the goal.` : 'The maker will add a first concept after talking through the goal.'}</p>}
            <div className="card-foot">
              <span className="small bold" role="status">{current ? (approved ? `Approved by ${owner?.name}` : awaitingOwner ? `Awaiting ${owner?.name}'s feedback` : `Feedback received · ${plural(notes.length, 'revision note')}`) : goalOpen ? 'Waiting for the goal' : 'Waiting for the first concept'}</span>
              <div className="row">
                <button id="add-concept" className="btn btn-secondary btn-sm tk-guard" aria-disabled={goalOpen} onClick={() => {
                  if (goalOpen) { s.toast(`Not yet. ${owner?.name} writes the goal first.`); document.getElementById('goal-text')?.focus(); return; }
                  s.simulateRevision(p.id); s.toast(current ? `Maker added v0.${versionNo + 1} (simulated). It needs ${owner?.name}'s feedback.` : 'Maker added a first concept (simulated)');
                }}>{current ? 'Request revision' : 'Add first concept (demo)'}</button>
                {current && (approved
                  ? <span className="tag green"><Icon name="check" size={14} /> Approved for review</span>
                  : <button className="btn btn-primary btn-sm" onClick={approve}>Approve for review</button>)}
              </div>
            </div>
          </section>

          <section className="card flat">
            <div className="row between"><h2 style={{ fontSize: 'var(--fs-xl)', margin: 0 }}>Discussion & feedback</h2><span className="tag">{plural(p.feedback.length, 'update')}</span></div>
            {p.feedback.map((f) => {
              const m = memberById(f.authorId);
              const about = f.authorId === p.goalOwnerId ? conceptIndexOf(f) : -1;
              return (
                <div key={f.id} className="comment">
                  <div className="byline cc-byline"><Avatar id={f.authorId} /><span><b style={{ color: 'var(--ink)' }}>{m?.name.replace(' (Maker)', '')}</b> · {m?.role === 'maker' ? 'Maker' : m?.role === 'organisation' ? 'Adviser' : 'Patient'}</span>{about >= 0 && <span className="tag">On v0.{about + 1}</span>}{f.decision && <span className="tag green">{decisionLabel[f.decision]}</span>}</div>
                  <p style={{ margin: '6px 0 0 48px' }}>{f.body}</p>
                  <p className="xs muted" style={{ margin: '2px 0 0 48px' }}>{relDate(f.createdAt)}</p>
                </div>
              );
            })}
            <form onSubmit={send} className="stack-sm" style={{ marginTop: 'var(--s4)' }}>
              <label className="bold small" htmlFor="fb">Your feedback</label>
              <textarea id="fb" className="input" style={{ minHeight: 100 }} placeholder="Describe what works, what feels difficult, or what you would change." value={text} onChange={(e) => setText(e.target.value)} />
              <div className="row between">
                <div className="row"><VoiceButton onText={(t) => setText((v) => `${v} ${t}`.trim())} /><button type="button" className="btn btn-secondary btn-sm" aria-pressed={img} onClick={() => setImg((v) => !v)}><Icon name="upload" size={16} /> {img ? 'Image attached' : 'Attach image'}</button></div>
                <button className="btn btn-primary" type="submit">Send</button>
              </div>
            </form>
          </section>
        </div>

        <aside className="stack sticky">
          <div className="panel">
            <h4>Project members</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="stack-sm">
              {p.members.map((m) => (
                <li key={m.memberId} className="byline"><Avatar id={m.memberId} /><span><b style={{ color: 'var(--ink)' }}>{memberById(m.memberId)?.name.replace(' (Maker)', '')}</b><br /><span className="xs">{m.responsibility}</span></span></li>
              ))}
            </ul>
          </div>
          <div className="panel blue">
            <div className="row between"><h4 style={{ margin: 0 }}>Professional review</h4><ReviewStatus state={p.review} /></div>
            <Placeholder className="cc-review-img" label={sceneAlt.videoCall!} src={sceneUrl('videoCall')} ratio="16 / 10" />
            <p className="small" style={{ marginTop: 'var(--s3)' }}>{p.reviewNote}</p>
            <p className="xs muted">Individual assessment and appropriate professional review are required before any use.</p>
            <div className="stack-sm">
              {/* One button element for both steps, so keyboard focus stays on it when the request becomes the simulated response. */}
              {p.review !== 'reviewed' && (
                <button className={`btn btn-block ${inReview ? 'btn-secondary' : 'btn-blue tk-guard'}`} aria-disabled={inReview ? undefined : !current} onClick={inReview ? simulateReview : requestReview}>
                  {inReview ? 'Simulate reviewer response' : 'Request professional review'}
                </button>
              )}
              <Link className="btn btn-quiet btn-block" to="/resources?type=professional">Find professional support →</Link>
            </div>
          </div>
          <div className="panel">
            <div className="row between" style={{ marginBottom: 'var(--s3)' }}>
              <h4 style={{ margin: 0 }}>Version activity</h4>
              {current && <span className="tag green" aria-live="polite">{plural(notes.length, 'revision note')}</span>}
            </div>
            <ol className="timeline">
              {[...p.concepts].reverse().map((c, i) => {
                const index = versionNo - 1 - i;
                const scene = thumbScene(c, index);
                return (
                  <li key={c.id} className={`cc-version${i === 0 ? ' current' : ''}`}>
                    <Placeholder label={sceneAlt[scene] ?? c.label} src={sceneUrl(scene)} ratio="4 / 3" />
                    <div><b className="small">v0.{index + 1} · {i === 0 ? 'Current concept' : c.label}</b><p className="xs muted" style={{ margin: 0 }}>{c.changes}</p></div>
                  </li>
                );
              })}
              <li><b className="small">Next · Revise together</b><p className="xs muted" style={{ margin: 0 }}>{notes.length > 0
                ? `${plural(notes.length, 'revision note')} recorded for v0.${versionNo + 1}. Review the next version with the participant.`
                : 'Record changes and review the next version with the participant.'}</p></li>
            </ol>
          </div>
          <div className="panel" style={{ background: 'var(--green-50)' }}>
            <h4>Share as a Toolkit</h4>
            <p className="small">Document this project as a Toolkit record. It starts as a private working draft.</p>
            {record?.public && <p className="xs"><Link to={`/toolkit/${record.id}`}>View current public record ({record.public.version})</Link></p>}
            {record && !record.public && <p className="xs muted">Documented as a working draft. Not published yet, so only the authors can see it.</p>}
            <button id="to-toolkit" className="btn btn-primary btn-block tk-guard" aria-disabled={!canDocument} aria-describedby={canDocument ? undefined : 'toolkit-why'} onClick={toToolkit}><Icon name="tool" size={16} /> {p.resourceId ? (record?.draft ? 'Open Toolkit draft' : 'Update Toolkit draft') : 'Document to Toolkit'}</button>
            {!canDocument && <p id="toolkit-why" className="xs muted" style={{ margin: 'var(--s2) 0 0' }}>Available once {owner?.name} has approved a concept for review.</p>}
          </div>
          <ProtoTag>Prototype workspace</ProtoTag>
        </aside>
      </div>
    </div>
  );
}
