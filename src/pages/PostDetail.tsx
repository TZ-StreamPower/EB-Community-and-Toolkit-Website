import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Byline, Icon, Notice, relDate, VoiceButton } from '../components/ui';
import { categoryLabel, postTypeLabel } from '../data/labels';
import { memberById, useDemo } from '../store/demo';
import { PostCard } from './Community';

// One reply box on the page. It opens from the comment button on the post, or from "Reply" on a comment,
// so the page never shows two comment fields at once.
export default function PostDetail() {
  const { id } = useParams();
  const { posts, needs, addComment, reportPost, toast, toggleLikeComment } = useDemo();
  const likedComments = useDemo((s) => s.likedCommentIds);
  const post = posts.find((p) => p.id === id);
  const [text, setText] = useState('');
  // null: closed. 'post': a comment on the post. Otherwise the id of the comment being answered.
  const [replyTo, setReplyTo] = useState<string | null>(null);
  if (!post) return <div className="container empty"><h1>Post not found</h1><Link to="/community">Back to Community</Link></div>;
  const need = needs.find((n) => n.id === post.needId);
  const toggleReply = (to: string) => {
    setReplyTo((v) => (v === to ? null : to));
    requestAnimationFrame(() => document.getElementById('reply')?.focus());
  };
  const answering = replyTo && replyTo !== 'post' ? post.comments.find((c) => c.id === replyTo) : undefined;
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const who = answering ? memberById(answering.authorId)?.name : undefined;
    addComment(post.id, who ? `@${who} ${text.trim()}` : text.trim());
    setText(''); setReplyTo(null);
    toast('Comment posted');
  };
  const form = (
    <form className="stack-sm reply-form" onSubmit={send}>
      <label className="label bold small" htmlFor="reply">{answering ? `Reply to ${memberById(answering.authorId)?.name}` : 'Your comment'}</label>
      <textarea id="reply" className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Share what has worked for you. Experience, not medical advice." />
      <div className="form-actions">
        <button type="button" className="btn btn-quiet" onClick={() => { setReplyTo(null); setText(''); }}>Cancel</button>
        <VoiceButton onText={(t) => setText((v) => `${v} ${t}`.trim())} />
        <button className="btn btn-primary" type="submit">Send</button>
      </div>
    </form>
  );
  return (
    <div className="container">
      <p className="breadcrumb" style={{ marginTop: 'var(--s6)' }}><Link to="/community">Community</Link> / {categoryLabel[post.category]}</p>
      <div className="with-rail" style={{ marginTop: 'var(--s4)' }}>
        <div className="stack">
          <PostCard post={post} asPage onComment={() => toggleReply('post')} commentOpen={replyTo === 'post'} />
          <section className="card flat" aria-labelledby="comments-h">
            <h2 id="comments-h" style={{ fontSize: 'var(--fs-xl)' }}>Comments ({post.comments.length})</h2>
            {replyTo === 'post' && form}
            {post.comments.map((c) => {
              const liked = likedComments.includes(c.id);
              return (
                <div className="comment" key={c.id}>
                  <Byline id={c.authorId} date={relDate(c.createdAt)} />
                  <p style={{ margin: '8px 0 0 48px' }}>{c.body}</p>
                  <div className="comment-actions">
                    <button className="act" aria-expanded={replyTo === c.id} onClick={() => toggleReply(c.id)}><Icon name="comment" size={18} filled={replyTo === c.id} /> Reply</button>
                    <button className="act heart" aria-pressed={liked} onClick={() => toggleLikeComment(c.id)}><Icon name="heart" size={18} filled={liked} /> {liked ? 'Liked' : 'Like'}</button>
                  </div>
                  {replyTo === c.id && <div style={{ marginLeft: 48 }}>{form}</div>}
                </div>
              );
            })}
            {post.comments.length === 0 && <p className="muted">No comments yet. Be the first to reply kindly.</p>}
            {replyTo === null && (
              <button className="btn btn-secondary" style={{ marginTop: 'var(--s4)' }} onClick={() => toggleReply('post')}><Icon name="comment" size={18} /> Write a comment</button>
            )}
          </section>
        </div>
        <aside className="stack sticky">
          <div className="panel">
            <h2 className="as-h4">About this post</h2>
            <dl className="kv"><dt>Type</dt><dd>{postTypeLabel[post.type]}</dd><dt>Visible to</dt><dd>{post.visibility === 'public' ? 'Everyone from the community' : 'Members only'}</dd><dt>Makers</dt><dd>{post.makerConsent ? 'Shared with approved makers' : 'Not shared (default)'}</dd></dl>
          </div>
          {need && (
            <div className="panel blue">
              <h2 className="as-h4">On the Needs Board</h2>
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
