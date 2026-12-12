import { useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { resourceScene, sceneAlt, toolkitReview } from '../components/toolkit';
import { Avatar, Icon, Placeholder, ProtoTag, relDate } from '../components/ui';
import { activityLabel, categoryLabel, hubTypeLabel, resourceKicker, toolkitNo } from '../data/labels';
import { CURRENT_USER_ID, hub } from '../data/seed';
import { sceneUrl } from '../data/illustrations';
import { memberById, useDemo } from '../store/demo';

// "My space": everything the current user saved, liked, supports or works on, gathered from every section.
const tabs = [
  { id: 'saved', label: 'Saved' },
  { id: 'liked', label: 'Liked & supported' },
  { id: 'projects', label: 'Co-design projects' },
  { id: 'posts', label: 'My posts' },
] as const;
type Tab = (typeof tabs)[number]['id'];

function Group({ title, count, empty, children }: { title: string; count: number; empty: ReactNode; children: ReactNode }) {
  return (
    <section className="stack-sm" style={{ marginTop: 'var(--s5)' }}>
      <h2 style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'var(--fs-md)', margin: 0 }}>{title} <span className="muted">({count})</span></h2>
      {count > 0 ? <div className="stack-sm">{children}</div> : <div className="empty small">{empty}</div>}
    </section>
  );
}

function Item({ to, kicker, title, meta, img, action }: { to: string; kicker: string; title: string; meta: ReactNode; img?: { src?: string; label: string }; action?: ReactNode }) {
  return (
    <article className="card flat me-item">
      {img && <div className="thumb"><Placeholder label={img.label} src={img.src} ratio="1 / 1" /></div>}
      <div style={{ minWidth: 0 }}>
        <span className="kicker">{kicker}</span>
        <h3 style={{ margin: '2px 0 4px', fontSize: 'var(--fs-lg)' }}><Link to={to} style={{ color: 'inherit' }}>{title}</Link></h3>
        <p className="xs muted" style={{ margin: 0 }}>{meta}</p>
      </div>
      {action}
    </article>
  );
}

