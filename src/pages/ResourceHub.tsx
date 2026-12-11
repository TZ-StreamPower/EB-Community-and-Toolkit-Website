import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Icon, Notice, Placeholder, ProtoTag } from '../components/ui';
import { hubTypeLabel } from '../data/labels';
import { hub } from '../data/seed';
import type { HubType } from '../data/types';
import { sceneUrl, type Scene } from '../data/illustrations';

const types: (HubType | 'all')[] = ['all', 'maker', 'organisation', 'supplier', 'professional'];
const singular: Record<HubType, string> = { maker: 'Local maker', organisation: 'EB organisation', supplier: 'Material supplier', professional: 'Professional support' };
const countries = [...new Set(hub.map((h) => h.country))];

export default function ResourceHub() {
  const [params, setParams] = useSearchParams();
  const type = (params.get('type') as HubType | null) ?? 'all';
  // A link from another page can carry a search and a country (for example "Find a local maker" on a toolkit).
  const [country, setCountry] = useState(params.get('country') ?? '');
  const [q, setQ] = useState(params.get('q') ?? '');
  const [applied, setApplied] = useState({ country: params.get('country') ?? '', q: params.get('q') ?? '' });
  const list = useMemo(() => hub
    .filter((h) => type === 'all' || h.type === type)
    .filter((h) => !applied.country || h.country === applied.country)
    .filter((h) => !applied.q || `${h.name} ${h.skills.join(' ')} ${h.scope}`.toLowerCase().includes(applied.q.toLowerCase())), [type, applied]);
  const [selId, setSelId] = useState<string | null>(null);
  const sel = list.find((h) => h.id === selId) ?? list[0];

  return (
    <div className="container">
      <header className="page-head">
        <h1>Global knowledge, local support.</h1>
        <p className="lede">Find people, organisations and practical resources close to you.</p>
      </header>
      <form className="card flat" style={{ background: 'var(--grad-shore)' }} onSubmit={(e) => { e.preventDefault(); setApplied({ country, q }); }}>
        <div className="grid-3" style={{ gridTemplateColumns: '1fr 1.5fr auto', alignItems: 'end', gap: 'var(--s4)' }}>
          <div className="field"><label htmlFor="country">Country or region</label>
            <select id="country" className="input" value={country} onChange={(e) => setCountry(e.target.value)}><option value="">Choose country or region</option>{countries.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div className="field"><label htmlFor="what">What support are you looking for?</label><input id="what" className="input" placeholder="Skills, organisation or material" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <button className="btn btn-primary" type="submit"><Icon name="search" size={16} /> Find support</button>
        </div>
      </form>
      <div className="chips" style={{ margin: 'var(--s5) 0' }}>
        {types.map((t) => <button key={t} className="chip" aria-pressed={type === t} onClick={() => setParams(t === 'all' ? {} : { type: t })}>{t === 'all' ? 'All resources' : hubTypeLabel[t]}</button>)}
      </div>
      {type === 'professional' && <div style={{ marginBottom: 'var(--s4)' }}><Notice kind="safety" title="Medical questions">Contact your local EB specialist or healthcare service for medical advice. These listings are placeholders.</Notice></div>}
      <div className="section-head"><h2>Support near you</h2><ProtoTag>Example listings</ProtoTag></div>
      <div className="with-rail" style={{ gridTemplateColumns: 'minmax(0,1fr) 380px' }}>
        <div className="stack">
          {list.map((h, i) => (
            <article key={h.id} className={`card flat listing ${sel?.id === h.id ? 'selected' : ''}`}>
              <Placeholder label={h.name} tone={(['sea', 'meadow', 'sand'] as const)[i % 3]} src={sceneUrl(({ maker: i % 2 ? 'rampAlt' : 'ramp', organisation: 'sofaChat', supplier: 'kit', professional: 'videoCall' } as Record<string, Scene>)[h.type] ?? 'ramp')} />
              <div>
                <span className="kicker">{singular[h.type]} · Example listing</span>
                <h3 style={{ margin: '4px 0' }}>{h.name}</h3>
                <p className="small muted" style={{ margin: 0 }}>{h.scope}</p>
                <p className="xs" style={{ margin: '6px 0' }}>{h.region}, {h.country} · {h.skills.join(', ')}</p>
                <button className="btn btn-secondary btn-sm" onClick={() => setSelId(h.id)} aria-pressed={sel?.id === h.id}>View {h.type === 'maker' ? 'maker profile' : h.type === 'supplier' ? 'supplier details' : 'organisation profile'}</button>
              </div>
            </article>
          ))}
          {list.length === 0 && <div className="empty">No listings match. Try another country or type.</div>}
        </div>
        {sel && (
          <aside className="panel sticky stack" aria-label="Listing details">
            <Placeholder label={`Step-free access preview for ${sel.name}`} src={sceneUrl('rampAlt')} ratio="16 / 9" />
            <div><h3 style={{ margin: 0 }}>{sel.name}</h3><p className="xs muted">{singular[sel.type]} · Example listing</p></div>
            <dl className="kv"><dt>Skills</dt><dd>{sel.skills.join(', ')}</dd><dt>Area</dt><dd>{sel.region}, {sel.country}</dd><dt>Contact</dt><dd>{sel.contact}</dd><dt>Access</dt><dd>{sel.access.join(' · ')}</dd></dl>
            <Notice kind="proto">Fictional listing. Contact details are placeholders and do not reach anyone.</Notice>
          </aside>
        )}
      </div>
      <section className="band-deep" style={{ marginTop: 'var(--s7)' }}>
        <div className="row between">
          <div style={{ maxWidth: '60ch' }}>
            <h2>Looking for professional support?</h2>
            <p className="muted" style={{ margin: 0 }}>Contact your local EB specialist or appropriate healthcare service for medical advice. This directory helps you find a suitable route to support.</p>
          </div>
          <button className="btn btn-secondary" onClick={() => setParams({ type: 'professional' })}>Explore specialist services</button>
        </div>
      </section>
    </div>
  );
}
