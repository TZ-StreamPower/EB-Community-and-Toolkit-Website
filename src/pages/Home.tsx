import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BlobIcon, Icon, Placeholder } from '../components/ui';
import { LineArt } from '../components/lineart';

const sessions: { n: string; kicker: string; title: string; text: string; to: string; icon: string }[] = [
  { n: '01', kicker: 'Community', title: 'Meet your community', text: 'Everyday experiences, creative interests and peer support.', to: '/community', icon: 'comment' },
  { n: '02', kicker: 'Co-design', title: 'Create things together', text: 'Share a need or an idea, and shape a solution with makers.', to: '/co-create', icon: 'spark' },
  { n: '03', kicker: 'Toolkit', title: 'Find a practical solution', text: 'Solutions, making guides and open files you can adapt.', to: '/toolkit', icon: 'tool' },
  { n: '04', kicker: 'Resources', title: 'Find local help', text: 'Explore makers, materials and support in your area.', to: '/resources', icon: 'home' },
  { n: '05', kicker: 'Showcase', title: 'Show your creativity', text: 'Artwork, handmade pieces and projects from the community.', to: '/showcase', icon: 'leaf' },
  { n: '06', kicker: 'Support', title: 'Help people with EB', text: 'Offer materials, expertise or time to community projects.', to: '/showcase#partner', icon: 'heart' },
];

export default function Home() {
  const [q, setQ] = useState('');
  const nav = useNavigate();
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    nav(`/toolkit?q=${encodeURIComponent(q)}`);
  };
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-intro">
            <div>
              <span className="eyebrow">Better community, shaped by everyone</span>
              <h1>Welcome to our community</h1>
            </div>
            <div>
              <p className="lede">Connect through the things you love. Share what would help. Create practical solutions, together.</p>
              <div className="row">
                <Link to="/resources" className="btn btn-primary">Find support</Link>
                <Link to="/community/new?type=need" className="btn btn-secondary">Share a need</Link>
              </div>
            </div>
          </div>
          <div className="media hero-panel" role="img" aria-label="Everyday objects from community life: a conversation, a pencil holder, a teapot and a plant (sketch placeholder)">
            <div className="hero-sketches">
              <LineArt name="chat" className="" />
              <LineArt name="pencils" className="" />
              <LineArt name="teapot" className="" />
              <LineArt name="plant" className="" />
            </div>
            <p className="hero-caption">A home for everyday life, creativity and practical support</p>
            <span className="media-label"><small>Sketch placeholder</small></span>
          </div>
          <form className="search hero-search" role="search" onSubmit={go}>
            <Icon name="search" />
            <label className="visually-hidden" htmlFor="home-search">Search</label>
            <input id="home-search" className="input" placeholder="Search for anything you want to get help with" value={q} onChange={(e) => setQ(e.target.value)} />
          </form>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head"><h2>Which session do you want to explore first?</h2></div>
          <div className="grid-3 tier-grid">
            {sessions.map((s, i) => (
              <Link key={s.n} to={s.to} className="tile">
                <BlobIcon name={s.icon} seed={i} />
                <span className="num">[{s.n}]</span>
                <h3>{s.kicker}</h3>
                <p className="tile-title">{s.title}</p>
                <p>{s.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head"><h2>Community updates</h2></div>
          <div className="grid-2" style={{ alignItems: 'stretch' }}>
            <Placeholder label="Maya's drawing-tool holder, tested at home" tone="meadow" icon="tool" ratio="4 / 3" />
            <div className="stack">
              <Link to="/co-create?board=ideas" className="card flat" style={{ display: 'block' }}>
                <span className="kicker">Explore the latest community projects</span>
                <h3 style={{ marginTop: 8 }}>A new idea from our community</h3>
                <ul className="small muted" style={{ paddingLeft: 18, margin: 0 }}>
                  <li>For users, you can improve your daily life with their creations.</li>
                  <li>For co-designers, you can shape ideas from the start.</li>
                  <li>For makers and manufacturers, you can collaborate directly with people who have ideas.</li>
                </ul>
              </Link>
              <Link to="/resources" className="card flat" style={{ display: 'block' }}>
                <span className="kicker">Find resources in your area</span>
                <h3 style={{ marginTop: 8 }}>Local making and support opportunities</h3>
                <p className="small muted" style={{ margin: 0 }}>Helped by anyone from the community.</p>
              </Link>
              <div className="notice proto"><Icon name="spark" /><p>All people, projects and listings on this site are prototype examples.</p></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
