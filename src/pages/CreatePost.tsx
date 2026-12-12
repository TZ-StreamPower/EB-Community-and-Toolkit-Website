import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Dialog, Icon, Notice, VoiceButton } from '../components/ui';
import { categoryLabel, postTypeHint, postTypeLabel } from '../data/labels';
import type { CommunityCategory, Post, PostType, Visibility } from '../data/types';
import { useDemo } from '../store/demo';

const types: PostType[] = ['experience', 'ask', 'need', 'idea'];
const scopes = ['Post text', 'Activity and goal', 'Images I attached', 'My general location (country)'];

export default function CreatePost() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const { createPost, toast } = useDemo();
  const [type, setType] = useState<PostType>((params.get('type') as PostType) || 'experience');
  const [category, setCategory] = useState<CommunityCategory>(type === 'need' ? 'art' : 'daily');
  const [title, setTitle] = useState(type === 'need' ? 'I need help adapting my drawing tools.' : '');
  const [body, setBody] = useState(type === 'need' ? 'I want to continue drawing and choose how I use my tools. I am looking for ideas that feel comfortable for me.' : '');
  const [visibility, setVisibility] = useState<Visibility>('public');
  const [pseudo, setPseudo] = useState(true);
  const [makerConsent, setMakerConsent] = useState(false); // off by default
  const [scope, setScope] = useState<string[]>(['Post text', 'Activity and goal']);
  const [highRisk, setHighRisk] = useState(false);
  const [files, setFiles] = useState<string[]>([]);
  const [done, setDone] = useState<Post | null>(null);
  const [err, setErr] = useState('');

  const canCollab = type === 'need' || type === 'idea';
  const submit = (draft: boolean) => {
    if (!title.trim()) { setErr('Please give your post a title.'); document.getElementById('title')?.focus(); return; }
    setErr('');
    const post = createPost({
      type, category, title: title.trim(), body: body.trim(), displayName: pseudo ? 'Maya' : 'Maya R.', visibility,
      makerConsent: canCollab && makerConsent, consentScope: scope, highRisk, activity: category === 'art' ? 'drawing' : category === 'school-work' ? 'school' : 'home',
      attachments: files, draft,
    });
    if (draft) { toast('Draft saved. Only you can see it.'); return; }
    setDone(post);
  };

  return (
    <div className="container">
      <header className="page-head">
        <p className="breadcrumb"><Link to="/community">Community</Link> / Create a post</p>
        <h1>Create a post</h1>
        <p className="lede">Share in your own words. You choose who sees it, and whether makers can.</p>
      </header>
      <div className="create-form">
        <form className="stack" onSubmit={(e) => { e.preventDefault(); submit(false); }}>
          <fieldset className="card flat" style={{ margin: 0 }}>
            <legend className="visually-hidden">Post type</legend>
            <h2 className="num-step" style={{ fontSize: 'var(--fs-lg)' }}><span className="n" aria-hidden="true">1</span><span className="visually-hidden">Step 1:</span> What would you like to share?</h2>
            <div className="choice-grid">
              {types.map((t) => (
                <label className="choice" key={t}>
                  <input type="radio" name="type" checked={type === t} onChange={() => setType(t)} />
                  <span><b>{postTypeLabel[t]}</b><small>{postTypeHint[t]}</small></span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="card flat">
            <h2 className="num-step" style={{ fontSize: 'var(--fs-lg)' }}><span className="n" aria-hidden="true">2</span><span className="visually-hidden">Step 2:</span> <label htmlFor="title">Give your post a title</label></h2>
            <input id="title" className="input" value={title} onChange={(e) => setTitle(e.target.value)} aria-invalid={!!err} aria-describedby={err ? 'title-err' : undefined} />
            {err && <p id="title-err" className="small" style={{ color: 'var(--st-risk)', margin: '6px 0 0' }}>{err}</p>}
            <div className="field" style={{ marginTop: 'var(--s4)' }}>
              <label htmlFor="cat">Category</label>
              <select id="cat" className="input" value={category} onChange={(e) => setCategory(e.target.value as CommunityCategory)}>
                {Object.entries(categoryLabel).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
          </div>
          <div className="card flat">
            <h2 className="num-step" style={{ fontSize: 'var(--fs-lg)' }}><span className="n" aria-hidden="true">3</span><span className="visually-hidden">Step 3:</span> <label htmlFor="body">Tell us more</label></h2>
            <p className="small muted">What would you like to do? What is difficult now? What have you tried?</p>
            <textarea id="body" className="input" value={body} onChange={(e) => setBody(e.target.value)} placeholder="My goals and preferences…" />
            <div className="row" style={{ marginTop: 'var(--s3)' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setFiles((f) => [...f, `image-${f.length + 1}`]); toast('Image added (placeholder)'); }}><Icon name="upload" size={16} /> Add image</button>
              <VoiceButton onText={(t) => setBody((v) => `${v} ${t}`.trim())} />
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setFiles((f) => [...f, `file-${f.length + 1}`]); toast('File attached (placeholder)'); }}><Icon name="file" size={16} /> Attach file</button>
              {files.length > 0 && <span className="small muted">{files.length} attached</span>}
            </div>
          </div>
          <section className="card flat stack" aria-labelledby="privacy-h">
            <h2 id="privacy-h" className="num-step" style={{ fontSize: 'var(--fs-lg)' }}><span className="n" aria-hidden="true">4</span><span className="visually-hidden">Step 4:</span> Privacy settings</h2>
            <p className="small muted" style={{ marginTop: -8 }}>You choose who sees your post, and whether makers can.</p>
            <fieldset style={{ border: 0, padding: 0, margin: 0 }} className="stack-sm">
              <legend className="bold small">Who can see your post?</legend>
              <label className="radio"><input type="radio" name="vis" checked={visibility === 'circle'} onChange={() => setVisibility('circle')} /> Only friends</label>
              <label className="radio"><input type="radio" name="vis" checked={visibility === 'public'} onChange={() => setVisibility('public')} /> Everyone from the community</label>
            </fieldset>
            <fieldset style={{ border: 0, padding: 0, margin: 0 }} className="stack-sm">
              <legend className="bold small">What name will be displayed?</legend>
              <label className="radio"><input type="radio" name="name" checked={pseudo} onChange={() => setPseudo(true)} /> Use a pseudonym</label>
              <label className="radio"><input type="radio" name="name" checked={!pseudo} onChange={() => setPseudo(false)} /> Use your real name</label>
            </fieldset>
            <hr />
            <div className="stack-sm">
              <p className="bold small" style={{ margin: 0 }}>Permit maker collaboration?</p>
              <label className="switch">
                <input type="checkbox" checked={canCollab && makerConsent} disabled={!canCollab} onChange={(e) => setMakerConsent(e.target.checked)} />
                <span><b className="small">Share this need with approved makers</b><br /><span className="xs muted">Off by default. Only the information you choose will be shared. You decide whether to collaborate.</span></span>
              </label>
              {!canCollab && <p className="xs muted">Available for adaptation needs and design ideas.</p>}
              {canCollab && makerConsent && (
                <fieldset style={{ border: 0, padding: 0, margin: 'var(--s2) 0 0' }} className="stack-sm">
                  <legend className="xs bold">What makers can see</legend>
                  {scopes.map((s) => (
                    <label className="radio" key={s}><input type="checkbox" checked={scope.includes(s)} onChange={(e) => setScope((v) => e.target.checked ? [...v, s] : v.filter((x) => x !== s))} /> {s}</label>
                  ))}
                  <label className="radio" style={{ marginTop: 8 }}><input type="checkbox" checked={highRisk} onChange={(e) => setHighRisk(e.target.checked)} /> This involves skin contact, wounds or dressings</label>
                  {highRisk && <Notice kind="safety">DIY making will be paused until a professional has looked at it. Makers can still discuss ideas.</Notice>}
                </fieldset>
              )}
            </div>
          </section>
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => submit(true)}>Save draft</button>
            <button type="submit" className="btn btn-primary">Publish</button>
          </div>
        </form>
      </div>

      <Dialog open={!!done} onClose={() => nav(`/community/${done?.id}`)} title="Your post is live">
        {done?.needId ? (
          <div className="stack">
            <Notice kind="ok" title="Shared with approved makers">Your need is on the Needs Board with only the details you chose. Makers can offer help. You decide whether to collaborate.</Notice>
            <div className="row end"><Link className="btn btn-secondary" to={`/community/${done.id}`}>View post</Link><Link className="btn btn-primary" to="/co-create">Go to Needs Board</Link></div>
          </div>
        ) : (
          <div className="stack">
            <p>Thanks for sharing. {done && !done.makerConsent && 'It stays in Community. Makers cannot see it unless you switch on collaboration later.'}</p>
            <div className="row end"><Link className="btn btn-primary" to={`/community/${done?.id}`}>View post</Link></div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
