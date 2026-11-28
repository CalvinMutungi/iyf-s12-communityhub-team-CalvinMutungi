export default function PostCard({ post, onVote }) {
  return (
    <article className="panel feed-card">
      <div className="feed-meta">
        <span className="topic-tag">{post.topic}</span>
        <span className="byline">
          <strong>{post.author}</strong> &middot; {post.date}
        </span>
      </div>
      <h3 className="feed-title">{post.title}</h3>
      <p className="feed-copy">{post.body}</p>
      <button type="button" className="btn-vote" onClick={() => onVote(post.id)}>
        Helpful ({post.votes})
      </button>
    </article>
  );
}
