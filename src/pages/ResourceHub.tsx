import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { sceneAlt } from '../components/toolkit';
import { toolkitNo } from '../data/labels';
import { Icon, Notice, Placeholder, ProtoTag } from '../components/ui';
import { hubTypeLabel } from '../data/labels';
import { hub } from '../data/seed';
import type { HubEntry, HubType } from '../data/types';
import { sceneUrl, type Scene } from '../data/illustrations';
import { useDemo } from '../store/demo';

const types: (HubType | 'all')[] = ['all', 'maker', 'organisation', 'supplier', 'professional'];
const singular: Record<HubType, string> = { maker: 'Local maker', organisation: 'EB organisation', supplier: 'Material supplier', professional: 'Professional support' };
const profileWord: Record<HubType, string> = { maker: 'maker profile', organisation: 'organisation profile', supplier: 'supplier details', professional: 'service details' };
const countries = [...new Set(hub.map((h) => h.country))];
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

// Pictures follow the shared plan: makers ramp-entrance, organisations sofa-chat, suppliers share-kit, professional
// support codesign-video-call. A listing keeps the same picture wherever it appears and whatever the filter is.
const sceneByType: Record<HubType, Scene> = { maker: 'ramp', organisation: 'sofaChat', supplier: 'kit', professional: 'videoCall' };
const sceneByListing: Partial<Record<string, Scene>> = { 'h-2': 'rampAlt', 'h-6': 'sofaChatAlt' };
const sceneOf = (h: HubEntry): Scene => sceneByListing[h.id] ?? sceneByType[h.type];
// The details panel shows the step-free access picture only for a listing that says it has step-free entry.
const stepFree = (h: HubEntry) => h.access.some((a) => /step-free/i.test(a));

interface Search { type: HubType | 'all'; country: string; q: string }
const matches = (h: HubEntry, f: Search) => {
  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  const text = `${h.name} ${h.skills.join(' ')} ${h.scope} ${h.region} ${singular[h.type]}`.toLowerCase();
  return (f.type === 'all' || h.type === f.type) && (!f.country || h.country === f.country) && words.every((w) => text.includes(w));
};

