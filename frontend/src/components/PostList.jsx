import PostCard from './PostCard';

export default function PostList({ posts, onVote }) {
  if (!posts.length) {
    return (
      <div className="panel empty-msg">
        <p>No posts match this topic yet.</p>
      </div>
    );
  }

  return (
    <section className="feed-stack">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onVote={onVote} />
      ))}
    </section>
  );
}
