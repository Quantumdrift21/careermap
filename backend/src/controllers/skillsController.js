const User = require('../models/User');
const SkillGap = require('../models/SkillGap');
const skillGapService = require('../services/skillGapService');

const getSkills = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('skills');
    res.json(user.skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const addSkill = async (req, res) => {
  const { name, level } = req.body;
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $push: { skills: { name, level } } },
      { new: true }
    ).select('skills');
    res.json(user.skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const analyzeGap = async (req, res) => {
  const { targetRole } = req.body;
  try {
    const user = await User.findById(req.user.id).select('skills');
    const analysis = await skillGapService.analyze(user.skills, targetRole);
    const gap = await SkillGap.create({ userId: req.user.id, targetRole, ...analysis });
    res.json(gap);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const removeSkill = async (req, res) => {
  const { skillId } = req.params;
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $pull: { skills: { _id: skillId } } },
      { new: true }
    ).select('skills');
    res.json(user.skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await SkillGap.find({ userId: req.user.id }).sort({ analyzedAt: -1 }).limit(20);
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getSkills, addSkill, analyzeGap, removeSkill, getHistory };