export default function ResourceHub() {
  const [params, setParams] = useSearchParams();
  const savedHub = useDemo((s) => s.savedHubIds);
  const toggleSaveHub = useDemo((s) => s.toggleSaveHub);
  const toast = useDemo((s) => s.toast);
  const saveBtn = (h: HubEntry, withName = false) => {
    const on = savedHub.includes(h.id);
    return (
      <button className="act" aria-pressed={on} onClick={() => { toggleSaveHub(h.id); toast(on ? `Removed “${h.name}” from My space` : `Saved “${h.name}” to My space`); }}>
        <Icon name="bookmark" size={20} filled={on} /> {on ? 'Saved' : 'Save'}{withName && <span className="visually-hidden"> {h.name}</span>}
      </button>
    );
  };
  // The address holds the search (type, country, text), so a link from another page, such as "Find a local maker"
  // on a toolkit record, opens exactly that view, and the Back button returns to the previous search.
  const rawType = params.get('type') as HubType | null;
  const type: HubType | 'all' = rawType && types.includes(rawType) ? rawType : 'all';
  const appliedCountry = params.get('country') ?? '';
  const appliedQ = params.get('q') ?? '';
  const applied = useMemo<Search>(() => ({ type, country: appliedCountry, q: appliedQ }), [type, appliedCountry, appliedQ]);
  // The two form fields are a draft of the next search. They follow the address when it changes.
  const [country, setCountry] = useState(appliedCountry);
  const [q, setQ] = useState(appliedQ);
  useEffect(() => { setCountry(appliedCountry); setQ(appliedQ); }, [appliedCountry, appliedQ]);
  // A search opened from a toolkit record carries that record (public id and version only). It stays attached while
  // the region, type or skill change, and it is dropped only with "Search without this design".
  const resources = useDemo((s) => s.resources);
  const forId = params.get('for');
  const forVersion = params.get('v');
  const design = forId ? resources.find((r) => r.id === forId && r.public) : undefined;
  const stale = !!design && !!forVersion && forVersion !== design.public!.version;
  const keepFor = (out: Record<string, string>) => { if (design) { out.for = design.id; out.v = design.public!.version; } return out; };
  const go = (next: Partial<Search>) => {
    const v = { ...applied, ...next };
    const out: Record<string, string> = keepFor({});
    if (v.type !== 'all') out.type = v.type;
    if (v.country) out.country = v.country;
    if (v.q.trim()) out.q = v.q.trim();
    setParams(out);
  };
  const count = (next: Partial<Search>) => hub.filter((h) => matches(h, { ...applied, ...next })).length;

  const list = useMemo(() => hub.filter((h) => matches(h, applied)), [applied]);
  const [selId, setSelId] = useState<string | null>(null);
  const sel = list.find((h) => h.id === selId) ?? list[0];
  const rail = useRef<HTMLElement>(null);
  const results = useRef<HTMLHeadingElement>(null);
  const select = (h: HubEntry) => {
    setSelId(h.id);
    // On a narrow screen the details sit below the list: bring them into view.
    requestAnimationFrame(() => {
      const el = rail.current;
      if (el && el.getBoundingClientRect().top > window.innerHeight - 120) el.scrollIntoView({ block: 'start' });
    });
  };
  // The clear buttons disappear with the search. Focus moves to the results heading instead of being dropped.
  const clearSearch = () => {
    setParams(keepFor(design ? { type: 'maker' } : {}));
    requestAnimationFrame(() => results.current?.focus({ preventScroll: true }));
  };
  const showProfessional = () => {
    go({ type: 'professional', q: '' });
    requestAnimationFrame(() => { results.current?.scrollIntoView({ block: 'center' }); results.current?.focus({ preventScroll: true }); });
  };

  const filterWords = [type === 'all' ? '' : hubTypeLabel[type], appliedCountry, appliedQ ? `“${appliedQ}”` : ''].filter(Boolean);
  const railScene: Scene | undefined = sel && (stepFree(sel) ? 'rampAlt' : sceneOf(sel));

  return (
    <div className="container">
      <header className="page-head">
        <h1>Global knowledge, local support.</h1>
        <p className="lede">Find people, organisations and practical resources close to you.</p>
      </header>
      {forId && (
        <div className="card flat tk-for" role="region" aria-label="Design this search is for">
          {design ? (
            <>
              <p style={{ margin: 0 }}><b>Finding help for {design.title} · {design.public!.version}</b> <span className="xs muted">({toolkitNo(design.id)}, public record)</span></p>
              {stale && <p className="small" style={{ margin: 0 }}>The link was for {forVersion}. The current public record is {design.public!.version}, so makers see that one.</p>}
              <p className="small muted" style={{ margin: 0 }}>Browsing sends nothing and contacts no one. {appliedCountry ? `Showing ${appliedCountry} only.` : 'No region chosen yet, so this list covers all countries. Choose one below to see who is near you.'}</p>
              <div className="row">
                <Link className="btn btn-secondary btn-sm" to={`/toolkit/${design.id}?tab=adapt`}><Icon name="back" size={14} /> Back to this design</Link>
                <button className="btn btn-quiet btn-sm" onClick={() => { const p = new URLSearchParams(params); p.delete('for'); p.delete('v'); setParams(p); }}>Search without this design</button>
              </div>
            </>
          ) : (
            <p className="small" style={{ margin: 0 }}>The design in this link is not public, so the search is shown without it. <Link to="/toolkit">Find it in the library</Link></p>
          )}
        </div>
      )}
      <form className="card flat" style={{ background: 'var(--grad-shore)' }} onSubmit={(e) => { e.preventDefault(); go({ country, q }); }}>
        <div className="grid-3 tk-hub-search">
          <div className="field"><label htmlFor="country">Country or region</label>
            <select id="country" className="input" value={country} onChange={(e) => setCountry(e.target.value)}><option value="">All countries and regions</option>{countries.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div className="field"><label htmlFor="what">What support are you looking for?</label><input id="what" className="input" placeholder="Skills, organisation or material" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <button className="btn btn-primary" type="submit"><Icon name="search" size={16} /> Find support</button>
        </div>
      </form>
      <div className="chips" style={{ margin: 'var(--s5) 0' }} role="group" aria-label="Type of support">
        {types.map((t) => <button key={t} className="chip" aria-pressed={type === t} onClick={() => go({ type: t })}>{t === 'all' ? 'All resources' : hubTypeLabel[t]}</button>)}
      </div>
      {/* Always in the page, so the notice is announced when it appears. It does not depend on the results:
          it is shown for "Professional support" whatever the country, the search or the number of listings. */}
      <div aria-live="polite">
        {type === 'professional' && (
          <div style={{ marginBottom: 'var(--s4)' }}>
            <Notice kind="safety" title="Medical questions go to your own care team">
              Contact your local EB specialist or healthcare service for medical advice. This directory cannot give it, and the listings here are placeholders, not real services.
            </Notice>
          </div>
        )}
      </div>
      <div className="section-head"><h2 id="hub-results" tabIndex={-1} ref={results}>{appliedCountry ? `Support in ${appliedCountry}` : 'Support in all regions'}</h2><ProtoTag>Example listings</ProtoTag></div>
      <p className="small muted" role="status" style={{ margin: '0 0 var(--s4)' }}>
        {plural(list.length, 'listing')}{filterWords.length > 0 ? ` for ${filterWords.join(' · ')}` : ' in all countries'}.
        {filterWords.length > 0 && <> <button className="tk-linkbtn" onClick={clearSearch}>Clear the search</button></>}
      </p>
      <div className="with-rail tk-hub-layout">
        <div className="stack">
          {list.map((h, i) => (
            // The whole card shows the listing in the details panel. The title button is the keyboard route to the same action.
            <article key={h.id} className={`card flat listing pickable ${sel?.id === h.id ? 'selected' : ''}`} onClick={(e) => { if (!(e.target as HTMLElement).closest('a, button')) select(h); }}>
              <Placeholder label={sceneAlt[sceneOf(h)] ?? h.name} tone={(['sea', 'meadow', 'sand'] as const)[i % 3]} src={sceneUrl(sceneOf(h))} />
              <div>
                <span className="kicker">{singular[h.type]} · Example listing</span>
                <h3 style={{ margin: '4px 0' }}><button className="tk-titlebtn" onClick={() => select(h)} aria-pressed={sel?.id === h.id}>{h.name}<span className="visually-hidden">: show {profileWord[h.type]}</span></button></h3>
                <p className="small muted" style={{ margin: 0 }}>{h.scope}</p>
                <p className="xs" style={{ margin: '6px 0' }}>{h.region}, {h.country} · {h.skills.join(', ')}</p>
                {h.type === 'professional' && <p className="xs bold tk-hub-safety"><Icon name="alert" size={14} /> Not medical advice. Ask your own care team first.</p>}
                <div style={{ marginLeft: -12 }}>{saveBtn(h, true)}</div>
              </div>
            </article>
          ))}
          {list.length === 0 && (
            <div className="empty tk-empty">
              <h3>No {type === 'all' ? 'listings' : hubTypeLabel[type].toLowerCase().replace('eb ', 'EB ')}{appliedCountry ? ` in ${appliedCountry}` : ''}{appliedQ ? ` for “${appliedQ}”` : ''} yet</h3>
              <p>These are example listings, so many places are still empty. Widen the search, or ask the community who they work with.</p>
              {/* Only ways out that lead somewhere: each button says how many listings it shows. */}
              <div className="row">
                {appliedCountry && count({ country: '' }) > 0 && <button className="btn btn-secondary" onClick={() => go({ country: '' })}>All countries ({count({ country: '' })})</button>}
                {appliedQ && count({ q: '' }) > 0 && <button className="btn btn-secondary" onClick={() => go({ q: '' })}>Without “{appliedQ}” ({count({ q: '' })})</button>}
                {type !== 'all' && count({ type: 'all' }) > 0 && <button className="btn btn-secondary" onClick={() => go({ type: 'all' })}>All resource types ({count({ type: 'all' })})</button>}
                {filterWords.length > 1 && <button className="btn btn-secondary" onClick={clearSearch}>{design ? `All makers (${count({ type: 'maker', country: '', q: '' })})` : `Clear the whole search (${hub.length})`}</button>}
                {design && <Link className="btn btn-secondary" to={`/toolkit/${design.id}?tab=adapt`}>Back to this design</Link>}
                <Link className="btn btn-primary" to="/community">Ask the community</Link>
              </div>
            </div>
          )}
        </div>
        <aside className="panel sticky stack" aria-label="Listing details" ref={rail}>
          {sel && railScene ? (
            <>
              <Placeholder label={stepFree(sel) ? 'Illustration of step-free entry: a wheelchair user on a ramp beside the building.' : sceneAlt[railScene] ?? sel.name} src={sceneUrl(railScene)} ratio="16 / 9" />
              {stepFree(sel) && <p className="xs muted" style={{ margin: 0 }}>Access preview: step-free entry. An illustration, not a photo of the place.</p>}
              <div className="row between" style={{ alignItems: 'flex-start' }}><div><h3 style={{ margin: 0 }}>{sel.name}</h3><p className="xs muted">{singular[sel.type]} · Example listing</p></div>{saveBtn(sel)}</div>
              <p className="visually-hidden" role="status">Details shown for {sel.name}.</p>
              <dl className="kv"><dt>Skills</dt><dd>{sel.skills.join(', ')}</dd><dt>Area</dt><dd>{sel.region}, {sel.country}</dd><dt>Contact</dt><dd>{sel.contact}</dd><dt>Access</dt><dd>{sel.access.join(' · ')}</dd></dl>
              {sel.type === 'professional' && <Notice kind="safety" title="Not medical advice">Talk to your own care team before you act on anything in this directory.</Notice>}
              <Notice kind="proto">Fictional listing. Contact details are placeholders and do not reach anyone.</Notice>
            </>
          ) : (
            <div><h3 style={{ margin: 0 }}>Nothing is selected</h3><p className="small muted" style={{ margin: '4px 0 0' }}>When listings are shown, choose one to see its skills, area, contact route and access details here.</p></div>
          )}
        </aside>
      </div>
      <section className="band-deep" style={{ marginTop: 'var(--s7)' }}>
        <div className="row between">
          <div style={{ maxWidth: '60ch' }}>
            <h2>Looking for professional support?</h2>
            <p className="muted" style={{ margin: 0 }}>Contact your local EB specialist or appropriate healthcare service for medical advice. This directory helps you find a suitable route to support.</p>
          </div>
          <button className="btn btn-secondary" onClick={showProfessional}>Explore specialist services</button>
        </div>
      </section>
    </div>
  );
}
