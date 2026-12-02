import { useState } from 'react';
import Header from './components/Header';
import CreatePost from './components/CreatePost';
import PostList from './components/PostList';
import Footer from './components/Footer';
import './App.css';

const SEED_POSTS = [
  {
    id: 1,
    author: 'Calvin Mutungi',
    topic: 'Announcements',
    title: 'CommunityHub Workspace Live for Testing',
    body: 'Shared feed components and post creation are wired up. Try publishing a test update or filtering by topic.',
    date: 'Nov 28, 2026',
    votes: 4,
  },
  {
    id: 2,
    author: 'Magdalene Wanyeki',
    topic: 'Resources',
    title: 'Group Study & Code Review Check-in',
    body: 'Drop any layout or component edge cases here so we can review pull requests cleanly before merging.',
    date: 'Nov 28, 2026',
    votes: 6,
  },
];

export default function App() {
  const [posts, setPosts] = useState(SEED_POSTS);
  const [selectedTopic, setSelectedTopic] = useState('All');

  function handleCreatePost(entry) {
    setPosts((current) => [entry, ...current]);
  }

  function handleVote(postId) {
    setPosts((current) =>
      current.map((item) =>
        item.id === postId ? { ...item, votes: item.votes + 1 } : item
      )
    );
  }

  const filteredPosts =
    selectedTopic === 'All'
      ? posts
      : posts.filter((item) => item.topic === selectedTopic);

  return (
    <div className="page-shell">
      <Header postCount={posts.length} />

      <main className="wrap workspace">
        <CreatePost onCreate={handleCreatePost} />

        <div className="topic-bar" role="group" aria-label="Filter posts by topic">
          {['All', 'General', 'Events', 'Resources', 'Announcements'].map((topic) => (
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

        <PostList posts={filteredPosts} onVote={handleVote} />
      </main>

      <Footer />
    </div>
  );
}
