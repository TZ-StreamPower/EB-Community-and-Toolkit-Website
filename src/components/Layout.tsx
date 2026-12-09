import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useDemo } from '../store/demo';
import { BrandMark, Dialog, Icon, Toast } from './ui';
import { backgrounds, botanicals, url } from '../data/illustrations';

/* Scenery sits behind the top of each section, faded, so content stays first. */
const scenery: [RegExp, keyof typeof backgrounds, (keyof typeof botanicals)?][] = [
  [/^\/$/, 'coast', 'vine'],
  [/^\/community/, 'clouds', 'bird'],
  [/^\/co-create/, 'meadow', 'tree'],
  [/^\/toolkit/, 'water'],
  [/^\/resources/, 'tiles', 'bouquet'],
  [/^\/showcase/, 'canopy', 'blossom'],
];

const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/community', label: 'Community' },
  { to: '/co-create', label: 'Co-create' },
  { to: '/toolkit', label: 'Toolkit' },
  { to: '/resources', label: 'Resources' },
  { to: '/showcase', label: 'Showcase & Support' },
];

export function Layout() {
  const { settings, setSettings, resetDemo, toast } = useDemo();
  const [menuOpen, setMenuOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.view = settings.view;
    root.dataset.motion = settings.reducedMotion ? 'reduced' : 'full';
    root.style.setProperty('--text-scale', String(settings.textScale));
  }, [settings]);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [loc.pathname]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <div className="prototype-strip">
        <div className="container">
          <span><b>Prototype</b> · UCL FGTDD student project. People, organisations, reviews and contacts are mock data. Not a live service and not medical advice.</span>
          <span className="row" style={{ gap: 8 }}>
            <button onClick={() => setAboutOpen(true)}>About this demo</button>
            <button onClick={() => { resetDemo(); toast('Demo data reset'); }}>Reset demo</button>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="container">
          <Link to="/" className="brand"><BrandMark /> EB Community</Link>
          <nav className={`main-nav ${menuOpen ? 'open' : ''}`} aria-label="Main">
            <ul>
              {nav.map((n) => (
                <li key={n.to}><NavLink to={n.to} end={n.end}>{n.label}</NavLink></li>
              ))}
            </ul>
          </nav>
          <div className="header-tools">
            <div className="view-toggle" role="group" aria-label="Information density">
              <button className="btn btn-secondary btn-sm" aria-pressed={settings.view === 'simple'} onClick={() => setSettings({ view: settings.view === 'simple' ? 'standard' : 'simple' })}>
                <Icon name="eye" size={16} /> <span className="label-text">{settings.view === 'simple' ? 'Simple View on' : 'Simple View'}</span>
              </button>
            </div>
            <button className="icon-btn" onClick={() => setA11yOpen(true)} aria-label="Accessibility settings"><Icon name="settings" /></button>
            <button className="btn btn-secondary btn-sm simple-hide-sm" onClick={() => toast('Prototype: you are signed in as Maya (demo account). Log out is not active.')}>Log out</button>
            <button className="icon-btn menu-toggle" aria-expanded={menuOpen} aria-label="Menu" onClick={() => setMenuOpen((v) => !v)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} style={{ outline: 'none' }} className="has-scenery">
        {(() => {
          const hit = scenery.find(([re]) => re.test(loc.pathname));
          if (!hit) return null;
          const [, bg, plant] = hit;
          return (
            <div className={`scenery scenery-${bg}`} aria-hidden="true">
              <img src={url(backgrounds[bg])} alt="" />
              {plant && <img className={`botanical botanical-${plant}`} src={url(botanicals[plant])} alt="" />}
            </div>
          );
        })()}
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="grid">
            <div>
              <Link to="/" className="brand" style={{ marginBottom: 12 }}><BrandMark /> EB Community</Link>
              <p>A shared space for everyday life, creativity and practical support.</p>
              <p className="manifesto">Share globally. Adapt locally. Innovate collectively.</p>
            </div>
            <div>
              <h3>Explore</h3>
              <ul>
                <li><Link to="/community">Community</Link></li>
                <li><Link to="/co-create">Co-create</Link></li>
                <li><Link to="/toolkit">Solutions & Toolkit</Link></li>
              </ul>
            </div>
            <div>
              <h3>Get involved</h3>
              <ul>
                <li><Link to="/resources">Local resources</Link></li>
                <li><Link to="/showcase">Showcase & Support</Link></li>
                <li><Link to="/showcase#partner">Become a partner</Link></li>
              </ul>
            </div>
            <div>
              <h3>Your community</h3>
              <ul>
                <li><button className="btn-quiet btn btn-sm" style={{ padding: 0, minHeight: 0, color: 'var(--ink-soft)', fontWeight: 400, fontSize: 'inherit' }} onClick={() => setA11yOpen(true)}>Accessibility</button></li>
                <li><button className="btn-quiet btn btn-sm" style={{ padding: 0, minHeight: 0, color: 'var(--ink-soft)', fontWeight: 400, fontSize: 'inherit' }} onClick={() => setAboutOpen(true)}>Privacy & consent</button></li>
                <li><Link to="/community">Community guidelines</Link></li>
              </ul>
            </div>
          </div>
          <p className="xs muted" style={{ marginTop: 32 }}>Community experience is not medical advice. Prototype by Selina Qiu, Tony Zhang, Evelyn Xu, Harper Jin and James Liu · UCL MSc Disability, Design and Innovation · FGTDD</p>
        </div>
      </footer>

      {a11yOpen && (
        <>
          <div className="dialog-backdrop" onClick={() => setA11yOpen(false)} />
          <aside className="drawer" role="dialog" aria-modal="true" aria-label="Accessibility settings">
            <div className="row between" style={{ marginBottom: 24 }}>
              <h3 style={{ margin: 0 }}>Accessibility</h3>
              <button className="icon-btn" onClick={() => setA11yOpen(false)} aria-label="Close" autoFocus><Icon name="close" /></button>
            </div>
            <div className="stack">
              <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
                <legend className="label" style={{ fontWeight: 700, marginBottom: 8 }}>Information density</legend>
                <div className="choice-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  {(['standard', 'simple'] as const).map((v) => (
                    <label className="choice" key={v}>
                      <input type="radio" name="view" checked={settings.view === v} onChange={() => setSettings({ view: v })} />
                      <span><b>{v === 'standard' ? 'Standard View' : 'Simple View'}</b><small>{v === 'standard' ? 'Full visuals and detail' : 'Less decoration, key tasks first. Same functions and safety info.'}</small></span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
                <legend className="label" style={{ fontWeight: 700, marginBottom: 8 }}>Text size</legend>
                <div className="chips">
                  {[[1, 'Default'], [1.15, 'Large'], [1.3, 'Larger'], [1.5, 'Largest']].map(([v, l]) => (
                    <button key={l} className="chip" aria-pressed={settings.textScale === v} onClick={() => setSettings({ textScale: Number(v) })}>{l}</button>
                  ))}
                </div>
              </fieldset>
              <label className="switch">
                <input type="checkbox" checked={settings.reducedMotion} onChange={(e) => setSettings({ reducedMotion: e.target.checked })} />
                <span><b>Reduce motion</b><br /><span className="small muted">Turns off animations and transitions.</span></span>
              </label>
              <div className="notice info"><Icon name="info" /><p className="small">Every page works with a keyboard: <b>Tab</b> to move, <b>Enter</b> to choose, arrow keys inside tabs. Look for the <Icon name="mic" size={14} /> button to dictate posts.</p></div>
              <Link to="/resources?type=professional" className="btn btn-secondary" onClick={() => setA11yOpen(false)}><Icon name="phone" size={16} /> Professional support</Link>
            </div>
          </aside>
        </>
      )}

      <Dialog open={aboutOpen} onClose={() => setAboutOpen(false)} title="About this demo">
        <div className="stack small">
          <p>This is a high-fidelity prototype for the UCL FGTDD group project <i>An Inclusive Global–Local Maker Community for People Living with EB</i>.</p>
          <p><b>Privacy & consent:</b> nothing is shared with makers unless the author switches on maker collaboration for that post. It is off by default.</p>
          <p><b>Everything is simulated:</b> members, posts, makers, organisations, professional reviews and contact details. Placeholder organisations are not partners. Nothing here is medical advice.</p>
          <p>Your changes are saved in this browser so the demo flows stay consistent. Use <b>Reset demo</b> to start again.</p>
          <p><b>Suggested paths:</b></p>
          <ol>
            <li><Link to="/community/new?type=need" onClick={() => setAboutOpen(false)}>Flow A: from a community need to collaborative innovation</Link></li>
            <li><Link to="/co-create?board=ideas" onClick={() => setAboutOpen(false)}>Flow B: from a maker's idea to a shared toolkit</Link></li>
            <li><Link to="/toolkit" onClick={() => setAboutOpen(false)}>Toolkit discovery to local adaptation</Link></li>
          </ol>
        </div>
      </Dialog>
      <Toast />
    </>
  );
}
