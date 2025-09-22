const express = require('express');
const multer  = require('multer');
const { authMiddleware } = require('../middleware/auth');

const upload = multer({ dest: 'uploads/' });
const router = express.Router();

router.post('/analyze', authMiddleware, upload.single('image'), async (req, res) => {
  // Placeholder analysis
  res.json({ status: 'ok', findings: ['placeholder'], advice: 'Consult a professional.' });
});

module.exports = router;

