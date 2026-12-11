import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Avatar, Icon, Notice, Placeholder, ProtoTag, relDate, ReviewStatus, VoiceButton } from '../components/ui';
import type { ConceptVersion, Feedback, ProjectStage } from '../data/types';
import { memberById, useDemo } from '../store/demo';
import { sceneUrl, type Scene } from '../data/illustrations';

const stages: { id: ProjectStage; label: string }[] = [
  { id: 'needs', label: 'Needs' }, { id: 'design', label: 'Design' }, { id: 'review', label: 'Review' }, { id: 'share', label: 'Share' },
];

// Version thumbnails. A drawing-tool project shows the holder renders (v0.1 side view, v0.2 in use);
// any other project shows the shared sketching scenes, so the picture never contradicts the project.
const holderScene: Record<ConceptVersion['sketch'], Scene> = { 'holder-a': 'grip', 'holder-b': 'gripAlt', 'holder-c': 'sketch' };
// Alt text says what each picture shows.
const sceneAlt: Partial<Record<Scene, string>> = {
  grip: 'A pencil with a soft padded grip resting on a sketchbook.',
  gripAlt: 'A pen held in a padded grip aid on a desk, next to a sketchbook.',
  sketch: 'Several hands, one bandaged, drawing a tool concept together on a sheet of paper.',
  sketchAlt: 'Hands around a sheet of paper, one bandaged, sketching and pointing at a device concept.',
  videoCall: 'Three people at a table with design sketches, on a video call with a healthcare professional.',
};
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export default function Workspace() {
  const { id } = useParams();
  const nav = useNavigate();
  const s = useDemo();
  const p = s.projects.find((x) => x.id === id);
  const [text, setText] = useState('');
  const [img, setImg] = useState(false);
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

  const activity = s.needs.find((n) => n.id === p.needId)?.activity ?? s.ideas.find((i) => i.id === p.ideaId)?.activity;
  const thumbScene = (c: ConceptVersion, index: number): Scene =>
    activity === 'drawing' ? holderScene[c.sketch] : index % 2 === 0 ? 'sketch' : 'sketchAlt';

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    s.addFeedback(p.id, { authorId: 'm-maya', body: text.trim() + (img ? ' [image attached]' : ''), conceptId: current?.id ?? 'goal' });
    setText(''); setImg(false);
    s.toast(current && p.goalOwnerId === 'm-maya'
      ? `Feedback recorded as revision note ${notes.length + 1} for v0.${versionNo}`
      : 'Feedback added to the discussion');
  };
  const toToolkit = () => {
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
            <div className="seg" role="group" aria-label="Project stage">
              {stages.map((st) => <button key={st.id} aria-pressed={p.stage === st.id} onClick={() => s.setStage(p.id, st.id)}>{st.label}</button>)}
            </div>
            <span className="kicker" style={{ display: 'block', marginTop: 'var(--s5)' }}>{owner?.role === 'maker' ? 'Co-designer goal' : 'Patient-defined goal'}</span>
            <p className="goal-quote">“{p.goal}”</p>
            <p className="small muted" style={{ margin: 0 }}>Shared by {owner?.name}. Only {owner?.name} can change this goal.</p>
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
                  {awaitingOwner
                    ? <Notice kind="info" title={`v0.${versionNo} is waiting for ${owner?.name}'s feedback`}>Nothing moves forward until {owner?.name} has responded to this version.</Notice>
                    : <Notice kind="ok" title={`${owner?.name}'s feedback is recorded: ${plural(notes.length, 'revision note')} on v0.${versionNo}`}>Next step: request a revision that responds to the notes, or approve this version for review.</Notice>}
                  <Notice kind="proto">Concept only. Not clinically validated.</Notice>
                </div>
              </>
            ) : <p className="muted">The maker will add a first concept after talking through the goal.</p>}
            <div className="card-foot">
              <span className="small bold" role="status">{current ? (awaitingOwner ? `Awaiting ${owner?.name}'s feedback` : `Feedback received · ${plural(notes.length, 'revision note')}`) : 'Waiting for the first concept'}</span>
              <div className="row">
                <button className="btn btn-secondary btn-sm" onClick={() => { s.simulateRevision(p.id); s.toast('Maker added a new concept version (simulated)'); }}>{current ? 'Request revision' : 'Add first concept (demo)'}</button>
                {current && <button className="btn btn-primary btn-sm" onClick={() => { s.addFeedback(p.id, { authorId: p.goalOwnerId, body: `${current.label} works for me. Happy to move to review.`, decision: 'approve', conceptId: current.id }); s.setStage(p.id, 'review'); s.toast(`${owner?.name} approved this concept for review`); }}>Approve for review</button>}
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
                  <div className="byline"><Avatar id={f.authorId} /><span><b style={{ color: 'var(--ink)' }}>{m?.name.replace(' (Maker)', '')}</b> · {m?.role === 'maker' ? 'Maker' : m?.role === 'organisation' ? 'Adviser' : 'Patient'}</span>{about >= 0 && <span className="tag">On v0.{about + 1}</span>}{f.decision && <span className="tag green">{f.decision}</span>}</div>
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
              {p.review !== 'professional-review' && p.review !== 'reviewed' && <button className="btn btn-blue btn-block" onClick={() => { s.requestReview(p.id); s.toast('Review requested (simulated)'); }}>Review required → request review</button>}
              {p.review === 'professional-review' && <button className="btn btn-secondary btn-block" onClick={() => { s.simulateReview(p.id); s.toast('Demo reviewer responded (simulated)'); }}>Simulate reviewer response</button>}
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
            {p.resourceId && <p className="xs"><Link to={`/toolkit/${p.resourceId}`}>View current public record</Link></p>}
            <button className="btn btn-primary btn-block" onClick={toToolkit}><Icon name="tool" size={16} /> {p.resourceId ? 'Update Toolkit draft' : 'Document to Toolkit'}</button>
          </div>
          <ProtoTag>Prototype workspace</ProtoTag>
        </aside>
      </div>
    </div>
  );
}
