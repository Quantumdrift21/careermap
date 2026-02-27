const roleSkillsMap = {
  'software engineer': ['JavaScript', 'Node.js', 'React', 'Git', 'SQL', 'REST APIs', 'Docker'],
  'data scientist': ['Python', 'Machine Learning', 'SQL', 'Statistics', 'TensorFlow', 'Pandas'],
  'product manager': ['Agile', 'Roadmapping', 'User Research', 'Data Analysis', 'Communication'],
  'ux designer': ['Figma', 'User Research', 'Wireframing', 'Prototyping', 'CSS'],
};

const fetchTrendingSkills = async () => {
  return [
    { name: 'AI/ML', demandGrowth: '45%' },
    { name: 'Cloud (AWS/GCP)', demandGrowth: '38%' },
    { name: 'TypeScript', demandGrowth: '32%' },
    { name: 'Cybersecurity', demandGrowth: '28%' },
    { name: 'Data Analysis', demandGrowth: '25%' },
  ];
};

const fetchJobsByRole = async (role) => {
  return [
    { title: role, company: 'TechCorp', location: 'Remote', skills: getRequiredSkillsForRole(role) },
    { title: `Senior ${role}`, company: 'InnovateCo', location: 'New York', skills: getRequiredSkillsForRole(role) },
  ];
};

const getRequiredSkillsForRole = (role) => {
  const key = role.toLowerCase();
  return roleSkillsMap[key] || ['Communication', 'Problem Solving', 'Teamwork'];
};

module.exports = { fetchTrendingSkills, fetchJobsByRole, getRequiredSkillsForRole };
