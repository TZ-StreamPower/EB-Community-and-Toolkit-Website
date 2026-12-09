import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, Icon, Placeholder, ProtoTag, relDate } from '../components/ui';
import type { Art } from '../components/lineart';
import { categoryLabel, postTypeLabel } from '../data/labels';
import type { CommunityCategory, Post } from '../data/types';
import { useDemo } from '../store/demo';

const cats: (CommunityCategory | 'all')[] = ['all', 'daily', 'care', 'carers', 'school-work', 'art'];

export function PostCard({ post }: { post: Post }) {
  const { addComment, toggleSave, toast } = useDemo();
  const [text, setText] = useState('');
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addComment(post.id, text.trim());
    setText('');
    toast('Comment posted');
  };
  const label = post.type === 'need' || post.type === 'idea' ? postTypeLabel[post.type] : categoryLabel[post.category];
  const images = post.attachments?.length ?? (post.type === 'need' ? 1 : 0);
  return (
    <article className="card">
      <div className="row between">
        <div className="byline">
          <Avatar id={post.authorId} name={post.displayName} />
          <span><b style={{ color: 'var(--ink)' }}>{post.displayName}</b> · {label} · {relDate(post.createdAt)}</span>
        </div>
        {post.needId && <Link to="/co-create" className="tag blue">Open for collaboration</Link>}
      </div>
      <h3 style={{ marginTop: 'var(--s3)' }}><Link to={`/community/${post.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>{post.title}</Link></h3>
      <span className="tag green">{categoryLabel[post.category]}</span>
      <p style={{ marginTop: 'var(--s3)' }}>{post.body}</p>
      {images > 0 && (
        <div className="post-media">
          {Array.from({ length: Math.min(images, 3) }).map((_, i) => <Placeholder key={i} label="Shared community image" art={((({ art: ['sketchbook', 'pencils', 'plant'], care: ['bandage', 'jars', 'hands'], daily: ['teapot', 'bowl', 'desk'], carers: ['hands', 'teapot', 'bowl'], 'school-work': ['desk', 'sketchbook', 'chat'] } as Record<string, Art[]>)[post.category]) ?? ['bowl', 'plant', 'teapot'])[i % 3]} />)}
        </div>
      )}
      <div className="row between">
        <div className="post-actions">
          <Link to={`/community/${post.id}`} className="btn btn-quiet btn-sm"><Icon name="comment" size={16} /> {post.comments.length}<span className="visually-hidden"> comments</span></Link>
          <button className="btn btn-quiet btn-sm" onClick={() => toast('Thanks for the support (prototype)')}><Icon name="heart" size={16} /> {post.saves + 9}<span className="visually-hidden"> likes</span></button>
          <button className="btn btn-quiet btn-sm" aria-pressed={!!post.saved} onClick={() => toggleSave(post.id)}><Icon name="bookmark" size={16} /> {post.saved ? 'Saved' : 'Save'}</button>
        </div>
        <button className="btn btn-quiet btn-sm" onClick={() => toast('Shared link copied (prototype)')}>Share</button>
      </div>
      <form className="comment-box" onSubmit={send} style={{ marginTop: 'var(--s3)' }}>
        <label className="visually-hidden" htmlFor={`c-${post.id}`}>Write a comment</label>
        <input id={`c-${post.id}`} placeholder="Write down your comment." value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn btn-primary btn-sm btn-pill" type="submit">Send</button>
      </form>
    </article>
  );
}

export default function Community() {
  const posts = useDemo((s) => s.posts);
  const [cat, setCat] = useState<CommunityCategory | 'all'>('all');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<'new' | 'popular'>('new');
  const list = useMemo(() => posts
    .filter((p) => !p.draft && !p.reported)
    .filter((p) => cat === 'all' || p.category === cat)
    .filter((p) => !q || `${p.title} ${p.body}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => sort === 'new' ? b.createdAt.localeCompare(a.createdAt) : b.saves - a.saves), [posts, cat, q, sort]);

  return (
    <div className="container">
      <header className="page-head">
        <h1>A place for all of you.</h1>
        <p className="lede">Everyday experiences, creative interests and peer support.</p>
      </header>
      <div className="row" style={{ marginBottom: 'var(--s5)' }}>
        <div className="search" style={{ flex: '1 1 380px' }}>
          <Icon name="search" />
          <label className="visually-hidden" htmlFor="cq">Search community</label>
          <input id="cq" className="input" placeholder="Search community stories and conversations" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="seg" role="group" aria-label="Sort posts">
          <button aria-pressed={sort === 'new'} onClick={() => setSort('new')}>Newest first</button>
          <button aria-pressed={sort === 'popular'} onClick={() => setSort('popular')}>Most popular first</button>
        </div>
      </div>
      <div className="with-aside">
        <nav aria-label="Categories" className="panel sticky" style={{ padding: 'var(--s3)' }}>
          <ul className="side-list">
            {cats.map((c) => (
              <li key={c}><button aria-pressed={cat === c} onClick={() => setCat(c)}>{c === 'all' ? 'All posts' : categoryLabel[c]}</button></li>
            ))}
          </ul>
        </nav>
        <div className="stack">
          <div className="card" style={{ background: 'var(--grad-shore)' }}>
            <div className="row between">
              <div>
                <h2 style={{ fontSize: 'var(--fs-xl)', marginBottom: 4 }}>Is there anything on your mind?</h2>
                <p className="muted" style={{ margin: 0 }}>Share an experience, ask a question, or just say hello to your peers from this community.</p>
              </div>
              <Link to="/community/new" className="btn btn-primary"><Icon name="plus" size={18} /> Create a post</Link>
            </div>
          </div>
          <div className="row between"><span className="small muted">{list.length} posts</span><ProtoTag /></div>
          {list.map((p) => <PostCard key={p.id} post={p} />)}
          {list.length === 0 && <div className="empty">No posts match. Try another category.</div>}
        </div>
      </div>
    </div>
  );
}
