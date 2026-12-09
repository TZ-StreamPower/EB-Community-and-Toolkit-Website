import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Byline, Icon, Notice, relDate, VoiceButton } from '../components/ui';
import { categoryLabel, postTypeLabel } from '../data/labels';
import { useDemo } from '../store/demo';
import { PostCard } from './Community';

export default function PostDetail() {
  const { id } = useParams();
  const { posts, needs, addComment, reportPost, toast } = useDemo();
  const post = posts.find((p) => p.id === id);
  const [text, setText] = useState('');
  if (!post) return <div className="container empty"><h1>Post not found</h1><Link to="/community">Back to Community</Link></div>;
  const need = needs.find((n) => n.id === post.needId);
  return (
    <div className="container">
      <p className="breadcrumb" style={{ marginTop: 'var(--s6)' }}><Link to="/community">Community</Link> / {categoryLabel[post.category]}</p>
      <div className="with-rail" style={{ marginTop: 'var(--s4)' }}>
        <div className="stack">
          <PostCard post={post} />
          <section className="card flat">
            <h2 style={{ fontSize: 'var(--fs-xl)' }}>Comments ({post.comments.length})</h2>
            {post.comments.map((c) => (
              <div className="comment" key={c.id}><Byline id={c.authorId} date={relDate(c.createdAt)} /><p style={{ margin: '8px 0 0 48px' }}>{c.body}</p></div>
            ))}
            {post.comments.length === 0 && <p className="muted">No comments yet. Be the first to reply kindly.</p>}
            <form className="stack-sm" style={{ marginTop: 'var(--s4)' }} onSubmit={(e) => { e.preventDefault(); if (text.trim()) { addComment(post.id, text.trim()); setText(''); toast('Comment posted'); } }}>
              <label className="label bold small" htmlFor="reply">Your reply</label>
              <textarea id="reply" className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Share what has worked for you. Experience, not medical advice." />
              <div className="row between"><VoiceButton onText={(t) => setText((v) => `${v} ${t}`.trim())} /><button className="btn btn-primary" type="submit">Post reply</button></div>
            </form>
          </section>
        </div>
        <aside className="stack sticky">
          <div className="panel">
            <h4>About this post</h4>
            <dl className="kv"><dt>Type</dt><dd>{postTypeLabel[post.type]}</dd><dt>Visible to</dt><dd>{post.visibility === 'public' ? 'Everyone from the community' : 'Members only'}</dd><dt>Makers</dt><dd>{post.makerConsent ? 'Shared with approved makers' : 'Not shared (default)'}</dd></dl>
          </div>
          {need && (
            <div className="panel blue">
              <h4>On the Needs Board</h4>
              <p className="small">{post.displayName} chose to share this need with makers. Decisions stay with them.</p>
              <Link className="btn btn-blue btn-block" to={need.projectId ? `/co-create/projects/${need.projectId}` : '/co-create'}>{need.projectId ? 'Open project workspace' : 'View on Needs Board'} <Icon name="arrow" size={16} /></Link>
            </div>
          )}
          <Notice kind="safety" title="Experience, not medical advice">For wounds, pain or skin care, talk to your own care team. <Link to="/resources?type=professional">Find professional support</Link></Notice>
          <button className="btn btn-quiet btn-sm" onClick={() => { reportPost(post.id); toast('Reported to moderators (prototype). The post is hidden for you.'); }}><Icon name="flag" size={16} /> Report this post</button>
        </aside>
      </div>
    </div>
  );
}
