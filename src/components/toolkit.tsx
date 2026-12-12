import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { sceneUrl, type Scene } from '../data/illustrations';
import { toolkitNo } from '../data/labels';
import type { MakingStep, Material, Resource, ResourceContent, ResourceFeedback, ReviewState } from '../data/types';
import { memberById, useDemo } from '../store/demo';
import { resources as seedResources } from '../data/seed';
import { Dialog, gbp, Icon, Notice, Placeholder, VoiceButton } from './ui';

// Picture for a toolkit record. Seeded records are mapped one by one so each picture matches
// its content; a record documented during the demo gets the shared sketching scene. Matching
// on words in the title is avoided on purpose ("Open adaptation template" contains "pen").
const seededScene: Partial<Record<string, Scene>> = { 'r-1': 'grip', 'r-2': 'kit', 'r-3': 'kitAlt', 'r-4': 'sketchAlt', 'r-5': 'sketch' };
export const resourceScene = (r: Resource): Scene => seededScene[r.id] ?? 'sketch';
// Alt text says what each picture shows.
export const sceneAlt: Partial<Record<Scene, string>> = {
  grip: 'A pencil with a soft padded grip resting on a sketchbook.',
  gripAlt: 'A pen held in a padded grip aid on a desk, next to a sketchbook.',
  kit: 'Two people passing a box of everyday supplies between them. One has a bandaged hand.',
  kitAlt: 'Two people holding a tray of supplies with separate compartments. One has bandaged hands.',
  sketch: 'Several hands, one bandaged, drawing a tool concept together on a sheet of paper.',
  sketchAlt: 'Hands around a sheet of paper, one bandaged, sketching and pointing at a device concept.',
  videoCall: 'Three people at a table with design sketches, on a video call with a healthcare professional.',
  ramp: 'A wheelchair user going up a ramp to the open door of a community workshop.',
  rampAlt: 'A wheelchair user on a ramp beside a building with large workshop windows.',
  sofaChat: 'Three people talking on a sofa. One has a bandaged arm and holds a mug.',
  sofaChatAlt: 'Three people laughing together on a sofa. One has a bandaged arm and holds a mug.',
};

// Toolkit-specific wording for review states. Always shown as text, never colour alone.
export const toolkitReview: Record<ReviewState, string> = {
  concept: 'Concept',
  'review-pending': 'Review required',
  'professional-review': 'In professional review',
  reviewed: 'Reviewed',
};
export const reviewGroup = (r: ReviewState) => r === 'concept' ? 'Concept' : r === 'review-pending' ? 'Community feedback' : 'Professional review';

export const includesFor = (r: Resource) => r.type === 'solution' ? 'design source · materials record · making guide'
  : r.type === 'guide' ? 'accessible text · illustrated PDF'
  : r.type === 'template' ? 'goals worksheet · fit checklist · feedback record'
  : 'design source · sizing notes';

// The demo is always signed in as Maya; requests and feedback she sends carry this name.
export const CURRENT_USER_NAME = 'Maya';
// What the sender sees after sending an adaptation request or feedback.
export const sentStatusLabel: Record<ResourceFeedback['status'], string> = {
  new: 'Sent. Waiting for a maker to reply',
  recorded: 'Seen and recorded by the authors',
  'revision-requested': 'Being used in the next revision',
};

// How a piece of public feedback is labelled on the record's page.
export const feedbackStatusLabel: Record<ResourceFeedback['status'], string> = {
  new: 'New',
  recorded: 'Recorded by the authors',
  'revision-requested': 'Being used in the next revision',
};

// The making skill a record needs, read from its design files, so "Find a local maker" can carry it to the Resource Hub.
export const makingSkill = (c: ResourceContent) =>
  c.files.some((f) => f.kind === 'STL') ? '3D printing' : c.files.some((f) => /\.svg$/i.test(f.name)) ? 'laser cutting' : undefined;
/** Link to the directory that keeps the design attached: public record id and version travel with the skill.
    Only public ids and versions go in the address, never anything the person typed. */
export const localMakerLink = (c: ResourceContent, from?: Pick<Resource, 'id'>) => {
  const p = new URLSearchParams({ type: 'maker' });
  const skill = makingSkill(c);
  if (skill) p.set('q', skill);
  if (from) { p.set('for', from.id); p.set('v', c.version); }
  return `/resources?${p.toString()}`;
};

/** The solution a guide or worksheet belongs to. Falls back to the seed so a browser holding older demo data still links 005 to 001. */
export const guideParentId = (r: Resource) => r.guideFor ?? seedResources.find((x) => x.id === r.id)?.guideFor;
export const guidesOf = (all: Resource[], id: string) => all.filter((r) => r.public && guideParentId(r) === id);

