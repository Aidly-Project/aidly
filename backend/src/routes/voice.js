const express = require('express');
const multer  = require('multer');
const { authMiddleware } = require('../middleware/auth');

const upload = multer({ dest: 'uploads/' });
const router = express.Router();

router.post('/upload', authMiddleware, upload.single('audio'), async (req, res) => {
  res.json({ status: 'received', transcript: 'Transcription placeholder.' });
});

module.exports = router;

