function validatePost(req, res, next) {
  const { title, content, author } = req.body || {};
  const errors = [];

  if (!title || String(title).trim().length < 3) {
    errors.push("Title must be at least 3 characters");
  }
  if (!content || String(content).trim().length < 10) {
    errors.push("Content must be at least 10 characters");
  }
  if (!author || !String(author).trim()) {
    errors.push("Author is required");
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
}

function validateUser(req, res, next) {
  const { name, email } = req.body || {};
  const errors = [];

  if (!name || !String(name).trim()) {
    errors.push("Name is required");
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    errors.push("Valid email is required");
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
}

module.exports = { validatePost, validateUser };
