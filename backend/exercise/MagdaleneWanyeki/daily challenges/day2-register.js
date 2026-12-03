const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userSchema =
  mongoose.models.ChallengeUser?.schema ||
  new mongoose.Schema(
    {
      username: {
        type: String,
        required: [true, 'Username is required'],
        trim: true,
        minlength: [3, 'Username must be at least 3 characters']
      },
      email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address']
      },
      password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters'],
        select: false
      },
      role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
      }
    },
    { timestamps: true }
  );

if (!userSchema.methods.comparePassword) {
  userSchema.methods.comparePassword = async function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
  };
}

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

const ChallengeUser =
  mongoose.models.ChallengeUser || mongoose.model('ChallengeUser', userSchema);

function signToken(userId) {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET || 'dev-secret-change-in-production',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

async function registerUser(req, res, next) {
  try {
    const { username, email, password, role } = req.body;

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: 'Valid email is required' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = await ChallengeUser.findOne({
      $or: [{ email: normalizedEmail }, ...(username ? [{ username }] : [])]
    });

    if (existing) {
      return res
        .status(409)
        .json({ error: 'A user with that email or username already exists' });
    }

    const user = new ChallengeUser({
      username: username || normalizedEmail.split('@')[0],
      email: normalizedEmail,
      password,
      role: role === 'admin' ? 'admin' : 'user'
    });

    await user.save();
    const token = signToken(user._id);

    return res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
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
}

module.exports = { ChallengeUser, signToken, registerUser };
