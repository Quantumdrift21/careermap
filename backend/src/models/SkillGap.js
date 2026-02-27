const mongoose = require('mongoose');

const skillGapSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  targetRole: { type: String, required: true },
  missingSkills: [{ name: String, priority: String, demandScore: Number }],
  matchedSkills: [{ name: String }],
  overallMatchPercent: { type: Number },
  analyzedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SkillGap', skillGapSchema);
