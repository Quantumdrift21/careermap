const express = require('express');
const router = express.Router();
const { getTrendingSkills, getJobsByRole } = require('../controllers/jobMarketController');
const auth = require('../middleware/auth');

router.get('/trending', auth, getTrendingSkills);
router.get('/jobs', auth, getJobsByRole);

module.exports = router;
