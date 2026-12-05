const store = require("../data/store");

function getAllPosts(req, res) {
  const { author, search, sort = "newest", page = "1", limit = "10" } = req.query;
  let result = [...store.posts];

  if (author) {
    result = result.filter((p) =>
      p.author.toLowerCase().includes(String(author).toLowerCase())
    );
  }

  if (search) {
    result = result.filter((p) =>
      p.title.toLowerCase().includes(String(search).toLowerCase())
    );
  }

  if (sort === "newest") {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sort === "popular") {
    result.sort((a, b) => b.likes - a.likes);
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.max(1, parseInt(limit, 10) || 10);
  const startIdx = (pageNum - 1) * limitNum;
  const paginated = result.slice(startIdx, startIdx + limitNum);

  res.json({
    total: result.length,
    page: pageNum,
    limit: limitNum,
    data: paginated
  });
}

function getPostById(req, res) {
  const id = parseInt(req.params.id, 10);
  const post = store.posts.find((p) => p.id === id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
}

function createPost(req, res) {
  const { title, content, author } = req.body;
  const newPost = {
    id: store.nextPostId++,
    title: String(title).trim(),
    content: String(content).trim(),
    author: String(author).trim(),
    createdAt: new Date().toISOString(),
    likes: 0,
    comments: []
  };
  store.posts.push(newPost);
  res.status(201).json(newPost);
}

function updatePost(req, res) {
  const id = parseInt(req.params.id, 10);
  const idx = store.posts.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ error: "Post not found" });

  const { title, content, author } = req.body || {};
  store.posts[idx] = {
    ...store.posts[idx],
    title: title ? String(title).trim() : store.posts[idx].title,
    content: content ? String(content).trim() : store.posts[idx].content,
    author: author ? String(author).trim() : store.posts[idx].author,
    updatedAt: new Date().toISOString()
  };
  res.json(store.posts[idx]);
}

function deletePost(req, res) {
  const id = parseInt(req.params.id, 10);
  const idx = store.posts.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ error: "Post not found" });
  store.posts.splice(idx, 1);
  res.status(204).send();
}

function likePost(req, res) {
  const id = parseInt(req.params.id, 10);
  const post = store.posts.find((p) => p.id === id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  post.likes += 1;
  res.json(post);
}

function getComments(req, res) {
  const id = parseInt(req.params.id, 10);
  const post = store.posts.find((p) => p.id === id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post.comments);
}

function addComment(req, res) {
  const id = parseInt(req.params.id, 10);
  const post = store.posts.find((p) => p.id === id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  const { author, text } = req.body || {};
  if (!text || !String(text).trim()) {
    return res.status(400).json({ error: "Comment text is required" });
  }

  const comment = {
    id: store.nextCommentId++,
    author: (author && String(author).trim()) || "Anonymous",
    text: String(text).trim(),
    createdAt: new Date().toISOString()
  };
  post.comments.push(comment);
  res.status(201).json(comment);
}

function deleteComment(req, res) {
  const id = parseInt(req.params.id, 10);
  const commentId = parseInt(req.params.commentId, 10);
  const post = store.posts.find((p) => p.id === id);
  if (!post) return res.status(404).json({ error: "Post not found" });

  const idx = post.comments.findIndex((c) => c.id === commentId);
  if (idx === -1) return res.status(404).json({ error: "Comment not found" });

  post.comments.splice(idx, 1);
  res.status(204).send();
}

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  likePost,
  getComments,
  addComment,
  deleteComment
};
