const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

app.get('/', (req, res) => {
  res.send('Welcome to CommunityHub API!');
});

app.get('/about', (req, res) => {
  res.send('About CommunityHub - A platform for community discussions.');
});

app.get('/api/time', (req, res) => {
  res.json({ currentTime: new Date().toISOString() });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Day 1 Hello Server running at http://localhost:${PORT}`);
});
