import { useMemo, useState } from 'react';
import { sceneFor } from '../data/illustrations';
import { Link } from 'react-router-dom';
import { Avatar, Icon, Placeholder, ProtoTag, relDate } from '../components/ui';
import { categoryLabel, postTypeLabel } from '../data/labels';
import type { CommunityCategory, Post } from '../data/types';
import { useDemo } from '../store/demo';

const cats: (CommunityCategory | 'all')[] = ['all', 'daily', 'care', 'carers', 'school-work', 'art'];

/** A post with its actions. In the feed the comment box opens from the comment button.
    On the post page (`onComment`) the comment button opens the one reply box in the comments section instead. */
/** `asPage`: on the post's own page its title is the page's h1 (same look as the card's h3) and not a link to itself. */
export function PostCard({ post, onComment, commentOpen, asPage }: { post: Post; onComment?: () => void; commentOpen?: boolean; asPage?: boolean }) {
  const { addComment, toggleSave, toggleLikePost, toast } = useDemo();
  const liked = useDemo((s) => s.likedPostIds.includes(post.id));
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addComment(post.id, text.trim());
    setText('');
    setOpen(false);
    toast('Comment posted');
  };
  const label = post.type === 'need' || post.type === 'idea' ? postTypeLabel[post.type] : categoryLabel[post.category];
  const images = post.attachments?.length ?? (post.type === 'need' ? 1 : 0);
  const likes = post.saves + 9 + (liked ? 1 : 0);
  return (
    <article className="card">
      <div className="row between">
        <div className="byline">
          <Avatar id={post.authorId} name={post.displayName} />
          <span><b style={{ color: 'var(--ink)' }}>{post.displayName}</b> · {label} · {relDate(post.createdAt)}</span>
        </div>
        {post.needId && <Link to="/co-create" className="tag blue">Open for collaboration</Link>}
      </div>
      {asPage
        ? <h1 className="as-h3" style={{ marginTop: 'var(--s3)' }}>{post.title}</h1>
        : <h3 style={{ marginTop: 'var(--s3)' }}><Link to={`/community/${post.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>{post.title}</Link></h3>}
      <span className="tag green">{categoryLabel[post.category]}</span>
      <p style={{ marginTop: 'var(--s3)' }}>{post.body}</p>
      {images > 0 && (
        <div className="post-media">
          {Array.from({ length: Math.min(images, 3) }).map((_, i) => <Placeholder key={i} label="Shared community image" tone={i % 2 ? 'meadow' : 'sea'} src={i === 0 ? sceneFor(`${post.title} ${post.category}`) : sceneFor(`${post.title} ${post.category}`, true)} />)}
        </div>
      )}
      <div className="row between">
        <div className="post-actions">
          <button className="act" aria-expanded={onComment ? !!commentOpen : open} aria-controls={onComment ? 'reply' : `c-${post.id}`} onClick={() => (onComment ? onComment() : setOpen((v) => !v))}>
            <Icon name="comment" size={20} filled={onComment ? commentOpen : open} /> {post.comments.length}<span className="visually-hidden"> comments. Write a comment</span>
          </button>
          <button className="act heart" aria-pressed={liked} onClick={() => toggleLikePost(post.id)}>
            <Icon name="heart" size={20} filled={liked} /> {likes}<span className="visually-hidden"> likes{liked ? ', you like this' : ''}</span>
          </button>
          <button className="act" aria-pressed={!!post.saved} onClick={() => { toggleSave(post.id); toast(post.saved ? 'Removed from My space' : 'Saved to My space'); }}>
            <Icon name="bookmark" size={20} filled={!!post.saved} /> {post.saved ? 'Saved' : 'Save'}
          </button>
        </div>
        <button className="act" onClick={() => toast('Link to this post copied (prototype)')}><Icon name="share" size={20} /> Share</button>
      </div>
      {!onComment && open && (
        <form className="comment-box" onSubmit={send} style={{ marginTop: 'var(--s3)' }}>
          <label className="visually-hidden" htmlFor={`c-${post.id}`}>Write a comment</label>
          <input id={`c-${post.id}`} autoFocus placeholder="Write down your comment." value={text} onChange={(e) => setText(e.target.value)} />
          <button className="btn btn-primary btn-sm btn-pill" type="submit">Send</button>
        </form>
      )}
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
        <div className="sort-select">
          <label htmlFor="sort">Sort by</label>
          <select id="sort" className="input" value={sort} onChange={(e) => setSort(e.target.value as 'new' | 'popular')}>
            <option value="new">Newest first</option>
            <option value="popular">Most popular first</option>
          </select>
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
