import { useState, useEffect, useCallback } from 'react';
import { Routes, Route, NavLink, Link, Outlet } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Posts from './pages/Posts';
import PostDetail from './pages/PostDetail';
import CreatePostPage from './pages/CreatePostPage';
import About from './pages/About';
import {
  fetchPostsWithFallback,
  createPostRequest,
  likePostRequest,
} from './services/postsApi';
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
    source: 'seed',
  },
  {
    id: 102,
    author: 'Magdalene Wanyeki',
    topic: 'Resources',
    title: 'Backend & API Sync Notes',
    body: 'API routes and data models are taking shape alongside the React frontend pages.',
    date: 'Dec 5, 2026',
    votes: 6,
    source: 'seed',
  },
];

function AppLayout({ postCount, apiMode }) {
  return (
    <div className="page-shell">
      <Header postCount={postCount} />
      <nav
        aria-label="Primary pages"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          flexWrap: 'wrap',
          padding: '0.6rem 1.25rem',
          borderBottom: '1px solid #e2e8f0',
          backgroundColor: '#f8fafc',
        }}
      >
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/posts">Posts</NavLink>
          <NavLink to="/create">Create Post</NavLink>
          <NavLink to="/about">About</NavLink>
        </div>
        <span style={{ fontSize: '0.8rem', color: '#475569' }}>
          Feed source: <strong>{apiMode}</strong>
        </span>
      </nav>
      <main className="wrap workspace">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const [posts, setPosts] = useState(SEED_POSTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [apiMode, setApiMode] = useState('fallback');
  const [reloadCounter, setReloadCounter] = useState(0);

  const retryLoad = useCallback(() => {
    setReloadCounter((n) => n + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const { posts: fetched, mode } = await fetchPostsWithFallback(controller.signal);
        if (!controller.signal.aborted) {
          setApiMode(mode);
          setPosts((current) => {
            const preservedLocal = current.filter(
              (p) => p.source === 'seed' || String(p.id).startsWith('local-')
            );
            const existingIds = new Set(preservedLocal.map((p) => String(p.id)));
            const uniqueFetched = fetched.filter((p) => !existingIds.has(String(p.id)));
            return [...preservedLocal, ...uniqueFetched];
          });
        }
      } catch (err) {
        if (err.name !== 'AbortError' && !controller.signal.aborted) {
          setError(err.message || 'Unable to load posts');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();
    return () => controller.abort();
  }, [reloadCounter]);

  async function handleCreatePost(entry) {
    const saved = await createPostRequest(entry);
    setPosts((current) => [saved, ...current]);
  }

  async function handleVote(postId) {
    setPosts((current) =>
      current.map((item) =>
        String(item.id) === String(postId)
          ? { ...item, votes: (item.votes ?? 0) + 1 }
          : item
      )
    );

    const serverLikes = await likePostRequest(postId);
    if (typeof serverLikes === 'number') {
      setPosts((current) =>
        current.map((item) =>
          String(item.id) === String(postId)
            ? { ...item, votes: serverLikes }
            : item
        )
      );
    }
  }

  return (
    <Routes>
      <Route path="/" element={<AppLayout postCount={posts.length} apiMode={apiMode} />}>
        <Route
          index
          element={
            <Home
              posts={posts}
              loading={loading}
              error={error}
              onRetry={retryLoad}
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
              onRetry={retryLoad}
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
