import { useState } from 'react';
import type { Scene } from '../data/illustrations';
import type { Resource, ReviewState } from '../data/types';
import { useDemo } from '../store/demo';
import { Dialog, Notice, VoiceButton } from './ui';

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

export function ResourceFeedbackDialog({ res, kind, open, onClose }: { res: Resource; kind: 'feedback' | 'adaptation-request'; open: boolean; onClose: () => void }) {
  const { submitResourceFeedback, toast } = useDemo();
  const [text, setText] = useState('');
  const adapt = kind === 'adaptation-request';
  return (
    <Dialog open={open} onClose={onClose} title={adapt ? 'Request a personalised adaptation' : 'Give feedback on this resource'}>
      <form className="stack" onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim()) return;
        submitResourceFeedback(res.id, 'Maya', text.trim(), kind);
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
    </Dialog>
  );
}
