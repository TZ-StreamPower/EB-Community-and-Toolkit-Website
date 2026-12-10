import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Avatar, Icon, Notice, Placeholder, ProtoTag, relDate, ReviewStatus, VoiceButton } from '../components/ui';
import type { ProjectStage } from '../data/types';
import { memberById, useDemo } from '../store/demo';
import { sceneUrl } from '../data/illustrations';

const stages: { id: ProjectStage; label: string }[] = [
  { id: 'needs', label: 'Needs' }, { id: 'design', label: 'Design' }, { id: 'review', label: 'Review' }, { id: 'share', label: 'Share' },
];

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
  const lastFb = p.feedback[p.feedback.length - 1];
  const awaitingOwner = !!current && (!lastFb || lastFb.authorId !== p.goalOwnerId || lastFb.createdAt < current.createdAt);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    s.addFeedback(p.id, { authorId: 'm-maya', body: text.trim() + (img ? ' [image attached]' : '') });
    setText(''); setImg(false);
    s.toast('Feedback added to the discussion');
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
              {current && <span className="tag blue">Version 0.{p.concepts.length}</span>}
            </div>
            {current ? (
              <>
                <p className="muted" style={{ marginTop: 'var(--s2)' }}>{current.summary}</p>
                <Placeholder label="Adjustable drawing-tool holder: concept sketches reviewed together" src={sceneUrl('sketchAlt')} ratio="16 / 7" />
                <p className="small" style={{ marginTop: 'var(--s3)' }}><b>What changed:</b> {current.changes}</p>
                <Notice kind="proto">Concept only. Not clinically validated.</Notice>
              </>
            ) : <p className="muted">The maker will add a first concept after talking through the goal.</p>}
            <div className="card-foot">
              <span className="small bold">{current ? (awaitingOwner ? `Awaiting ${owner?.name}'s feedback` : 'Feedback received') : 'Waiting for the first concept'}</span>
              <div className="row">
                <button className="btn btn-secondary btn-sm" onClick={() => { s.simulateRevision(p.id); s.toast('Maker added a new concept version (simulated)'); }}>{current ? 'Request revision' : 'Add first concept (demo)'}</button>
                {current && <button className="btn btn-primary btn-sm" onClick={() => { s.addFeedback(p.id, { authorId: p.goalOwnerId, body: `${current.label} works for me. Happy to move to review.`, decision: 'approve' }); s.setStage(p.id, 'review'); s.toast(`${owner?.name} approved this concept for review`); }}>Approve for review</button>}
              </div>
            </div>
          </section>

          <section className="card flat">
            <div className="row between"><h2 style={{ fontSize: 'var(--fs-xl)', margin: 0 }}>Discussion & feedback</h2><span className="tag">{p.feedback.length} updates</span></div>
            {p.feedback.map((f) => {
              const m = memberById(f.authorId);
              return (
                <div key={f.id} className="comment">
                  <div className="byline"><Avatar id={f.authorId} /><span><b style={{ color: 'var(--ink)' }}>{m?.name.replace(' (Maker)', '')}</b> · {m?.role === 'maker' ? 'Maker' : m?.role === 'organisation' ? 'Adviser' : 'Patient'}</span>{f.decision && <span className="tag green">{f.decision}</span>}</div>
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
            <p className="small" style={{ marginTop: 'var(--s3)' }}>{p.reviewNote}</p>
            <p className="xs muted">Individual assessment and appropriate professional review are required before any use.</p>
            <div className="stack-sm">
              {p.review !== 'professional-review' && p.review !== 'reviewed' && <button className="btn btn-blue btn-block" onClick={() => { s.requestReview(p.id); s.toast('Review requested (simulated)'); }}>Review required → request review</button>}
              {p.review === 'professional-review' && <button className="btn btn-secondary btn-block" onClick={() => { s.simulateReview(p.id); s.toast('Demo reviewer responded (simulated)'); }}>Simulate reviewer response</button>}
              <Link className="btn btn-quiet btn-block" to="/resources?type=professional">Find professional support →</Link>
            </div>
          </div>
          <div className="panel">
            <h4>Version activity</h4>
            <ol className="timeline">
              {[...p.concepts].reverse().map((c, i) => (
                <li key={c.id} className={i === 0 ? 'current' : ''}><b className="small">v0.{p.concepts.length - i} · {i === 0 ? 'Current concept' : c.label}</b><p className="xs muted" style={{ margin: 0 }}>{c.changes}</p></li>
              ))}
              <li><b className="small">Next · Revise together</b><p className="xs muted" style={{ margin: 0 }}>Record changes and review the next version with the participant.</p></li>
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
