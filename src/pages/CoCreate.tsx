import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { BodyDialog, sceneAlt } from '../components/toolkit';
import { Icon, Notice, Placeholder, ProtoTag, type Tone } from '../components/ui';
import { activityLabel, boardStatusLabel } from '../data/labels';
import type { Activity, Idea, Need } from '../data/types';
import { memberById, useDemo } from '../store/demo';
import { sceneUrl, type Scene } from '../data/illustrations';

const needChips = ['All needs', 'Art & hobbies', 'Daily living', 'Education', 'Care organisation', 'Seeking collaborators'] as const;
const statusKicker = (n: Need) => n.status === 'open' ? 'Open for ideas' : n.status === 'matching' ? 'Seeking collaborators' : n.status === 'in-project' ? 'In a project' : 'Paused · professional input';
const tones: Tone[] = ['sea', 'meadow', 'sand'];

// Card images. Seeded cards are mapped one by one so each picture matches its content.
// Cards created during the demo fall back on their activity, never on words in the typed
// title, so a new card cannot pick up an unrelated picture. No match keeps the placeholder.
const needScene: Partial<Record<string, Scene>> = { 'n-1': 'grip', 'n-2': 'kit', 'n-3': 'sketch' };
const ideaScene: Partial<Record<string, Scene>> = { 'i-1': 'sketchAlt', 'i-2': 'gripAlt', 'i-3': 'kitAlt' };
const sceneByActivity: Partial<Record<Activity, Scene>> = { drawing: 'grip', school: 'sketch', home: 'kit', daily: 'kit' };
// High-risk needs always show the professional-input picture.
const sceneOfNeed = (n: Need): Scene | undefined => n.highRisk ? 'videoCall' : needScene[n.id] ?? sceneByActivity[n.activity];
const sceneOfIdea = (i: Idea): Scene => ideaScene[i.id] ?? 'sketchAlt';

// Alt text says what the picture shows (shared list in components/toolkit.tsx). The card title sits right below it,
// so it is not repeated. Without a picture the placeholder keeps the card title as its label.
const cardMedia = (scene: Scene | undefined, title: string) => ({
  src: scene && sceneUrl(scene),
  label: (scene && sceneAlt[scene]) || title,
});