/** Cost of one material line: unit rate times the leading number of the quantity ("15 g" → 15, "0.5 m" → 0.5, "1/2 sheet" → 0.5).
    A quantity with no number ("some", "to check") gives null, so the total can say that part is unknown instead of guessing 1. */
export const lineCost = (m: Material): number | null => {
  const q = m.qty.trim();
  const frac = q.match(/^(\d+)\s*\/\s*(\d+)/);
  const n = frac ? Number(frac[1]) / Number(frac[2]) : parseFloat(q);
  return Number.isFinite(n) && n >= 0 ? m.unitCost * n : null;
};
export const materialsEstimate = (materials: Material[]) => {
  const known = materials.map(lineCost);
  return { total: known.reduce<number>((sum, x) => sum + (x ?? 0), 0), unknown: materials.filter((_, i) => known[i] === null) };
};

/** Skin-contact or other risks that still wait for a professional. Shown next to the first decision, not only under Making. */
export const pendingReview = (c: ResourceContent) => c.risks.filter((r) => r.status === 'needs-professional');

/** Who a private change request reaches. Read from the record's authors, so the dialog never promises a wider audience. */
export const designTeam = (r: Resource) => r.authors.map((a) => memberById(a)?.name.replace(' (Maker)', '')).filter(Boolean).join(' and ');

/** The shared Dialog, rendered into <body> so the sticky site header cannot cover its top edge.
    Dialog runs its focus step again whenever `onClose` is a new function, which is on every re-render of the page
    behind it (a toast clearing is enough). Focus then jumps to the Close button in the middle of typing, or after
    "Next step". Handing Dialog one stable function keeps focus where the user put it. */
export function BodyDialog(props: Parameters<typeof Dialog>[0]) {
  const latest = useRef(props.onClose);
  useEffect(() => { latest.current = props.onClose; });
  const close = useCallback(() => latest.current(), []);
  return createPortal(<Dialog {...props} onClose={close} />, document.body);
}

// Same estimate as on Toolkit Detail and Manage: unit cost times the leading number of the quantity.
export const materialsTotal = (materials: Material[]) => materials.reduce((sum, m) => sum + m.unitCost * (parseFloat(m.qty) || 1), 0);

/** What differs between the public record and a working draft, as short lines for the authors.
    Used in section 06 of Contribute & manage, in the publish dialog and in the draft preview. */
export function draftChanges(pub: ResourceContent | null, draft: ResourceContent): string[] {
  if (!pub) return ['This will be the first public version of the record.'];
  const out: string[] = [];
  const clean = (list: string[]) => list.map((x) => x.trim()).filter(Boolean);
  const text = (label: string, a: string, b: string) => { if (a.trim() !== b.trim()) out.push(`${label} reworded`); };
  const notes = (label: string, a: string[], b: string[]) => {
    const [A, B] = [clean(a), clean(b)];
    const added = B.filter((x) => !A.includes(x)).length;
    const removed = A.filter((x) => !B.includes(x)).length;
    if (added || removed) out.push(`${label}: ${[added ? `${added} added` : '', removed ? `${removed} removed` : ''].filter(Boolean).join(', ')}`);
  };
  // Lists whose items keep their id when a draft is copied from the public record.
  const items = <T extends { id: string }>(label: string, a: T[], b: T[], name: (x: T) => string, extra: string[] = []) => {
    const added = b.filter((x) => !a.some((y) => y.id === x.id));
    const removed = a.filter((x) => !b.some((y) => y.id === x.id));
    const edited = b.filter((x) => { const y = a.find((z) => z.id === x.id); return y && JSON.stringify(y) !== JSON.stringify(x); });
    const parts = [
      added.length ? `${added.length} added (${added.map(name).join(', ')})` : '',
      removed.length ? `${removed.length} removed (${removed.map(name).join(', ')})` : '',
      edited.length ? `${edited.length} edited` : '',
      ...extra,
    ].filter(Boolean);
    if (parts.length) out.push(`${label}: ${parts.join(', ')}`);
  };
  text('Summary', pub.summary, draft.summary);
  text('Goal', pub.goal, draft.goal);
  notes('“May suit” notes', pub.suitableFor, draft.suitableFor);
  notes('“Not suitable for” notes', pub.notSuitableFor, draft.notSuitableFor);
  text('Personalisation note', pub.preferences, draft.preferences);
  text('Consent scope', pub.consentScope, draft.consentScope);
  items('Design files', pub.files, draft.files, (f) => f.name);
  const [was, now] = [materialsTotal(pub.materials), materialsTotal(draft.materials)];
  items('Materials', pub.materials, draft.materials, (m) => m.name, Math.abs(was - now) > 0.004 ? [`estimated total ${gbp(was)} → ${gbp(now)}`] : []);
  const kept = (list: MakingStep[], other: MakingStep[]) => list.filter((x) => other.some((y) => y.id === x.id)).map((x) => x.id).join();
  items('Making steps', pub.steps, draft.steps, (st) => st.title.trim() || 'untitled', kept(pub.steps, draft.steps) !== kept(draft.steps, pub.steps) ? ['order changed'] : []);
  items('Risks', pub.risks, draft.risks, (r) => r.text);
  return out;
}

