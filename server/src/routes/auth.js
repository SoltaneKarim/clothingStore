const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

const createAccessToken = (user) => jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '15m' });
const createRefreshToken = (user) => jwt.sign({ id: user._id }, process.env.REFRESH_SECRET || (process.env.JWT_SECRET || 'devsecret'), { expiresIn: '7d' });

const sendRefreshCookie = (res, token) => {
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/api/auth/refresh',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7d
  };
  res.cookie('refreshToken', token, cookieOptions);
};

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: 'Email already in use' });

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const user = new User({ name, email, password: hash });
    await user.save();

    const accessToken = createAccessToken(user);
    const refreshToken = createRefreshToken(user);
    user.refreshToken = refreshToken;
    await user.save();
    sendRefreshCookie(res, refreshToken);
    res.status(201).json({ token: accessToken, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Missing fields' });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const accessToken = createAccessToken(user);
    const refreshToken = createRefreshToken(user);
    user.refreshToken = refreshToken;
    await user.save();
    sendRefreshCookie(res, refreshToken);
    res.json({ token: accessToken, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/auth/me - protected
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/auth/profile - update profile (protected)
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (name) user.name = name;
    if (address) user.address = address;
    if (phone) user.phone = phone;
    await user.save();
    const out = { id: user._id, name: user.name, email: user.email, address: user.address, phone: user.phone };
    res.json({ user: out });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/auth/refresh - rotates refresh token and returns new access token
router.post('/refresh', async (req, res) => {
  try {
    const token = req.cookies?.refreshToken;
    if (!token) return res.status(401).json({ message: 'No refresh token' });

    let payload;
    try {
      payload = jwt.verify(token, process.env.REFRESH_SECRET || (process.env.JWT_SECRET || 'devsecret'));
    } catch (err) {
      return res.status(401).json({ message: 'Invalid refresh token' });
    }

    const user = await User.findById(payload.id);
    if (!user || !user.refreshToken) return res.status(401).json({ message: 'Not authenticated' });
    if (user.refreshToken !== token) {
      // Token mismatch (possible reuse) - invalidate all
      user.refreshToken = null;
      await user.save();
      return res.status(401).json({ message: 'Refresh token revoked' });
    }

    // rotate
    const newAccess = createAccessToken(user);
    const newRefresh = createRefreshToken(user);
    user.refreshToken = newRefresh;
    await user.save();
    sendRefreshCookie(res, newRefresh);
    res.json({ token: newAccess });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/auth/logout - clear refresh cookie and remove from DB
router.post('/logout', async (req, res) => {
  try {
    const token = req.cookies?.refreshToken;
    if (token) {
      try {
        const payload = jwt.verify(token, process.env.REFRESH_SECRET || (process.env.JWT_SECRET || 'devsecret'));
        const user = await User.findById(payload.id);
        if (user) {
          user.refreshToken = null;
          await user.save();
        }
      } catch (e) {
        // ignore
      }
    }
    res.clearCookie('refreshToken', { path: '/api/auth/refresh' });
    res.json({ message: 'Logged out' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

