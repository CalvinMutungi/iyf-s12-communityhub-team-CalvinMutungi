const express = require('express');
const app = express();
const PORT = process.env.PORT || 3005;

app.use(express.json());

let posts = [
  {
    id: 1,
    title: 'Getting Started with Node.js',
    comments: [
      { id: 1, author: 'Jane Smith', text: 'Great intro post!', createdAt: '2026-01-16T10:00:00Z' }
    ]
  }
];
let nextCommentId = 2;

app.get('/api/posts/:id/comments', (req, res) => {
  const postId = parseInt(req.params.id, 10);
  const post = posts.find((p) => p.id === postId);
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }
  res.json(post.comments);
});

app.post('/api/posts/:id/comments', (req, res) => {
  const postId = parseInt(req.params.id, 10);
  const post = posts.find((p) => p.id === postId);
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }

  const { author, text } = req.body;
  if (!author || !text) {
    return res.status(400).json({ error: 'Author and text are required' });
  }

  const comment = {
    id: nextCommentId++,
    author: author.trim(),
    text: text.trim(),
    createdAt: new Date().toISOString()
  };

  post.comments.push(comment);
  res.status(201).json(comment);
});

app.delete('/api/posts/:id/comments/:commentId', (req, res) => {
  const postId = parseInt(req.params.id, 10);
  const commentId = parseInt(req.params.commentId, 10);
  const post = posts.find((p) => p.id === postId);
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }

  const index = post.comments.findIndex((c) => c.id === commentId);
  if (index === -1) {
    return res.status(404).json({ error: 'Comment not found' });
  }

  post.comments.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Day 5 Comments API running at http://localhost:${PORT}`);
});
