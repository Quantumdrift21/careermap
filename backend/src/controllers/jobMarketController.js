const jobMarketService = require('../services/jobMarketService');

const getTrendingSkills = async (req, res) => {
  try {
    const skills = await jobMarketService.fetchTrendingSkills();
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getJobsByRole = async (req, res) => {
  const { role } = req.query;
  try {
    const jobs = await jobMarketService.fetchJobsByRole(role);
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getTrendingSkills, getJobsByRole };
