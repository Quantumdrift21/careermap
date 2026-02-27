const roleSkillsMap = {
  'software engineer': ['JavaScript', 'Node.js', 'React', 'Git', 'SQL', 'REST APIs', 'Docker'],
  'frontend developer': ['JavaScript', 'React', 'CSS', 'HTML', 'TypeScript', 'Webpack', 'Accessibility'],
  'backend developer': ['Node.js', 'Python', 'SQL', 'REST APIs', 'Docker', 'Redis', 'System Design'],
  'fullstack developer': ['JavaScript', 'React', 'Node.js', 'SQL', 'REST APIs', 'Git', 'Docker', 'TypeScript'],
  'data scientist': ['Python', 'Machine Learning', 'SQL', 'Statistics', 'TensorFlow', 'Pandas', 'Data Visualization'],
  'data analyst': ['SQL', 'Python', 'Excel', 'Tableau', 'Data Visualization', 'Statistics', 'Communication'],
  'data engineer': ['Python', 'SQL', 'Spark', 'Airflow', 'AWS', 'Kafka', 'Docker'],
  'machine learning engineer': ['Python', 'Machine Learning', 'TensorFlow', 'PyTorch', 'Docker', 'Statistics', 'System Design'],
  'devops engineer': ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Linux', 'Terraform', 'Monitoring'],
  'cloud architect': ['AWS', 'Azure', 'Kubernetes', 'Terraform', 'Security', 'Networking', 'System Design'],
  'cybersecurity analyst': ['Network Security', 'Linux', 'Python', 'SIEM', 'Vulnerability Assessment', 'Incident Response'],
  'product manager': ['Agile', 'Roadmapping', 'User Research', 'Data Analysis', 'Communication', 'Jira'],
  'ux designer': ['Figma', 'User Research', 'Wireframing', 'Prototyping', 'CSS', 'Accessibility'],
  'mobile developer': ['React Native', 'Swift', 'Kotlin', 'REST APIs', 'Git', 'Firebase'],
  'blockchain developer': ['Solidity', 'JavaScript', 'Web3.js', 'Smart Contracts', 'Node.js', 'Cryptography'],
};

const fetchTrendingSkills = async () => {
  return [
    { name: 'AI/ML', demandGrowth: '45%' },
    { name: 'Cloud (AWS/GCP)', demandGrowth: '38%' },
    { name: 'TypeScript', demandGrowth: '32%' },
    { name: 'Cybersecurity', demandGrowth: '28%' },
    { name: 'Data Analysis', demandGrowth: '25%' },
    { name: 'Kubernetes', demandGrowth: '22%' },
    { name: 'Rust', demandGrowth: '20%' },
    { name: 'React Native', demandGrowth: '18%' },
  ];
};

const fetchJobsByRole = async (role) => {
  const skills = getRequiredSkillsForRole(role);
  return [
    { title: role, company: 'TechCorp', location: 'Remote', salary: '$90k–$130k', skills },
    { title: `Senior ${role}`, company: 'InnovateCo', location: 'New York, NY', salary: '$130k–$180k', skills },
    { title: `${role} II`, company: 'StartupXYZ', location: 'San Francisco, CA', salary: '$110k–$150k', skills: skills.slice(0, 5) },
    { title: `Lead ${role}`, company: 'EnterpriseCo', location: 'Austin, TX', salary: '$150k–$200k', skills },
  ];
};

const getRequiredSkillsForRole = (role) => {
  const key = role.toLowerCase();
  return roleSkillsMap[key] || ['Communication', 'Problem Solving', 'Teamwork'];
};

module.exports = { fetchTrendingSkills, fetchJobsByRole, getRequiredSkillsForRole };