export default function CoCreate() {
  const [params, setParams] = useSearchParams();
  const board = params.get('board') === 'ideas' ? 'ideas' : 'needs';
  const { needs, ideas, toggleSupportNeed, offerHelp, startProject, startIdeaProject, giveIdeaFeedback, toast } = useDemo();
  const supported = useDemo((s) => s.supportedNeedIds);
  const nav = useNavigate();
  const [chip, setChip] = useState<(typeof needChips)[number]>('All needs');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<Need | null>(null);
  const [openIdea, setOpenIdea] = useState<Idea | null>(null);

  const list = useMemo(() => needs
    .filter((n) => chip === 'All needs' || (chip === 'Seeking collaborators' ? n.status === 'matching' || n.status === 'open' : activityLabel[n.activity] === chip))
    .filter((n) => !q || `${n.title} ${n.summary} ${n.skills.join(' ')} ${n.region}`.toLowerCase().includes(q.toLowerCase())), [needs, chip, q]);
  const ideaList = ideas.filter((i) => !q || `${i.title} ${i.summary} ${i.skills.join(' ')}`.toLowerCase().includes(q.toLowerCase()));
  const live = open ? needs.find((n) => n.id === open.id)! : null;
  const liveIdea = openIdea ? ideas.find((i) => i.id === openIdea.id)! : null;
  // Support ("I have this need too") is a toggle on the card and in the dialog. It is separate from the maker's offer,
  // so a person can support a need whatever role they have.
  const supportBtn = (n: Need) => {
    const on = supported.includes(n.id);
    return (
      <button className="act heart" aria-pressed={on} onClick={() => { toggleSupportNeed(n.id); toast(on ? 'Support removed' : 'You have this need too. It is listed in My space.'); }}>
        <Icon name="heart" size={20} filled={on} /> {n.supporters}<span className="visually-hidden"> people support this need.{on ? ' You support it.' : ' I have this need too'}</span>
      </button>
    );
  };
  const joinIdea = (i: Idea) => { const p = startIdeaProject(i.id); toast('You joined as co-designer. The goal is yours to define.'); nav(`/co-create/projects/${p.id}`); };

  return (
    <div className="container">
      <header className="page-head">
        <h1>Choose your module first</h1>
        <div className="seg" role="group" aria-label="Board" style={{ marginTop: 'var(--s4)' }}>
          <button aria-pressed={board === 'needs'} onClick={() => setParams({})}>Needs Board</button>
          <button aria-pressed={board === 'ideas'} onClick={() => setParams({ board: 'ideas' })}>Ideas Board</button>
        </div>
        <p className="lede" style={{ marginTop: 'var(--s4)' }}>
          {board === 'needs'
            ? 'Needs Board is where people with EB and carers post issues they would like help with. Only needs the author chose to share appear here.'
            : 'Ideas Board is where makers and co-designers share early concepts and look for people with lived experience to shape them.'}
        </p>
      </header>

      <div className="search" style={{ marginBottom: 'var(--s4)' }}>
        <Icon name="search" />
        <label className="visually-hidden" htmlFor="ccq">Search</label>
        <input id="ccq" className="input" placeholder="Search projects by activity, skills or location." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {board === 'needs' ? (
        <>
          <div className="chips" style={{ marginBottom: 'var(--s5)' }}>
            {needChips.map((c) => <button key={c} className="chip" aria-pressed={chip === c} onClick={() => setChip(c)}>{c}</button>)}
          </div>
          <div className="section-head"><h2>Needs shared with the making community</h2><ProtoTag /></div>
          <div className="grid-3">
            {list.map((n, i) => (
              <article key={n.id} className="card flat" style={{ display: 'flex', flexDirection: 'column' }}>
                <Placeholder {...cardMedia(sceneOfNeed(n), n.title)} tone={tones[i % 3]} icon={n.highRisk ? 'alert' : 'spark'} />
                <span className="kicker" style={{ marginTop: 'var(--s3)' }}>{activityLabel[n.activity]} · {statusKicker(n)}</span>
                <h3 style={{ margin: '6px 0' }}>{n.title}</h3>
                <p className="small muted" style={{ flex: 1 }}>{n.summary}</p>
                {n.highRisk && <Notice kind="safety">Skin contact: DIY making paused until professional input.</Notice>}
                <p className="xs muted" style={{ margin: '0 0 4px' }}>Shared by {n.displayName}</p>
                <div className="card-foot">
                  {supportBtn(n)}
                  <div className="row" style={{ gap: 'var(--s2)' }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => setOpen(n)}>View need</button>
                    {n.projectId && <Link className="btn btn-blue btn-sm" to={`/co-create/projects/${n.projectId}`}>Open workspace</Link>}
                  </div>
                </div>
              </article>
            ))}
          </div>
          {list.length === 0 && <div className="empty">No needs match.</div>}
        </>
      ) : (
        <>
          <div className="section-head"><h2>Ideas looking for co-designers</h2><ProtoTag /></div>
          <div className="grid-3">
            {ideaList.map((i, k) => (
              <article key={i.id} className="card flat" style={{ display: 'flex', flexDirection: 'column' }}>
                <Placeholder {...cardMedia(sceneOfIdea(i), i.title)} tone={tones[(k + 1) % 3]} icon="spark" />
                <span className="kicker" style={{ marginTop: 'var(--s3)' }}>{activityLabel[i.activity]} · {i.stage}</span>
                <h3 style={{ margin: '6px 0' }}>{i.title}</h3>
                <p className="small muted">{i.summary}</p>
                <p className="xs" style={{ flex: 1 }}><b>Looking for:</b> {i.lookingFor} · by {memberById(i.authorId)?.name}</p>
                <div className="card-foot">
                  <span className="xs muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name="comment" size={16} /> {i.feedbackCount} feedback</span>
                  <div className="row" style={{ gap: 'var(--s2)' }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => setOpenIdea(i)}>View idea</button>
                    {i.projectId && <Link className="btn btn-blue btn-sm" to={`/co-create/projects/${i.projectId}`}>Open workspace</Link>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      <section className="band-deep" style={{ marginTop: 'var(--s7)' }}>
        <div>
          <span className="kicker">From experience to possibility</span>
          <h2 style={{ marginTop: 8 }}>Make together, one step at a time.</h2>
          <p className="muted" style={{ maxWidth: '56ch' }}>You can join a conversation at any stage. Decisions stay with the person whose need started it.</p>
          <Link to="/community/new?type=idea" className="cta-link" style={{ marginTop: 'var(--s3)' }}>Propose a design idea <Icon name="arrow" size={24} /></Link>
        </div>
        <div className="grid-3" style={{ marginTop: 'var(--s5)' }}>
          {[['01', 'Start with lived experience', 'Share a goal or respond to an open need.'], ['02', 'Explore a solution together', 'Discuss, try concepts and ask for feedback.'], ['03', 'Document and share', 'Record changes, reviews and making guidance.']].map(([n, t, d]) => (
            <div key={n}><span className="kicker">{n}</span><h3 style={{ fontSize: 'var(--fs-lg)', margin: '4px 0' }}>{t}</h3><p className="small muted" style={{ margin: 0 }}>{d}</p></div>
          ))}
        </div>
      </section>

      {/* BodyDialog: focus stays on the button that was used ("Offer help") instead of jumping to Close when the need changes. */}
      <BodyDialog open={!!live} onClose={() => setOpen(null)} title={live?.title ?? ''}>
        {live && (
          <div className="stack">
            <p>{live.summary}</p>
            <dl className="kv"><dt>Shared by</dt><dd>{live.displayName}</dd><dt>Activity</dt><dd>{activityLabel[live.activity]}</dd><dt>Region</dt><dd>{live.region}</dd><dt>Status</dt><dd>{boardStatusLabel[live.status]}</dd><dt>Skills</dt><dd>{live.skills.join(', ') || 'Open'}</dd><dt>Makers interested</dt><dd>{live.interestedMakerIds.map((m) => memberById(m)?.name).join(', ') || 'None yet'}</dd></dl>
            {live.highRisk && <Notice kind="safety" title="Paused for professional input">This need involves skin contact. Makers can discuss, but making guides stay unpublished until a professional has reviewed it.</Notice>}
            <div className="row between cc-support-row">
              <span className="small">Do you have this need too?</span>
              <button className="btn btn-secondary cc-support" aria-pressed={supported.includes(live.id)} onClick={() => { const on = supported.includes(live.id); toggleSupportNeed(live.id); toast(on ? 'Support removed' : 'You have this need too. It is listed in My space.'); }}>
                <Icon name="heart" size={18} filled={supported.includes(live.id)} /> {supported.includes(live.id) ? 'You have this need too' : 'I have this need too'} · {live.supporters}
              </button>
            </div>
            {live.projectId ? (
              <div className="row end"><Link className="btn btn-blue" to={`/co-create/projects/${live.projectId}`}>Open workspace</Link></div>
            ) : (
            <fieldset className="cc-maker-actions">
              <legend className="kicker">For makers</legend>
              <Notice kind="proto">Actions here are simulated. Offering help sends the person a request; they decide whether to collaborate.</Notice>
              <div className="row end">
              {/* Both stay focusable when they cannot act (aria-disabled): a disabled button would drop keyboard focus out of the dialog.
                  After the offer, focus moves to the next step. */}
              <button className="btn btn-secondary tk-guard" aria-disabled={live.interestedMakerIds.includes('m-alex')} onClick={() => {
                if (live.interestedMakerIds.includes('m-alex')) { toast('Alex (Maker) has already offered help on this need.'); return; }
                offerHelp(live.id, 'm-alex'); toast('Alex (Maker) offered help. Waiting for the owner to accept (simulated).');
                if (!live.highRisk) requestAnimationFrame(() => document.getElementById('accept-need')?.focus());
              }}>{live.interestedMakerIds.includes('m-alex') ? 'Help offered by Alex' : 'Offer help as maker (demo)'}</button>
              <button id="accept-need" className="btn btn-primary tk-guard" aria-disabled={!live.interestedMakerIds.length || !!live.highRisk} onClick={() => {
                if (live.highRisk) { toast('Paused. This need waits for professional input before a workspace can start.'); return; }
                if (!live.interestedMakerIds.length) { toast('No maker has offered help yet. A workspace starts once one has.'); return; }
                const p = startProject(live.id); nav(`/co-create/projects/${p.id}`);
              }}>Accept & start workspace</button>
              </div>
            </fieldset>
            )}
          </div>
        )}
      </BodyDialog>

      <BodyDialog open={!!liveIdea} onClose={() => setOpenIdea(null)} title={liveIdea?.title ?? ''}>
        {liveIdea && (
          <div className="stack">
            <Placeholder {...cardMedia(sceneOfIdea(liveIdea), liveIdea.title)} ratio="16 / 9" />
            <p>{liveIdea.summary}</p>
            <dl className="kv"><dt>Proposed by</dt><dd>{memberById(liveIdea.authorId)?.name}</dd><dt>Activity</dt><dd>{activityLabel[liveIdea.activity]}</dd><dt>Stage</dt><dd style={{ textTransform: 'capitalize' }}>{liveIdea.stage}</dd><dt>Region</dt><dd>{liveIdea.region}</dd><dt>Skills</dt><dd>{liveIdea.skills.join(', ') || 'Open'}</dd><dt>Looking for</dt><dd>{liveIdea.lookingFor}</dd><dt>Feedback</dt><dd>{liveIdea.feedbackCount} so far</dd></dl>
            <Notice kind="proto">The maker's idea is a starting point. If you join as co-designer, the goal is yours to write.</Notice>
            <div className="row end">
              <button className="btn btn-secondary" onClick={() => { giveIdeaFeedback(liveIdea.id); toast('Feedback noted (prototype)'); }}><Icon name="comment" size={16} /> Give feedback</button>
              {liveIdea.projectId
                ? <Link className="btn btn-blue" to={`/co-create/projects/${liveIdea.projectId}`}>Open workspace</Link>
                : <button className="btn btn-primary" onClick={() => joinIdea(liveIdea)}>Join as co-designer</button>}
            </div>
          </div>
        )}
      </BodyDialog>
    </div>
  );
}
