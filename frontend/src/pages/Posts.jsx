import { useState, useMemo } from 'react';
import PostList from '../components/PostList';
import { Input, Button } from '../components/shared';

const TOPICS = ['All', 'General', 'Events', 'Resources', 'Announcements'];

export default function Posts({ posts, loading, error, onRetry, onVote }) {
  const [search, setSearch] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((item) => {
      const matchesTopic =
        selectedTopic === 'All' || (item.topic || 'General') === selectedTopic;
      const matchesQuery =
        !q ||
        (item.title && item.title.toLowerCase().includes(q)) ||
        (item.body && item.body.toLowerCase().includes(q)) ||
        (item.author && item.author.toLowerCase().includes(q));
      return matchesTopic && matchesQuery;
    });
  }, [posts, search, selectedTopic]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <h1>Community Posts</h1>

      <Input
        name="postSearch"
        label="Search posts"
        placeholder="Search by title, body, or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="topic-bar" role="group" aria-label="Filter posts by topic">
        {TOPICS.map((topic) => (
          <button
            key={topic}
            type="button"
            aria-pressed={selectedTopic === topic}
            className={`topic-btn ${selectedTopic === topic ? 'is-active' : ''}`}
            onClick={() => setSelectedTopic(topic)}
          >
            {topic}
          </button>
        ))}
      </div>

      {loading && <p role="status">Loading posts...</p>}

      {error && (
        <div className="panel">
          <p role="alert">Could not fetch posts: {error}</p>
          {onRetry && (
            <Button size="small" onClick={onRetry}>
              Try Again
            </Button>
          )}
        </div>
      )}

      <PostList posts={filteredPosts} onVote={onVote} />
    </div>
  );
}