/** Side drawer listing the toolkit records the user saved. The list lives in the store, so it survives a refresh.
    Rendered into <body> so it sits above the sticky site header (page content has its own stacking layer). */
export function SavedResourcesDrawer({ open, onClose, onShowOnlySaved }: { open: boolean; onClose: () => void; onShowOnlySaved?: () => void }) {
  const resources = useDemo((s) => s.resources);
  const savedIds = useDemo((s) => s.savedResourceIds);
  const toggle = useDemo((s) => s.toggleSaveResource);
  const ref = useRef<HTMLElement>(null);
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; });
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>('button')?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close.current(); };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); previous?.focus(); };
  }, [open]);
  if (!open) return null;
  const saved = savedIds.map((id) => resources.find((r) => r.id === id && r.public)).filter((r): r is Resource => !!r);
  return createPortal(
    <>
      <div className="dialog-backdrop" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Saved resources" ref={ref}>
        <div className="row between" style={{ marginBottom: 'var(--s5)' }}>
          <h3 style={{ margin: 0 }}>Saved resources ({saved.length})</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><Icon name="close" /></button>
        </div>
        {saved.length === 0 ? <p className="muted">Nothing saved yet. Choose Save on a resource to keep it here.</p> : (
          <ul className="tk-saved">
            {saved.map((r) => (
              <li key={r.id}>
                <div className="thumb"><Placeholder label={sceneAlt[resourceScene(r)] ?? r.title} src={sceneUrl(resourceScene(r))} /></div>
                <div style={{ minWidth: 0 }}>
                  <Link className="bold" to={`/toolkit/${r.id}`} onClick={onClose}>{r.title}</Link>
                  <p className="xs muted" style={{ margin: '2px 0 4px' }}>{toolkitNo(r.id)} · {r.public!.version} · {toolkitReview[r.public!.review]}</p>
                  <button className="btn btn-quiet btn-sm" onClick={() => { toggle(r.id); ref.current?.querySelector<HTMLElement>('button')?.focus(); }}>Remove<span className="visually-hidden"> {r.title} from saved</span></button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="stack-sm">
          {saved.length > 0 && onShowOnlySaved && <button className="btn btn-secondary btn-block" onClick={() => { onShowOnlySaved(); onClose(); }}>Show only saved in the library</button>}
          <Notice kind="proto">Saved in this browser only. Reset demo clears the list.</Notice>
        </div>
      </aside>
    </>,
    document.body,
  );
}

/** Feedback is public on the record. A change request is private to the design team. The dialog says which before anything is sent,
    shows the status of an earlier request first, and creates nothing when it is closed. */
export function ResourceFeedbackDialog({ res, kind, open, onClose, onSent }: { res: Resource; kind: 'feedback' | 'adaptation-request'; open: boolean; onClose: () => void; onSent?: () => void }) {
  const { submitResourceFeedback, toast } = useDemo();
  const [text, setText] = useState('');
  const adapt = kind === 'adaptation-request';
  const earlier = res.feedback.find((f) => f.kind === 'adaptation-request' && f.authorName === CURRENT_USER_NAME);
  const team = designTeam(res);
  const close = () => { setText(''); onClose(); };
  return (
    <BodyDialog open={open} onClose={close} title={adapt ? 'Ask the design team for a change' : 'Give public feedback on this resource'}>
      <form className="stack" onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim()) return;
        submitResourceFeedback(res.id, CURRENT_USER_NAME, text.trim(), kind);
        toast(adapt ? `Request saved for ${team} (demo). Its status is under Adapt.` : 'Thanks. Your feedback is listed on this record for the next version.');
        setText(''); onClose(); onSent?.();
      }}>
        {adapt && earlier && (
          <Notice kind="info" title={`You already asked: ${sentStatusLabel[earlier.status]}`}>
            <p style={{ margin: '4px 0 0' }}>“{earlier.body}”</p>
          </Notice>
        )}
        <dl className="kv tk-audience">
          <dt>For</dt><dd>{res.title} · {toolkitNo(res.id)} · {res.public?.version ?? 'no public version'}</dd>
          <dt>Who sees it</dt><dd>{adapt ? `Only the design team: ${team}. Not posted in the community.` : 'Anyone who opens this record. The authors use it for the next version.'}</dd>
        </dl>
        <label htmlFor="rfb" className="bold small">{adapt ? 'What would you like changed?' : 'Your feedback'}</label>
        <p id="rfb-hint" className="xs muted" style={{ margin: '-8px 0 0' }}>{adapt
          ? 'For example: how you draw, what feels difficult and what you want to keep doing. Share only what you are comfortable with.'
          : 'What worked, what did not, and what would you change? Leave out anything private.'}</p>
        <textarea id="rfb" aria-describedby="rfb-hint" className="input" value={text} onChange={(e) => setText(e.target.value)} />
        <div className="row between">
          <VoiceButton onText={(t) => setText((v) => `${v} ${t}`.trim())} />
          <span className="row">
            <button className="btn btn-quiet" type="button" onClick={close}>Cancel</button>
            <button className="btn btn-primary" type="submit">{adapt ? (earlier ? 'Send another request' : 'Send request') : 'Post feedback'}</button>
          </span>
        </div>
        <Notice kind="proto">Demo storage. Nothing leaves this browser and nobody is contacted. Cancel creates nothing.</Notice>
      </form>
    </BodyDialog>
  );
}

/** "What would you like to do?" — the three routes after the fit check, each with the outcome in one line.
    Used on the record page and in the library's quick preview, so both promise the same thing. */
export function DecisionActions({ res, c, onAsk, onMaking, draft, headingLevel = 2 }: { res: Resource; c: ResourceContent; onAsk: () => void; onMaking?: () => void; draft?: boolean; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as 'h2' | 'h3';
  const skill = makingSkill(c);
  const sent = res.feedback.find((f) => f.kind === 'adaptation-request' && f.authorName === CURRENT_USER_NAME);
  if (draft) return <Notice kind="info" title="Actions are off in a draft preview">Requests and directory searches always refer to the public record {res.public?.version ?? ''}, so they cannot point at an unpublished version.</Notice>;
  return (
    <section className="tk-decide" aria-labelledby={`decide-${res.id}-${headingLevel}`}>
      <H id={`decide-${res.id}-${headingLevel}`} className="tk-decide-h">What would you like to do?</H>
      <ul className="tk-decide-list">
        <li>
          <button className="tk-decide-btn" onClick={onAsk}>
            <span className="tk-decide-title"><Icon name="lock" size={18} /> Ask the design team for a change</span>
            <span className="tk-decide-out">{sent ? `${sentStatusLabel[sent.status]}. See it or add to it.` : `A private request to ${designTeam(res)}. Nothing is posted.`}</span>
          </button>
        </li>
        <li>
          <Link className="tk-decide-btn" to={localMakerLink(c, res)}>
            <span className="tk-decide-title"><Icon name="map" size={18} /> Find someone nearby</span>
            <span className="tk-decide-out">Makers{skill ? ` with ${skill}` : ''} who could help, with this design attached. Browsing contacts no one.</span>
          </Link>
        </li>
        <li>
          {onMaking
            ? <button className="tk-decide-btn" onClick={onMaking}><span className="tk-decide-title"><Icon name="tool" size={18} /> See how it’s made</span><span className="tk-decide-out">Files, steps and a materials estimate, for you or a maker.</span></button>
            : <Link className="tk-decide-btn" to={`/toolkit/${res.id}?tab=making`}><span className="tk-decide-title"><Icon name="tool" size={18} /> See how it’s made</span><span className="tk-decide-out">Files, steps and a materials estimate, for you or a maker.</span></Link>}
        </li>
      </ul>
    </section>
  );
}

/** A pending material or skin-contact review, beside the decision. A reviewed worksheet or guide never lends its status to the design. */
export function PendingReviewNote({ c }: { c: ResourceContent }) {
  const pending = pendingReview(c);
  if (!pending.length) return null;
  return (
    <Notice kind="safety" title="Still uncertain: material review pending">
      {pending.map((r) => <span key={r.id}>{r.text}. </span>)}Not reviewed by a professional yet. Check with your own care team before anything touches your skin.
    </Notice>
  );
}
