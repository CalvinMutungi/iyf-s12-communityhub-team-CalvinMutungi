import { useState, useEffect, useMemo } from 'react';
import { Routes, Route, NavLink, Link, Outlet } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { useFetch } from './hooks/useFetch';
import Home from './pages/Home';
import Posts from './pages/Posts';
import PostDetail from './pages/PostDetail';
import CreatePostPage from './pages/CreatePostPage';
import About from './pages/About';
import './App.css';

const SEED_POSTS = [
  {
    id: 101,
    author: 'Calvin Mutungi',
    topic: 'Announcements',
    title: 'CommunityHub Week 9 Multi-Page Feed Live',
    body: 'Browse posts across routes, filter by topic or keyword, open any post detail view, or create a new post.',
    date: 'Dec 5, 2026',
    votes: 4,
  },
  {
    id: 102,
    author: 'Magdalene Wanyeki',
    topic: 'Resources',
    title: 'Backend & API Sync Notes',
    body: 'API routes and data models are taking shape alongside the React frontend pages.',
    date: 'Dec 5, 2026',
    votes: 6,
  },
];

function AppLayout({ postCount }) {
  return (
    <div className="page-shell">
      <Header postCount={postCount} />
      <nav
        aria-label="Primary pages"
        style={{
          display: 'flex',
          gap: '0.75rem',
          flexWrap: 'wrap',
          padding: '0.6rem 1.25rem',
          borderBottom: '1px solid #e2e8f0',
          backgroundColor: '#f8fafc',
        }}
      >
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/posts">Posts</NavLink>
        <NavLink to="/create">Create Post</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <main className="wrap workspace">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const {
    data: remoteData,
    loading,
    error,
    refetch,
  } = useFetch('https://jsonplaceholder.typicode.com/posts');

  const [posts, setPosts] = useState(SEED_POSTS);

  const normalizedRemotePosts = useMemo(() => {
    if (!Array.isArray(remoteData)) return [];
    return remoteData.slice(0, 12).map((item) => ({
      id: item.id,
      author: `Member #${item.userId}`,
      topic: 'General',
      title: item.title,
      body: item.body,
      date: 'API Feed',
      votes: 0,
    }));
  }, [remoteData]);

  useEffect(() => {
    if (!normalizedRemotePosts.length) return;
    setPosts((current) => {
      const existingIds = new Set(current.map((p) => String(p.id)));
      const fresh = normalizedRemotePosts.filter((p) => !existingIds.has(String(p.id)));
      return [...current, ...fresh];
    });
  }, [normalizedRemotePosts]);

  function handleCreatePost(entry) {
    setPosts((current) => [entry, ...current]);
  }

  function handleVote(postId) {
    setPosts((current) =>
      current.map((item) =>
        String(item.id) === String(postId)
          ? { ...item, votes: (item.votes ?? 0) + 1 }
          : item
      )
    );
  }

  return (
    <Routes>
      <Route path="/" element={<AppLayout postCount={posts.length} />}>
        <Route
          index
          element={
            <Home
              posts={posts}
              loading={loading}
              error={error}
              onRetry={refetch}
              onVote={handleVote}
            />
          }
        />
        <Route
          path="posts"
          element={
            <Posts
              posts={posts}
              loading={loading}
              error={error}
              onRetry={refetch}
              onVote={handleVote}
            />
          }
        />
        <Route
          path="posts/:postId"
          element={<PostDetail posts={posts} onVote={handleVote} />}
        />
        <Route
          path="create"
          element={<CreatePostPage onCreate={handleCreatePost} />}
        />
        <Route path="about" element={<About />} />
        <Route
          path="*"
          element={
            <div className="panel">
              <h1>Page Not Found</h1>
              <p>
                <Link to="/">Return to Home</Link>
              </p>
            </div>
          }
        />
      </Route>
    </Routes>
  );
}
