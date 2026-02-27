const express = require('express');
const router = express.Router();
const { generatePath, getPath, updateProgress } = require('../controllers/learningPathController');
const auth = require('../middleware/auth');

router.post('/generate', auth, generatePath);
router.get('/', auth, getPath);
router.patch('/:stepId/complete', auth, updateProgress);

module.exports = router;
