const express = require('express');

const app = express();
app.use(express.json());

// Day 1: Hello Server routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Week 10 Daily Challenges' });
});

app.get('/about', (req, res) => {
  res.json({ about: 'About page for Week 10 Daily Challenges' });
});

app.get('/api/time', (req, res) => {
  res.json({ currentTime: new Date().toISOString() });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', challenge: 'Week 10 Daily Challenges' });
});

const PORT = process.env.WEEK10_PORT || 3002;
app.listen(PORT, () => {
  console.log(`Week 10 server running on http://localhost:${PORT}`);
});
