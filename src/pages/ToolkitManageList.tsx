import { Link } from 'react-router-dom';
import { resourceScene, sceneAlt, toolkitReview } from '../components/toolkit';
import { Icon, Notice, Placeholder, ProtoTag } from '../components/ui';
import { resourceKicker, toolkitNo } from '../data/labels';
import { CURRENT_USER_ID } from '../data/seed';
import type { Resource } from '../data/types';
import { memberById, useDemo } from '../store/demo';
import { sceneUrl } from '../data/illustrations';
import { ToolkitModeSwitch } from './ToolkitLibrary';

// Contribute & manage (06B), top level: every record in progress, so a contributor picks what to work on
// before opening one record's editor. Records the current user co-authors come first.
const draftWord = { editing: 'Editing', submitted: 'Submitted for review', approved: 'Approved, ready to publish' } as const;

function Row({ r }: { r: Resource }) {
  const waiting = r.feedback.filter((f) => f.status === 'new').length;
  const authors = r.authors.map((a) => memberById(a)?.name).filter(Boolean).join(', ');
  return (
    <article className="card flat tk-manage-row">
      <div className="thumb"><Placeholder label={sceneAlt[resourceScene(r)] ?? r.title} src={sceneUrl(resourceScene(r))} ratio="1 / 1" /></div>
      <div style={{ minWidth: 0 }}>
        <span className="kicker">{resourceKicker[r.type]}</span>
        <h3 style={{ margin: '4px 0' }}>{r.title}</h3>
        <p className="xs muted" style={{ margin: 0 }}>
          {toolkitNo(r.id)} · {r.public ? `Public ${r.public.version} · ${toolkitReview[r.public.review]}` : 'Not public yet'} · {authors}
        </p>
        <p className="small" style={{ margin: '6px 0 0' }}>
          {r.draft
            ? <><span className={`status ${r.draft.review}`}>Draft {r.draft.version} · {draftWord[r.draftState ?? 'editing']}</span></>
            : <span className="muted">No working draft</span>}
          {waiting > 0 && <> · <b>{waiting} new {waiting === 1 ? 'entry' : 'entries'}</b> from users</>}
        </p>
      </div>
      <div className="row" style={{ gap: 'var(--s2)' }}>
        <Link className={`btn ${r.draft ? 'btn-primary' : 'btn-secondary'} btn-sm`} to={`/toolkit/${r.id}/manage`}>{r.draft ? 'Continue editing' : 'Manage'}<span className="visually-hidden"> {r.title}</span></Link>
      </div>
    </article>
  );
}

export default function ToolkitManageList() {
  const resources = useDemo((s) => s.resources);
  const mine = resources.filter((r) => r.authors.includes(CURRENT_USER_ID));
  const others = resources.filter((r) => !r.authors.includes(CURRENT_USER_ID));
  const order = (a: Resource, b: Resource) => Number(!!b.draft) - Number(!!a.draft);
  return (
    <div className="container">
      <header className="page-head tk-manage-head">
        <h1>Contribute & manage</h1>
        <div className="tk-manage-head-row">
          <ToolkitModeSwitch mode="manage" />
          <p className="small muted">Document, maintain and share the resources people use to adapt and make locally.</p>
        </div>
      </header>

      {/* Three different things people come here to do, each with who will see it. Shown before the maintenance lists. */}
      <section aria-labelledby="routes-h" className="stack" style={{ marginBottom: 'var(--s7)' }}>
        <h2 id="routes-h">What would you like to do?</h2>
        <div className="grid-3">
          <div className="card flat stack-sm">
            <span className="kicker">Tried a design?</span>
            <h3 style={{ margin: 0 }}>Say what worked</h3>
            <p className="small muted" style={{ margin: 0 }}>Public feedback on an existing record. <b>Who sees it:</b> anyone who opens the record.</p>
            <Link className="btn btn-secondary btn-sm" to="/toolkit/r-1?tab=history">Give feedback on Toolkit 001</Link>
          </div>
          <div className="card flat stack-sm">
            <span className="kicker">Need it changed for you?</span>
            <h3 style={{ margin: 0 }}>Ask privately</h3>
            <p className="small muted" style={{ margin: 0 }}>A private request to a record’s design team. <b>Who sees it:</b> only its authors. Nothing is published.</p>
            <Link className="btn btn-secondary btn-sm" to="/toolkit/r-1?tab=adapt">Ask the 001 design team</Link>
          </div>
          <div className="card flat stack-sm">
            <span className="kicker">Something new?</span>
            <h3 style={{ margin: 0 }}>New designs start in Co-create</h3>
            <p className="small muted" style={{ margin: 0 }}>A project starts from someone’s shared goal. The goal owner approves a concept before anyone documents it here with “Document to Toolkit”.</p>
            <Link className="btn btn-secondary btn-sm" to="/co-create">Go to Co-create <Icon name="arrow" size={16} /></Link>
          </div>
        </div>
        <p className="xs muted" style={{ margin: 0 }}>Improving a design you co-author? Edit its working draft below. The public version stays as it is until the draft is reviewed and every author agrees to publish.</p>
      </section>

      <section aria-labelledby="mine-h" className="stack">
        <div className="section-head"><h2 id="mine-h">Your records</h2><ProtoTag /></div>
        <div className="tk-manage-list">{[...mine].sort(order).map((r) => <Row key={r.id} r={r} />)}</div>
        {mine.length === 0 && <div className="empty">You do not co-author a record yet.</div>}
      </section>

      <section aria-labelledby="others-h" className="stack" style={{ marginTop: 'var(--s7)' }}>
        <div className="section-head"><h2 id="others-h">Other records you can help maintain</h2></div>
        <div className="tk-manage-list">{[...others].sort(order).map((r) => <Row key={r.id} r={r} />)}</div>
      </section>

      <div style={{ marginTop: 'var(--s4)' }}><Notice kind="proto">A working draft never replaces the public record until it is reviewed and the authors confirm publication.</Notice></div>
    </div>
  );
}
