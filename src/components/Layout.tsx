import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useDemo } from '../store/demo';
import { Avatar, BrandMark, Dialog, Icon, Toast, useModalFocus } from './ui';
import { backgrounds, botanicals, url } from '../data/illustrations';
import { finishReveals, TransitionOutlet, useSiteMotion } from '../motion/site';

/** Skip link: focus the one <main> and scroll it into view without touching the hash route. */
function skipToMain(e: ReactMouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  const main = document.getElementById('main');
  if (!main) return;
  main.focus({ preventScroll: true });
  main.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior });
}

/* Scenery sits behind the top of each section, faded, so content stays first. */
const scenery: [RegExp, keyof typeof backgrounds, (keyof typeof botanicals)?][] = [
  [/^\/$/, 'coast', 'vine'],
  [/^\/community/, 'clouds', 'bird'],
  [/^\/co-create/, 'meadow', 'tree'],
  [/^\/toolkit/, 'water'],
  [/^\/resources/, 'tiles', 'bouquet'],
  [/^\/showcase/, 'canopy', 'blossom'],
  [/^\/me/, 'meadow'],
];

/* One title per page, so a tab, history entry or screen reader says where you are. */
const titles: [RegExp, string][] = [
  [/^\/$/, 'Home'],
  [/^\/community\/new/, 'Create a post'],
  [/^\/community\/./, 'Community post'],
  [/^\/community/, 'Community'],
  [/^\/co-create\/projects\//, 'Project workspace'],
  [/^\/co-create/, 'Co-create'],
  [/^\/toolkit\/manage/, 'Manage toolkits'],
  [/^\/toolkit\/[^/]+\/manage/, 'Edit toolkit'],
  [/^\/toolkit\/./, 'Toolkit'],
  [/^\/toolkit/, 'Toolkit'],
  [/^\/resources/, 'Resources'],
  [/^\/showcase/, 'Showcase & Support'],
  [/^\/me/, 'My space'],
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
  // Account menu behind the avatar: My space, Accessibility and Log out, so the header keeps only what is used often.
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const loc = useLocation();
  const menuBtn = useRef<HTMLButtonElement>(null);
  const motion = useSiteMotion(settings);
  // the path whose page is on screen; it trails loc.pathname while a transition covers the screen
  const [shownPath, setShownPath] = useState(loc.pathname);

  useEffect(() => {
    if (!accountOpen) return;
    accountRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
    const away = (e: MouseEvent) => { if (!accountRef.current?.contains(e.target as Node)) setAccountOpen(false); };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setAccountOpen(false);
      accountRef.current?.querySelector<HTMLButtonElement>('.account-btn')?.focus();
    };
    document.addEventListener('mousedown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
  }, [accountOpen]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.view = settings.view;
    root.dataset.motion = settings.reducedMotion ? 'reduced' : 'full';
    root.style.setProperty('--text-scale', String(settings.textScale));
  }, [settings]);

  // switching Simple View or Reduce motion on mid-reveal stops it at once (OS changes too)
  useEffect(() => {
    if (motion.reducedMotion || motion.variant === 'C') finishReveals();
  }, [motion]);

  useEffect(() => {
    setMenuOpen(false);
    setAccountOpen(false);
  }, [loc.pathname]);

  // the narrow-screen menu is a plain disclosure: Esc closes it and focus goes back to its button
  useEffect(() => {
    if (!menuOpen) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      menuBtn.current?.focus();
    };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [menuOpen]);

  // scroll and focus move when the new page is actually shown (under the transition's cover).
  // A link with an anchor (e.g. /showcase#partner) lands on that section instead of the top.
  useEffect(() => {
    if (shownPath !== loc.pathname) return;
    const title = titles.find(([re]) => re.test(shownPath))?.[1] ?? 'Page not found';
    // 2.4.2: a record page names the record, so tabs and history tell two designs apart
    const detail = /^\/(community\/(?!new)[^/]+|co-create\/projects\/[^/]+|toolkit\/(?!manage)[^/]+(\/manage)?)$/.test(shownPath);
    const h1 = detail ? document.querySelector('main h1')?.textContent?.trim() : '';
    document.title = `${h1 && h1 !== title ? `${h1} · ` : ''}${title} · EB Community (prototype)`;
    const target = loc.hash.length > 1 ? document.getElementById(decodeURIComponent(loc.hash.slice(1))) : null;
    if (target) {
      target.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior });
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      document.getElementById('main')?.focus({ preventScroll: true });
    }
  }, [shownPath, loc.pathname, loc.hash]);

  const a11yRef = useRef<HTMLElement>(null);
  useModalFocus(a11yOpen, a11yRef, () => setA11yOpen(false));

  return (
    <>
      {/* HashRouter reads "#main" as a route (it showed "page not found"), so the link moves focus
          itself and leaves the URL, the page and the history alone. */}
      <a className="skip-link" href="#main" onClick={skipToMain}>Skip to main content</a>
      <div className="prototype-strip">
        <div className="container">
          <span><b>Prototype</b><span className="strip-long"> · UCL FGTDD student project. People, organisations, reviews and contacts are mock data. Not a live service and not medical advice.</span><span className="strip-short"> · mock data, not medical advice</span></span>
          <span className="row" style={{ gap: 8 }}>
            <button onClick={() => setAboutOpen(true)}>About this demo</button>
            <button onClick={() => { resetDemo(); toast('Demo data reset'); }}>Reset demo</button>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="container">
          <Link to="/" className="brand"><BrandMark /> EB Community</Link>
          <nav id="main-nav" className={`main-nav ${menuOpen ? 'open' : ''}`} aria-label="Main">
            <ul>
              {nav.map((n) => (
                <li key={n.to}><NavLink to={n.to} end={n.end} onClick={() => setMenuOpen(false)}>{n.label}</NavLink></li>
              ))}
            </ul>
          </nav>
          <div className="header-tools">
            <div className="view-toggle" role="group" aria-label="Information density">
              {/* 4.1.2: one stable name, "Simple View", with the state in aria-pressed. On phones the
                  full words stay in the accessible name and the button shows "Simple" (2.5.3). */}
              <button className="btn btn-secondary btn-sm view-btn" aria-pressed={settings.view === 'simple'} onClick={() => setSettings({ view: settings.view === 'simple' ? 'standard' : 'simple' })}>
                <Icon name={settings.view === 'simple' ? 'check' : 'eye'} size={16} />
                <span className="label-text">Simple View</span>
                <span className="label-short" aria-hidden="true">Simple</span>
              </button>
            </div>
            <button className="icon-btn a11y-btn" onClick={() => setA11yOpen(true)} aria-label="Accessibility settings"><Icon name="settings" /></button>
            <div className="account" ref={accountRef}>
              <button className="account-btn" aria-haspopup="menu" aria-expanded={accountOpen} aria-controls="account-menu" onClick={() => setAccountOpen((v) => !v)}>
                <Avatar id="m-maya" /><span className="visually-hidden">Your account: Maya</span><Icon name="chevron" size={16} />
              </button>
              {accountOpen && (
                <div id="account-menu" className="account-menu" role="menu" aria-label="Your account">
                  <div className="account-who"><Avatar id="m-maya" /><span><b>Maya</b><br /><span className="xs muted">Demo account</span></span></div>
                  <Link role="menuitem" to="/me"><Icon name="user" size={18} /> My space</Link>
                  <button role="menuitem" onClick={() => { setAccountOpen(false); setA11yOpen(true); }}><Icon name="settings" size={18} /> Accessibility</button>
                  <hr />
                  <button role="menuitem" onClick={() => { setAccountOpen(false); toast('Prototype: you are signed in as Maya (demo account). Log out is not active.'); }}><Icon name="logout" size={18} /> Log out</button>
                </div>
              )}
            </div>
            <button ref={menuBtn} className="icon-btn menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" aria-label="Menu" onClick={() => setMenuOpen((v) => !v)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} style={{ outline: 'none' }} className="has-scenery">
        {(() => {
          const hit = scenery.find(([re]) => re.test(shownPath));
          if (!hit) return null;
          const [, bg, plant] = hit;
          return (
            <div className={`scenery scenery-${bg}`} aria-hidden="true">
              <img src={url(backgrounds[bg])} alt="" />
              {plant && <img className={`botanical botanical-${plant}`} src={url(botanicals[plant])} alt="" />}
            </div>
          );
        })()}
        <TransitionOutlet tokens={motion} onSwap={setShownPath} />
      </main>

      <footer className="site-footer">
        <div className="container">
          <nav className="grid" aria-label="Footer">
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
                <li><Link to="/toolkit">Toolkit</Link></li>
              </ul>
            </div>
            <div>
              <h3>Get involved</h3>
              <ul>
                <li><Link to="/resources">Local resources</Link></li>
                <li><Link to="/showcase">Showcase & Support</Link></li>
                <li><Link to="/showcase#partner">Become a partner</Link></li>
                <li><Link to="/showcase#next-workshop">Next workshop</Link></li>
              </ul>
            </div>
            <div>
              <h3>Your community</h3>
              <ul>
                <li><button className="btn-quiet btn btn-sm" style={{ padding: 0, color: 'var(--ink-soft)', fontWeight: 400, fontSize: 'inherit' }} onClick={() => setA11yOpen(true)}>Accessibility</button></li>
                <li><button className="btn-quiet btn btn-sm" style={{ padding: 0, color: 'var(--ink-soft)', fontWeight: 400, fontSize: 'inherit' }} onClick={() => setAboutOpen(true)}>Privacy & consent</button></li>
                <li><button className="btn-quiet btn btn-sm" style={{ padding: 0, color: 'var(--ink-soft)', fontWeight: 400, fontSize: 'inherit' }} onClick={() => setAboutOpen(true)}>Community guidelines</button></li>
              </ul>
            </div>
          </nav>
          <p className="xs muted" style={{ marginTop: 32 }}>Community experience is not medical advice. Prototype by Selina Qiu, Tony Zhang, Evelyn Xu, Harper Jin and James Liu · UCL MSc Disability, Design and Innovation · FGTDD</p>
        </div>
      </footer>

      {a11yOpen && (
        <>
          <div className="dialog-backdrop" onClick={() => setA11yOpen(false)} />
          <aside className="drawer" role="dialog" aria-modal="true" aria-label="Accessibility settings" ref={a11yRef}>
            <div className="row between" style={{ marginBottom: 24 }}>
              <h3 style={{ margin: 0 }}>Accessibility</h3>
              <button className="icon-btn" onClick={() => setA11yOpen(false)} aria-label="Close"><Icon name="close" /></button>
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

      <Dialog open={aboutOpen} onClose={() => setAboutOpen(false)} title="About this demo, privacy and consent">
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
