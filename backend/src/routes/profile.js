const express = require('express');
const User = require('../models/User');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/me', authMiddleware, async (req, res) => {
  const user = await User.findById(req.user.userId).select('-passwordHash');
  if (!user) return res.status(404).json({ error: 'Not found' });
  return res.json(user);
});

router.put('/me', authMiddleware, async (req, res) => {
  const allowed = ['fullName', 'email', 'settings'];
  const update = {};
  for (const key of allowed) if (req.body[key] !== undefined) update[key] = req.body[key];
  const user = await User.findByIdAndUpdate(req.user.userId, update, { new: true }).select('-passwordHash');
  return res.json(user);
});

module.exports = router;

