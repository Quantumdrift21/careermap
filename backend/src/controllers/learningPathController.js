const LearningPath = require('../models/LearningPath');
const learningPathService = require('../services/learningPathService');

const generatePath = async (req, res) => {
  const { targetRole, missingSkills } = req.body;
  try {
    const steps = await learningPathService.generateSteps(missingSkills);
    const path = await LearningPath.create({ userId: req.user.id, targetRole, steps });
    res.status(201).json(path);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getPath = async (req, res) => {
  try {
    const path = await LearningPath.findOne({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(path);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateProgress = async (req, res) => {
  const { stepId } = req.params;
  try {
    const path = await LearningPath.findOne({ userId: req.user.id });
    const step = path.steps.id(stepId);
    step.completed = true;
    const completed = path.steps.filter(s => s.completed).length;
    path.progress = Math.round((completed / path.steps.length) * 100);
    await path.save();
    res.json(path);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { generatePath, getPath, updateProgress };
