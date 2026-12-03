const express = require('express');
const mongoose = require('mongoose');
const { ChallengeUser } = require('./day2-register');
const { protect } = require('./day3-protect');

const router = express.Router();

const postSchema =
  mongoose.models.ChallengePost?.schema ||
  new mongoose.Schema(
    {
      title: { type: String, required: true, trim: true },
      content: { type: String, required: true },
      author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ChallengeUser',
        required: true
      },
      authorName: { type: String, required: true },
      likes: { type: Number, default: 0 }
    },
    { timestamps: true }
  );

const ChallengePost =
  mongoose.models.ChallengePost || mongoose.model('ChallengePost', postSchema);

// GET /api/users/me - Get current authenticated user
router.get('/me', protect, async (req, res, next) => {
  try {
    const user = await ChallengeUser.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    return res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt
    });
  } catch (err) {
    return next(err);
  }
});

// PUT /api/users/me - Update current user's profile
router.put('/me', protect, async (req, res, next) => {
  try {
    const updates = {};
    if (req.body.username) updates.username = req.body.username.trim();
    if (req.body.email) updates.email = req.body.email.toLowerCase().trim();

    const updatedUser = await ChallengeUser.findByIdAndUpdate(
      req.user._id,
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.json({
      message: 'Profile updated',
      user: {
        id: updatedUser._id,
        username: updatedUser.username,
        email: updatedUser.email,
        role: updatedUser.role
      }
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        errors: Object.values(err.errors).map((e) => e.message)
      });
    }
    return next(err);
  }
});

// GET /api/users/:id/posts - Get posts by user ID
router.get('/:id/posts', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid user ID' });
    }

    const posts = await ChallengePost.find({ author: req.params.id }).sort({
      createdAt: -1
    });

    return res.json({
      userId: req.params.id,
      count: posts.length,
      posts
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = { router, ChallengePost };
