const jwt = require('jsonwebtoken');
const { ChallengeUser } = require('./day2-register');

async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'Unauthorized: missing or malformed Bearer token'
      });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'dev-secret-change-in-production'
    );

    const user = await ChallengeUser.findById(decoded.id);
    if (!user) {
      return res.status(401).json({
        error: 'Unauthorized: user associated with token no longer exists'
      });
    }

    req.user = user;
    return next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Unauthorized: token has expired' });
    }
    return res.status(401).json({ error: 'Unauthorized: invalid token' });
  }
}

module.exports = { protect };
