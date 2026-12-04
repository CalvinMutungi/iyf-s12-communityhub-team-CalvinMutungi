const express = require('express');
const app = express();
const PORT = process.env.PORT || 3003;

const posts = [
  {
    id: 1,
    title: 'Getting Started with Node.js',
    content: 'Node runtime basics',
    author: 'John Doe',
    createdAt: '2026-01-15T10:00:00Z',
    likes: 10
  },
  {
    id: 2,
    title: 'Express.js Fundamentals',
    content: 'Routing and middleware',
    author: 'Jane Smith',
    createdAt: '2026-01-16T14:30:00Z',
    likes: 15
  },
  {
    id: 3,
    title: 'Advanced Node Streams',
    content: 'Handling chunks efficiently',
    author: 'John Doe',
    createdAt: '2026-01-18T09:00:00Z',
    likes: 20
  }
];

app.get('/api/posts', (req, res) => {
  const { author, search, page = 1, limit = 10, sort = 'newest' } = req.query;
  let result = [...posts];

  if (author) {
    const qAuthor = author.toLowerCase();
    result = result.filter((p) => p.author.toLowerCase().includes(qAuthor));
  }

  if (search) {
    const qSearch = search.toLowerCase();
    result = result.filter((p) => p.title.toLowerCase().includes(qSearch));
  }

  if (sort === 'newest') {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sort === 'popular') {
    result.sort((a, b) => b.likes - a.likes);
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.max(1, parseInt(limit, 10) || 10);
  const start = (pageNum - 1) * limitNum;
  const paginated = result.slice(start, start + limitNum);

  res.json({
    data: paginated,
    meta: {
      total: result.length,
      page: pageNum,
      limit: limitNum
    }
  });
});

app.listen(PORT, () => {
  console.log(`Day 3 Query Filtering server running at http://localhost:${PORT}`);
});
