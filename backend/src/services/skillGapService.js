const jobMarketService = require('./jobMarketService');

const analyze = async (userSkills, targetRole) => {
  const requiredSkills = await jobMarketService.getRequiredSkillsForRole(targetRole);
  const userSkillNames = userSkills.map(s => s.name.toLowerCase());

  const matchedSkills = requiredSkills.filter(s => userSkillNames.includes(s.toLowerCase()));
  const missingSkills = requiredSkills
    .filter(s => !userSkillNames.includes(s.toLowerCase()))
    .map((name, i) => ({ name, priority: i < 3 ? 'high' : 'medium', demandScore: Math.random() * 100 }));

  const overallMatchPercent = Math.round((matchedSkills.length / requiredSkills.length) * 100);

  return { matchedSkills: matchedSkills.map(name => ({ name })), missingSkills, overallMatchPercent };
};

module.exports = { analyze };
