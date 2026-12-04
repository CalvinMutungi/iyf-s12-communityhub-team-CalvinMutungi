const mongoose = require('mongoose');
const { ChallengePost } = require('./day4-profile');

async function authorizePostEdit(req, res, next) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid post ID' });
    }

    const post = await ChallengePost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const isAdmin = req.user && req.user.role === 'admin';
    const isOwner =
      req.user && post.author && post.author.toString() === req.user._id.toString();

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        error: 'Forbidden: you can only edit your own posts unless you are an admin'
      });
    }

    req.post = post;
    return next();
  } catch (err) {
    return next(err);
  }
}

async function editPost(req, res, next) {
  try {
    const { title, content } = req.body;
    if (title !== undefined) req.post.title = title;
    if (content !== undefined) req.post.content = content;

    await req.post.save();
    return res.json({
      message: 'Post updated successfully',
      post: req.post
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { authorizePostEdit, editPost };
