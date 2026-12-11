import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { sceneUrl, type Scene } from '../data/illustrations';
import { toolkitNo } from '../data/labels';
import type { MakingStep, Material, Resource, ResourceContent, ResourceFeedback, ReviewState } from '../data/types';
import { useDemo } from '../store/demo';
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
export const localMakerLink = (c: ResourceContent) => {
  const skill = makingSkill(c);
  return `/resources?type=maker${skill ? `&q=${encodeURIComponent(skill)}` : ''}`;
};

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

export function ResourceFeedbackDialog({ res, kind, open, onClose }: { res: Resource; kind: 'feedback' | 'adaptation-request'; open: boolean; onClose: () => void }) {
  const { submitResourceFeedback, toast } = useDemo();
  const [text, setText] = useState('');
  const adapt = kind === 'adaptation-request';
  return (
    <BodyDialog open={open} onClose={onClose} title={adapt ? 'Request a personalised adaptation' : 'Give feedback on this resource'}>
      <form className="stack" onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim()) return;
        submitResourceFeedback(res.id, CURRENT_USER_NAME, text.trim(), kind);
        toast(adapt ? 'Request sent to the authors (simulated). You decide what to share and who to work with.' : 'Thanks. Your feedback is recorded for the next version.');
        setText(''); onClose();
      }}>
        <p className="small muted" style={{ margin: 0 }}>{adapt
          ? 'Describe how you draw, what feels difficult and what you want to keep doing. You decide what to share and who to work with.'
          : 'What worked, what did not, and what would you change? Feedback goes to the authors and can shape the next version.'}</p>
        <label className="visually-hidden" htmlFor="rfb">Your message</label>
        <textarea id="rfb" className="input" value={text} onChange={(e) => setText(e.target.value)} />
        <div className="row between">
          <VoiceButton onText={(t) => setText((v) => `${v} ${t}`.trim())} />
          <button className="btn btn-primary" type="submit">{adapt ? 'Send request' : 'Send feedback'}</button>
        </div>
        <Notice kind="proto">Simulated. No message leaves this browser.</Notice>
      </form>
    </BodyDialog>
  );
}
