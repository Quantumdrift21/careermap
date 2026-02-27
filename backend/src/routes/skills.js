const express = require('express');
const router = express.Router();
const { getSkills, addSkill, analyzeGap } = require('../controllers/skillsController');
const auth = require('../middleware/auth');

router.get('/', auth, getSkills);
router.post('/', auth, addSkill);
router.post('/analyze', auth, analyzeGap);

module.exports = router;
