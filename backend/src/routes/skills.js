const express = require('express');
const router = express.Router();
const { getSkills, addSkill, analyzeGap, removeSkill, getHistory } = require('../controllers/skillsController');
const auth = require('../middleware/auth');

router.get('/', auth, getSkills);
router.post('/', auth, addSkill);
router.post('/analyze', auth, analyzeGap);
router.get('/history', auth, getHistory);
router.delete('/:skillId', auth, removeSkill);

module.exports = router;
