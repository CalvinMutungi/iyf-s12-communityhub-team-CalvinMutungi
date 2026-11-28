import { useState } from 'react';

export default function CreatePost({ onCreate }) {
  const [author, setAuthor] = useState('');
  const [topic, setTopic] = useState('General');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim() || !body.trim()) return;

    onCreate({
      id: Date.now(),
      author: author.trim() || 'Anonymous Member',
      topic,
      title: title.trim(),
      body: body.trim(),
      date: new Date().toLocaleDateString('en-KE', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      votes: 0,
    });

    setTitle('');
    setBody('');
  }

  return (
    <section className="panel composer">
      <h2>Create a Post</h2>
      <form onSubmit={handleSubmit} className="composer-form">
        <div className="composer-grid">
          <input
            type="text"
            placeholder="Display name (optional)"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="General">General</option>
            <option value="Events">Events</option>
            <option value="Resources">Resources</option>
            <option value="Announcements">Announcements</option>
          </select>
        </div>
        <input
          type="text"
          placeholder="Short headline"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          rows="3"
          placeholder="Share details, questions, or updates..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />
        <button type="submit" className="btn-submit">
          Publish
        </button>
      </form>
    </section>
  );
}
