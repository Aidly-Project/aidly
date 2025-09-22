const express = require('express');
const Message = require('../models/Message');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  const items = await Message.find({ userId: req.user.userId }).sort({ createdAt: 1 });
  res.json(items);
});

router.post('/', authMiddleware, async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Text required' });
  const userMsg = await Message.create({ userId: req.user.userId, text, isUser: true });
  // Mock AI response
  const aiMsg = await Message.create({ userId: req.user.userId, text: 'AI response placeholder', isUser: false });
  res.status(201).json({ user: userMsg, ai: aiMsg });
});

module.exports = router;

