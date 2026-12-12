import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon, Placeholder, type Tone } from '../components/ui';
import { sceneUrl, type Scene } from '../data/illustrations';
import { useDemo } from '../store/demo';
import { SpineShelf } from '../motion/components/SpineShelf';
import { archive } from '../motion/archive';
import { useSiteMotion } from '../motion/site';


const sessions: { n: string; kicker: string; title: string; text: string; to: string; tone: Tone; icon: string; scene: Scene }[] = [
  { n: '01', kicker: 'Community', title: 'Meet your community', text: 'Everyday experiences, creative interests and peer support.', to: '/community', tone: 'sea', icon: 'users', scene: 'sofaChat' },
  { n: '02', kicker: 'Co-design', title: 'Create things together', text: 'Share a need or an idea, and shape a solution with makers.', to: '/co-create', tone: 'meadow', icon: 'spark', scene: 'sketch' },
  { n: '03', kicker: 'Solutions Library', title: 'Find a practical solution', text: 'Solutions, making guides and open files you can adapt.', to: '/toolkit', tone: 'shore', icon: 'tool', scene: 'grip' },
  { n: '04', kicker: 'Resources', title: 'Find local help', text: 'Explore makers, materials and support in your area.', to: '/resources', tone: 'sand', icon: 'map', scene: 'ramp' },
  { n: '05', kicker: 'Showcase', title: 'Show your creativity', text: 'Artwork, handmade pieces and projects from the community.', to: '/showcase', tone: 'meadow', icon: 'leaf', scene: 'artwork' },
  { n: '06', kicker: 'Support', title: 'Help people with EB', text: 'Offer materials, expertise or time to community projects.', to: '/showcase#partner', tone: 'sea', icon: 'heart', scene: 'kit' },
];

export default function Home() {
  const [q, setQ] = useState('');
  const nav = useNavigate();
  const { settings } = useDemo();
  const motion = useSiteMotion(settings);
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    nav(`/toolkit?q=${encodeURIComponent(q)}`);
  };
  return (
    <>
      <section className="hero">
        <div className="container">
          <form className="search" role="search" onSubmit={go}>
            <Icon name="search" />
            <label className="visually-hidden" htmlFor="home-search">Search the Solutions Library</label>
            <input id="home-search" className="input" placeholder="Search solutions and making guides" value={q} onChange={(e) => setQ(e.target.value)} />
          </form>
          <div className="hero-grid">
            <div>
              <span className="eyebrow">Better community, shaped by everyone</span>
              <h1>Welcome to our community</h1>
              <p className="lede" style={{ fontSize: 'var(--fs-lg)', color: 'var(--ink-soft)', maxWidth: '34ch' }}>Connect through the things you love. Share what would help. Create practical solutions, together.</p>
              <div className="row" style={{ marginTop: 'var(--s5)' }}>
                <Link to="/resources" className="btn btn-primary">Find support</Link>
                <Link to="/community/new?type=need" className="btn btn-secondary">Share a need</Link>
              </div>
            </div>
            <Placeholder label="People from the community drawing, making and talking together around a table" src={sceneUrl('table')} position="58% 50%" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Where would you like to start?</h2>
          <div className="grid-3 session-grid" style={{ rowGap: 'var(--s6)' }}>
            {sessions.map((s) => (
              <Link key={s.n} to={s.to} className="tile">
                <Placeholder label={`${s.kicker}: ${s.title}`} src={sceneUrl(s.scene)} />
                <span className="kicker">{s.n} / {s.kicker}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section archive-section" aria-labelledby="archive-h" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="archive-head">
            <h2 id="archive-h">A living archive</h2>
            <p className="muted">Open toolkits, creative work and stories from the community. Drag or swipe the shelf, use the arrow keys, or show it as a list. Simple View opens it as a list.</p>
          </div>
          <div className="archive-shelf">
            <SpineShelf items={archive} tokens={motion} label="A living archive" anchor={0.36} startAsList={settings.view === 'simple'} onOpen={(it) => nav(archive.find((a) => a.id === it.id)?.href ?? '/toolkit')} />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2>Community updates</h2>
          <div className="grid-2 updates-grid" style={{ alignItems: 'stretch' }}>
            <Placeholder label="Maya's drawing-tool holder, tested at home" src={sceneUrl('gripAlt')} ratio="4 / 3" />
            <div className="stack">
              <Link to="/co-create?board=ideas" className="card flat" style={{ display: 'block' }}>
                <span className="kicker">Explore the latest community projects</span>
                <h3 style={{ marginTop: 8 }}>A new idea from our community</h3>
                <ul className="small muted" style={{ paddingLeft: 18, margin: 0 }}>
                  <li>Living with EB: try what others have made for daily life.</li>
                  <li>Co-designers: shape an idea from its first sketch.</li>
                  <li>Makers: work directly with the people who need it.</li>
                </ul>
              </Link>
              <Link to="/resources" className="card flat" style={{ display: 'block' }}>
                <span className="kicker">Find resources in your area</span>
                <h3 style={{ marginTop: 8 }}>Local making and support opportunities</h3>
                <p className="small muted" style={{ margin: 0 }}>Makers, materials and support near you, added by the community.</p>
              </Link>
              <div className="notice proto"><Icon name="spark" /><p>All people, projects and listings on this site are prototype examples.</p></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
