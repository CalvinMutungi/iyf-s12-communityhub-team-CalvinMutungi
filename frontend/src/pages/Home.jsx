import { Link } from 'react-router-dom';
import PostList from '../components/PostList';
import { Button } from '../components/shared';

export default function Home({ posts, loading, error, onRetry, onVote }) {
  const recentPosts = posts.slice(0, 5);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <section className="panel">
        <h1>Welcome to CommunityHub</h1>
        <p>
          Explore community discussions, search posts from the feed, or publish a new update.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/posts">
            <Button variant="primary">Browse All Posts</Button>
          </Link>
          <Link to="/create">
            <Button variant="outline">Create Post</Button>
          </Link>
        </div>
      </section>

      <section>
        <h2>Recent Posts</h2>
        {loading && !recentPosts.length && <p role="status">Loading recent posts...</p>}
        {error && !recentPosts.length && (
          <div className="panel">
            <p role="alert">Error loading posts: {error}</p>
            {onRetry && (
              <Button size="small" onClick={onRetry}>
                Retry
              </Button>
            )}
          </div>
        )}
        <PostList posts={recentPosts} onVote={onVote} />
      </section>
    </div>
  );
}
