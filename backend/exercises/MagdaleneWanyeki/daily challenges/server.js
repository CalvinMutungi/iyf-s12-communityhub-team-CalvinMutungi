require('dotenv').config({ path: '../../../.env' });
const express = require('express');
const mongoose = require('mongoose');

const { registerUser } = require('./day2-register');
const { protect } = require('./day3-protect');
const { router: profileRouter, ChallengePost } = require('./day4-profile');
const { authorizePostEdit, editPost } = require('./day5-authorization');

const app = express();
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', challenge: 'Week 11 Daily Challenges' });
});

// Day 2: User Registration
app.post('/api/auth/register', registerUser);

// Day 3 & Day 4: User Profile Routes (/api/users/me, /api/users/:id/posts)
app.use('/api/users', profileRouter);

// Create a post (protected) so you have a post ID to test Day 4 & Day 5
app.post('/api/posts', protect, async (req, res, next) => {
  try {
    const { title, content } = req.body;
    const post = await ChallengePost.create({
      title,
      content,
      author: req.user._id,
      authorName: req.user.username
    });
    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
});

// Day 5: Edit post (protected + owner-or-admin authorization)
app.put('/api/posts/:id', protect, authorizePostEdit, editPost);

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

const PORT = process.env.CHALLENGE_PORT || 3001;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Daily Challenges server connected to MongoDB Atlas');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