export default function MySpace() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('tab');
  const tab: Tab = tabs.some((t) => t.id === raw) ? (raw as Tab) : 'saved';
  const s = useDemo();
  const [focusTab, setFocusTab] = useState<Tab | null>(null);
  const me = memberById(CURRENT_USER_ID);

  const savedResources = s.resources.filter((r) => s.savedResourceIds.includes(r.id) && r.public);
  const savedHub = hub.filter((h) => s.savedHubIds.includes(h.id));
  const savedPosts = s.posts.filter((p) => p.saved && !p.reported);
  const likedPosts = s.posts.filter((p) => s.likedPostIds.includes(p.id));
  const supportedNeeds = s.needs.filter((n) => s.supportedNeedIds.includes(n.id));
  const projects = s.projects.filter((p) => p.members.some((m) => m.memberId === CURRENT_USER_ID));
  const myPosts = s.posts.filter((p) => p.authorId === CURRENT_USER_ID);
  const counts: Record<Tab, number> = {
    saved: savedResources.length + savedHub.length + savedPosts.length,
    liked: likedPosts.length + supportedNeeds.length,
    projects: projects.length,
    posts: myPosts.length,
  };
  const unsave = (label: string, fn: () => void) => (
    <button className="act" aria-pressed onClick={fn}><Icon name="bookmark" size={20} filled /> Saved<span className="visually-hidden"> {label}. Remove</span></button>
  );
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length].id;
    setParams({ tab: next }); setFocusTab(next);
    requestAnimationFrame(() => document.getElementById(`me-tab-${next}`)?.focus());
  };

  return (
    <div className="container">
      <header className="page-head">
        <div className="row" style={{ gap: 'var(--s4)' }}>
          <Avatar id={CURRENT_USER_ID} size="lg" />
          <div>
            <h1 style={{ margin: 0 }}>My space</h1>
            <p className="lede" style={{ margin: 0 }}>{me?.name} · {me?.location}. What you saved, liked and are making with others, in one place.</p>
          </div>
        </div>
      </header>

      <div className="page-tabs" role="tablist" aria-label="My space">
        {tabs.map((t, i) => (
          <button key={t.id} id={`me-tab-${t.id}`} role="tab" aria-selected={tab === t.id} aria-controls="me-panel" tabIndex={tab === t.id ? 0 : -1} onKeyDown={(e) => onKey(e, i)} onClick={() => setParams({ tab: t.id })}>
            {t.label} <span className="tk-count">{counts[t.id]}</span>
          </button>
        ))}
      </div>

      <div id="me-panel" role="tabpanel" aria-labelledby={`me-tab-${focusTab ?? tab}`} className="me-panel">
        {tab === 'saved' && (
          <>
            <Group title="Toolkit resources" count={savedResources.length} empty={<>Nothing saved yet. Use <b>Save</b> on a resource in the <Link to="/toolkit">Solutions Library</Link>.</>}>
              {savedResources.map((r) => <Item key={r.id} to={`/toolkit/${r.id}`} kicker={resourceKicker[r.type]} title={r.title} meta={`${toolkitNo(r.id)} · ${r.public!.version} · ${toolkitReview[r.public!.review]}`} img={{ src: sceneUrl(resourceScene(r)), label: sceneAlt[resourceScene(r)] ?? r.title }} action={unsave(r.title, () => s.toggleSaveResource(r.id))} />)}
            </Group>
            <Group title="Local support" count={savedHub.length} empty={<>Nothing saved yet. Save makers, organisations or services in <Link to="/resources">Resources</Link>.</>}>
              {savedHub.map((h) => <Item key={h.id} to={`/resources?type=${h.type}`} kicker={`${hubTypeLabel[h.type]} · Example listing`} title={h.name} meta={`${h.region}, ${h.country} · ${h.skills.join(', ')}`} action={unsave(h.name, () => s.toggleSaveHub(h.id))} />)}
            </Group>
            <Group title="Community posts" count={savedPosts.length} empty={<>Nothing saved yet. Use <b>Save</b> on a post in <Link to="/community">Community</Link>.</>}>
              {savedPosts.map((p) => <Item key={p.id} to={`/community/${p.id}`} kicker={categoryLabel[p.category]} title={p.title} meta={`${p.displayName} · ${relDate(p.createdAt)} · ${p.comments.length} comments`} action={unsave(p.title, () => s.toggleSave(p.id))} />)}
            </Group>
          </>
        )}
        {tab === 'liked' && (
          <>
            <Group title="Posts you liked" count={likedPosts.length} empty={<>No liked posts yet. Tap the heart on a post in <Link to="/community">Community</Link>.</>}>
              {likedPosts.map((p) => <Item key={p.id} to={`/community/${p.id}`} kicker={categoryLabel[p.category]} title={p.title} meta={`${p.displayName} · ${relDate(p.createdAt)}`} action={<button className="act heart" aria-pressed onClick={() => s.toggleLikePost(p.id)}><Icon name="heart" size={20} filled /> Liked<span className="visually-hidden"> {p.title}. Remove</span></button>} />)}
            </Group>
            <Group title="Needs you have too" count={supportedNeeds.length} empty={<>None yet. On the <Link to="/co-create">Needs Board</Link>, tap the heart on a need you share.</>}>
              {supportedNeeds.map((n) => <Item key={n.id} to={n.projectId ? `/co-create/projects/${n.projectId}` : '/co-create'} kicker={activityLabel[n.activity]} title={n.title} meta={`${n.supporters} support · shared by ${n.displayName}`} action={<button className="act heart" aria-pressed onClick={() => s.toggleSupportNeed(n.id)}><Icon name="heart" size={20} filled /> {n.supporters}<span className="visually-hidden"> {n.title}. Remove support</span></button>} />)}
            </Group>
          </>
        )}
        {tab === 'projects' && (
          <Group title="Projects you are part of" count={projects.length} empty={<>No projects yet. Join one from the <Link to="/co-create?board=ideas">Ideas Board</Link>.</>}>
            {projects.map((p) => {
              const role = p.members.find((m) => m.memberId === CURRENT_USER_ID)?.responsibility ?? '';
              const latest = p.concepts[p.concepts.length - 1];
              return <Item key={p.id} to={`/co-create/projects/${p.id}`} kicker={p.goalOwnerId === CURRENT_USER_ID ? 'You own the goal' : 'Member'} title={p.title} meta={`${role}${latest ? ` · latest concept v0.${p.concepts.length}` : ' · no concept yet'}`} action={<Link className="btn btn-blue btn-sm" to={`/co-create/projects/${p.id}`}>Open workspace</Link>} />;
            })}
          </Group>
        )}
        {tab === 'posts' && (
          <Group title="Posts and drafts" count={myPosts.length} empty={<>You have not posted yet. <Link to="/community/new">Create a post</Link>.</>}>
            {myPosts.map((p) => <Item key={p.id} to={`/community/${p.id}`} kicker={p.draft ? 'Draft · only you can see it' : categoryLabel[p.category]} title={p.title} meta={`${relDate(p.createdAt)} · ${p.makerConsent ? 'shared with approved makers' : 'not shared with makers'}`} />)}
          </Group>
        )}
      </div>
      <div style={{ marginTop: 'var(--s5)' }}><ProtoTag>Demo account. Saved items are kept in this browser.</ProtoTag></div>
    </div>
  );
}
