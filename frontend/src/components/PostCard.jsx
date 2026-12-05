import { Link } from 'react-router-dom';

export default function PostCard({ post, onVote }) {
  return (
    <article className="panel feed-card">
      <div className="feed-meta">
        <span className="topic-tag">{post.topic || 'General'}</span>
        <span className="byline">
          <strong>{post.author}</strong>
          {post.date ? ` · ${post.date}` : ''}
        </span>
      </div>
      <h3 className="feed-title">
        <Link to={`/posts/${post.id}`} state={{ post }}>
          {post.title}
        </Link>
      </h3>
      <p className="feed-copy">{post.body}</p>
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <button type="button" className="btn-vote" onClick={() => onVote(post.id)}>
          Helpful ({post.votes ?? 0})
        </button>
        <Link to={`/posts/${post.id}`} state={{ post }}>
          Open post &rarr;
        </Link>
      </div>
    </article>
  );
}
