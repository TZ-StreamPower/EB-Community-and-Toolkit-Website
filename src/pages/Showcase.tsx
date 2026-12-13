import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Dialog, Notice, ProtoTag } from '../components/ui';
import { opportunities, showcase } from '../data/seed';
import { memberById, useDemo } from '../store/demo';
import { sceneUrl } from '../data/illustrations';
import { FanStack, type FanItem } from '../motion/components/FanStack';
import { useSiteMotion } from '../motion/site';

const filters = ['all', 'artwork', 'handmade', 'project'] as const;
/* one scene per kind, so the same picture is not shown twice on this page */
const kindScene = { artwork: 'artworkAlt', project: 'table', handmade: 'kitAlt', writing: 'sofaChatAlt' } as const;
/* the two cards behind each piece (REF-01 layered cards): process and story pictures */
const backScenes = { artwork: ['artwork', 'sketchAlt'], project: ['sketch', 'videoCall'], handmade: ['kit', 'tableAlt'], writing: ['sofaChat', 'rampAlt'] } as const;
const kindLabel: Record<string, string> = { artwork: 'Artwork', handmade: 'Handmade', project: 'Community project', writing: 'Writing' };

export default function Showcase() {
  const [f, setF] = useState<(typeof filters)[number]>('all');
  const [partner, setPartner] = useState(false);
  const toast = useDemo((s) => s.toast);
  const items = showcase.filter((s) => f === 'all' || s.kind === f);
  const settings = useDemo((s) => s.settings);
  const motion = useSiteMotion(settings);
  const fan: FanItem[] = items.map((s) => ({
    id: s.id,
    title: s.title,
    meta: `${kindLabel[s.kind]} · Example`,
    main: { src: sceneUrl(kindScene[s.kind]), alt: s.title },
    back: [
      { src: sceneUrl(backScenes[s.kind][0]), label: 'Process' },
      { src: sceneUrl(backScenes[s.kind][1]), label: 'Story' },
    ],
    text: `${s.description} — ${memberById(s.creatorId)?.name.replace(' (Maker)', '') ?? ''}`,
    action: `${s.kind === 'project' ? 'View project' : 'Meet the creator'}: ${s.title}`,
  }));
  return (
    <div className="container">
      <header className="page-head row between" style={{ alignItems: 'flex-end' }}>
        <div><h1>Made by our community</h1><p className="lede">Artwork, handmade pieces and projects, shared by the people who made them.</p></div>
        <div className="chips">{filters.map((x) => <button key={x} className="chip" aria-pressed={f === x} onClick={() => setF(x)}>{x === 'all' ? 'All creations' : kindLabel[x]}</button>)}</div>
      </header>
      {/* Layered cards (REF-01): while you scroll, process and story pictures fan out from behind each piece. Hover or focus opens them too. */}
      <div className="showcase-fan">
        <FanStack items={fan} tokens={motion} onOpen={(id) => toast(`Creator profiles are a prototype placeholder (${items.find((x) => x.id === id)?.title ?? ''})`)} />
      </div>

      <section id="partner" className="section">
        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div>
            <h2>Help the next idea take shape.</h2>
            <p className="muted">Support can be materials, expertise, time or project funding. Each project explains what it needs and how contributions will be used.</p>
            <div className="row"><button className="btn btn-primary" onClick={() => setPartner(true)}>Become a partner</button><Link className="btn btn-secondary" to="/co-create">Explore project & support</Link></div>
          </div>
          <div className="card flat" style={{ background: 'var(--grad-shore)' }}>
            <span className="kicker">Proposed community project</span>
            <h3 style={{ marginTop: 6 }}>Accessible creative activities</h3>
            <p className="small">Help a patient-led group explore tools and shared activities that make creative participation easier.</p>
            <div className="chips"><span className="tag green">Materials</span><span className="tag blue">Expertise</span><span className="tag">Funding</span></div>
            <p className="xs muted" style={{ marginTop: 'var(--s3)' }}>Project plan, proposed use of funds and progress updates are shared with participant consent.</p>
            <ProtoTag>Concept only · No active transactions</ProtoTag>
          </div>
        </div>
      </section>

      {/* Reciprocity and sustainability: what each party gives, what comes back, and how the next workshop is planned from it. */}
      <section id="next-workshop" className="section" aria-labelledby="next-workshop-title">
        <div className="section-head"><h2 id="next-workshop-title">What comes back, and the next workshop</h2><ProtoTag /></div>
        <p className="muted" style={{ maxWidth: '62ch' }}>Support here is a two-way exchange. Each workshop is planned from what came back from the last one, so the community can keep going without depending on a single sponsor.</p>
        <div className="grid-3">
          <div className="card flat">
            <h3 style={{ fontSize: 'var(--fs-md)', marginTop: 0 }}>Members and carers</h3>
            <p className="small"><b>Give:</b> a need, a design criterion, a test of an idea, or a drawing.</p>
            <p className="small" style={{ margin: 0 }}><b>Get back:</b> see where each suggestion went and which version it changed. Members decide what is shared.</p>
          </div>
          <div className="card flat">
            <h3 style={{ fontSize: 'var(--fs-md)', marginTop: 0 }}>Makers</h3>
            <p className="small"><b>Give:</b> making time, a local substitute material, an adapted file.</p>
            <p className="small" style={{ margin: 0 }}><b>Get back:</b> feedback on how the piece held up in use, and credit on the Toolkit record.</p>
          </div>
          <div className="card flat">
            <h3 style={{ fontSize: 'var(--fs-md)', marginTop: 0 }}>Local partners</h3>
            <p className="small"><b>Give:</b> workshop space, materials or expertise.</p>
            <p className="small" style={{ margin: 0 }}><b>Get back:</b> a short record of what each session produced and where another session would help most.</p>
          </div>
        </div>
        <div className="card flat" style={{ marginTop: 'var(--s5)', background: 'var(--grad-shore)' }}>
          <span className="kicker">Next workshop · proposed</span>
          <h3 style={{ marginTop: 6 }}>Will it fit, and can I follow it?</h3>
          <p className="small">Built on what came back on Toolkit 001: a grip that slips after a few minutes, and a substitute material suggested by a local maker.</p>
          <ul className="small">
            <li>Invited: a person living with EB, a carer if they choose, a maker and a local partner.</li>
            <li>Bring your own pens. We test the 7–12 mm range and follow one guide step without the picture.</li>
            <li>Findings go into a draft first. Nothing is published without review and the members' consent.</li>
          </ul>
          <p className="xs muted">Date, place and access needs are agreed with the participants first.</p>
          <div className="row">
            <button className="btn btn-primary" onClick={() => toast('Thanks. Your interest in the next workshop is noted (simulated).')}>I'd like to take part (demo)</button>
            <Link className="btn btn-secondary" to="/toolkit/r-1">See Toolkit 001</Link>
          </div>
        </div>
      </section>

      <section className="grid-2" style={{ gap: 'var(--s6)' }}>
        <div className="panel">
          <h2 style={{ fontSize: 'var(--fs-xl)' }}>Every contribution counts.</h2>
          <p className="small">Sharing an experience, testing an idea, making something or welcoming a new member all help this community grow.</p>
          <div className="chips"><span className="tag">Experience shared</span><span className="tag">Co-created</span><span className="tag">Community support</span></div>
        </div>
        <div className="panel blue">
          <h2 style={{ fontSize: 'var(--fs-xl)' }}>Fair and transparent support</h2>
          <p className="small">Project support considers need, feasibility, fairness and user feedback. Popularity alone does not decide which projects receive support.</p>
          <p className="small" style={{ margin: 0 }}>Basic community support is available regardless of what someone creates or contributes.</p>
        </div>
      </section>

      <section className="section">
        <div className="section-head"><h2>Example support opportunities</h2><ProtoTag /></div>
        <div className="grid-4">{opportunities.map((o) => <div key={o.id} className="card flat"><span className="kicker">{o.kind}</span><h3 style={{ fontSize: 'var(--fs-md)', margin: '6px 0' }}>{o.title}</h3><p className="xs muted" style={{ margin: 0 }}>{o.description}</p></div>)}</div>
      </section>

      <Dialog open={partner} onClose={() => setPartner(false)} title="Become a partner">
        <div className="stack">
          <p>Partners can offer materials, expertise, making time or project funding. Each offer is matched to a project by need and feasibility.</p>
          <p>In return, partners get a short record of what each session produced and where another workshop would help. <Link to="/showcase#next-workshop" onClick={() => setPartner(false)}>See the next workshop</Link>.</p>
          <Notice kind="proto">Concept only. There are no real partners, payments or transactions in this prototype.</Notice>
          <div className="row end"><button className="btn btn-primary" onClick={() => { setPartner(false); toast('Thanks. Partner interest recorded (simulated).'); }}>Register interest (demo)</button></div>
        </div>
      </Dialog>
    </div>
  );
}
