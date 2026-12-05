const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');
const JSONPLACEHOLDER_URL = 'https://jsonplaceholder.typicode.com/posts';

export function normalizePost(raw, source = 'api') {
  const id = raw._id || raw.id;
  return {
    id,
    author: raw.author || (raw.userId ? `Member #${raw.userId}` : 'Community Member'),
    topic:
      raw.topic ||
      (Array.isArray(raw.tags) && raw.tags.length > 0 ? raw.tags[0] : 'General'),
    title: raw.title || 'Untitled Post',
    body: raw.content ?? raw.body ?? '',
    date:
      raw.date ||
      (raw.createdAt
        ? new Date(raw.createdAt).toLocaleDateString('en-KE', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })
        : source === 'jsonplaceholder'
          ? 'JSONPlaceholder'
          : 'Just now'),
    votes: typeof raw.likes === 'number' ? raw.likes : (raw.votes ?? 0),
    source,
  };
}

export async function fetchPostsWithFallback(signal) {
  try {
    const res = await fetch(`${API_BASE}/api/posts`, { signal });
    if (!res.ok) throw new Error(`Backend /api/posts returned ${res.status}`);
    const payload = await res.json();
    const list = Array.isArray(payload) ? payload : payload.posts || payload.data || [];
    return {
      posts: list.map((item) => normalizePost(item, 'backend')),
      mode: 'backend',
    };
  } catch (backendErr) {
    if (backendErr.name === 'AbortError') throw backendErr;

    const fallbackRes = await fetch(JSONPLACEHOLDER_URL, { signal });
    if (!fallbackRes.ok) {
      throw new Error(`Fallback feed failed (${fallbackRes.status})`);
    }
    const json = await fallbackRes.json();
    return {
      posts: json.slice(0, 12).map((item) => normalizePost(item, 'jsonplaceholder')),
      mode: 'fallback',
    };
  }
}

export async function createPostRequest(postInput) {
  const payload = {
    title: postInput.title,
    content: postInput.body,
    author: postInput.author || 'Calvin Mutungi',
    tags: postInput.topic ? [postInput.topic] : ['General'],
  };

  try {
    const res = await fetch(`${API_BASE}/api/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`POST /api/posts failed (${res.status})`);
    const created = await res.json();
    const record = created.post || created.data || created;
    return normalizePost(record, 'backend');
  } catch {
    return normalizePost(
      {
        ...postInput,
        id: postInput.id || `local-${Date.now()}`,
      },
      'local'
    );
  }
}

export async function likePostRequest(postId) {
  if (!postId || String(postId).startsWith('local-')) return null;

  try {
    const res = await fetch(`${API_BASE}/api/posts/${postId}/like`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) return null;
    const updated = await res.json();
    const record = updated.post || updated.data || updated;
    return typeof record.likes === 'number' ? record.likes : null;
  } catch {
    return null;
  }
}
