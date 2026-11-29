const jwt = require("jsonwebtoken");
const User = require("../models/User");

function getJwtSecret() {
  return process.env.JWT_SECRET || "dev-only-not-a-real-secret";
}

function signToken(userId) {
  return jwt.sign({ id: userId }, getJwtSecret(), { expiresIn: "7d" });
}

// Authentication ("who are you?") -> 401 when unauthenticated or token is invalid
async function protect(req, res, next) {
  const authHeader = req.headers?.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized: missing or malformed token" });
  }

  const token = authHeader.slice(7).trim();
  let payload;
  try {
    payload = jwt.verify(token, getJwtSecret());
  } catch (err) {
    return res.status(401).json({ error: "Unauthorized: invalid or expired token" });
  }

  try {
    const user = await User.findById(payload.id);
    if (!user) {
      return res.status(401).json({ error: "Unauthorized: user no longer exists" });
    }
    req.user = user;
    return next();
  } catch (err) {
    return res.status(401).json({ error: "Unauthorized: invalid token subject" });
  }
}

// Authorization ("are you allowed?") -> owner or admin
function canEdit(post, user) {
  if (!post || !user) return false;
  if (user.role === "admin") return true;
  return String(post.author) === String(user._id);
}

function requireOwnerOrAdmin(getAuthorId) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const authorId = getAuthorId(req);
    const allowed =
      req.user.role === "admin" ||
      (authorId !== undefined &&
        authorId !== null &&
        String(authorId) === String(req.user._id));

    if (!allowed) {
      return res.status(403).json({ error: "Forbidden: insufficient permissions" });
    }
    return next();
  };
}

module.exports = {
  signToken,
  protect,
  canEdit,
  requireOwnerOrAdmin,
};
