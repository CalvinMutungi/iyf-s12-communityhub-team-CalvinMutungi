import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { Button, Card } from '../components/shared';

export default function PostDetail({ posts, onVote }) {
  const { postId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const existingPost =
    location.state?.post ||
    posts.find((item) => String(item.id) === String(postId));

  const isNumericId = /^\d+$/.test(String(postId || ''));
  const { data: fetchedPost, loading, error, refetch } = useFetch(
    !existingPost && isNumericId
      ? `https://jsonplaceholder.typicode.com/posts/${postId}`
      : null
  );

  const post = existingPost
    ? { ...existingPost, votes: existingPost.votes ?? 0 }
    : fetchedPost
      ? {
          id: fetchedPost.id,
          author: `Member #${fetchedPost.userId}`,
          topic: 'General',
          title: fetchedPost.title,
          body: fetchedPost.body,
          date: 'JSONPlaceholder',
          votes: 0,
        }
      : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div>
        <Button variant="secondary" size="small" onClick={() => navigate(-1)}>
          &larr; Back
        </Button>
      </div>

      {loading && <p role="status">Loading post...</p>}

      {error && (
        <div className="panel">
          <p role="alert">Error loading post: {error}</p>
          <Button size="small" onClick={refetch}>
            Retry
          </Button>
        </div>
      )}

      {!loading && !error && !post && (
        <div className="panel">
          <p>Post not found.</p>
        </div>
      )}

      {post && (
        <Card title={post.title}>
          <p style={{ fontSize: '0.88rem', color: '#475569', marginBottom: '0.75rem' }}>
            <strong>{post.author}</strong> · {post.topic || 'General'}
            {post.date ? ` · ${post.date}` : ''}
          </p>
          <p style={{ lineHeight: 1.65, marginBottom: '1rem' }}>{post.body}</p>
          <Button size="small" variant="outline" onClick={() => onVote(post.id)}>
            Helpful ({post.votes ?? 0})
          </Button>
        </Card>
      )}
    </div>
  );
}
