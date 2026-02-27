const resourcesMap = {
  // Web & Frontend
  'JavaScript': { resource: 'javascript.info', resourceType: 'Website', estimatedHours: 20 },
  'TypeScript': { resource: 'TypeScript Handbook (typescriptlang.org)', resourceType: 'Documentation', estimatedHours: 15 },
  'React': { resource: 'React Official Docs (react.dev)', resourceType: 'Documentation', estimatedHours: 25 },
  'HTML': { resource: 'MDN Web Docs — HTML', resourceType: 'Documentation', estimatedHours: 8 },
  'CSS': { resource: 'CSS-Tricks & MDN Web Docs', resourceType: 'Website', estimatedHours: 12 },
  'Webpack': { resource: 'Webpack Official Docs', resourceType: 'Documentation', estimatedHours: 6 },
  'Accessibility': { resource: 'web.dev/accessibility', resourceType: 'Website', estimatedHours: 8 },
  // Backend
  'Node.js': { resource: 'Node.js Official Docs', resourceType: 'Documentation', estimatedHours: 18 },
  'Python': { resource: 'Python.org Official Tutorial', resourceType: 'Documentation', estimatedHours: 15 },
  'REST APIs': { resource: 'RESTful API Design (restfulapi.net)', resourceType: 'Website', estimatedHours: 8 },
  'Redis': { resource: 'Redis University (university.redis.io)', resourceType: 'Course', estimatedHours: 10 },
  'System Design': { resource: 'System Design Primer (GitHub)', resourceType: 'Guide', estimatedHours: 30 },
  // Data & ML
  'SQL': { resource: 'SQLZoo', resourceType: 'Interactive', estimatedHours: 10 },
  'Machine Learning': { resource: 'Coursera ML Specialization (Andrew Ng)', resourceType: 'Course', estimatedHours: 60 },
  'TensorFlow': { resource: 'TensorFlow Official Tutorials', resourceType: 'Documentation', estimatedHours: 25 },
  'PyTorch': { resource: 'PyTorch Official Tutorials', resourceType: 'Documentation', estimatedHours: 25 },
  'Pandas': { resource: 'Pandas Official User Guide', resourceType: 'Documentation', estimatedHours: 12 },
  'Statistics': { resource: 'Khan Academy Statistics', resourceType: 'Course', estimatedHours: 20 },
  'Data Visualization': { resource: 'Tableau Public Training', resourceType: 'Course', estimatedHours: 14 },
  'Tableau': { resource: 'Tableau Public Training Videos', resourceType: 'Course', estimatedHours: 14 },
  'Excel': { resource: 'Excel Skills for Business (Coursera)', resourceType: 'Course', estimatedHours: 15 },
  // DevOps & Cloud
  'Docker': { resource: 'Docker Official Docs', resourceType: 'Documentation', estimatedHours: 8 },
  'Kubernetes': { resource: 'Kubernetes Official Tutorials', resourceType: 'Documentation', estimatedHours: 20 },
  'AWS': { resource: 'AWS Skill Builder (skillbuilder.aws)', resourceType: 'Course', estimatedHours: 35 },
  'Azure': { resource: 'Microsoft Learn — Azure', resourceType: 'Course', estimatedHours: 30 },
  'Terraform': { resource: 'HashiCorp Learn — Terraform', resourceType: 'Interactive', estimatedHours: 15 },
  'CI/CD': { resource: 'GitHub Actions Docs', resourceType: 'Documentation', estimatedHours: 10 },
  'Linux': { resource: 'The Linux Command Line (book, free online)', resourceType: 'Book', estimatedHours: 20 },
  'Monitoring': { resource: 'Prometheus & Grafana Docs', resourceType: 'Documentation', estimatedHours: 12 },
  'Spark': { resource: 'Databricks Academy — Apache Spark', resourceType: 'Course', estimatedHours: 25 },
  'Airflow': { resource: 'Apache Airflow Official Docs', resourceType: 'Documentation', estimatedHours: 12 },
  'Kafka': { resource: 'Confluent Kafka Tutorials', resourceType: 'Course', estimatedHours: 15 },
  // Security
  'Network Security': { resource: 'CompTIA Security+ Study Guide', resourceType: 'Book', estimatedHours: 40 },
  'SIEM': { resource: 'Splunk Free Training (splunk.com/en_us/training)', resourceType: 'Course', estimatedHours: 20 },
  'Vulnerability Assessment': { resource: 'OWASP Testing Guide', resourceType: 'Guide', estimatedHours: 15 },
  'Incident Response': { resource: 'SANS Incident Response Guide', resourceType: 'Guide', estimatedHours: 20 },
  // Design & PM
  'Figma': { resource: 'Figma Academy', resourceType: 'Course', estimatedHours: 12 },
  'Wireframing': { resource: 'Figma Wireframing Kit', resourceType: 'Interactive', estimatedHours: 6 },
  'Prototyping': { resource: 'Figma Prototyping Guide', resourceType: 'Documentation', estimatedHours: 8 },
  'User Research': { resource: 'Nielsen Norman Group Articles', resourceType: 'Website', estimatedHours: 10 },
  'Agile': { resource: 'Scrum Guide (scrumguides.org)', resourceType: 'Guide', estimatedHours: 5 },
  'Roadmapping': { resource: 'Product School — Free Courses', resourceType: 'Course', estimatedHours: 8 },
  'Jira': { resource: 'Atlassian University — Jira Basics', resourceType: 'Course', estimatedHours: 5 },
  'Communication': { resource: 'Coursera — Communication Skills', resourceType: 'Course', estimatedHours: 10 },
  'Data Analysis': { resource: 'Google Data Analytics Certificate (Coursera)', resourceType: 'Course', estimatedHours: 40 },
  // Mobile & Other
  'React Native': { resource: 'React Native Official Docs', resourceType: 'Documentation', estimatedHours: 22 },
  'Swift': { resource: 'Swift.org — Swift Book', resourceType: 'Documentation', estimatedHours: 25 },
  'Kotlin': { resource: 'Kotlin Koans (kotlinlang.org)', resourceType: 'Interactive', estimatedHours: 18 },
  'Firebase': { resource: 'Firebase Official Docs', resourceType: 'Documentation', estimatedHours: 10 },
  'Git': { resource: 'Pro Git Book (git-scm.com)', resourceType: 'Book', estimatedHours: 8 },
  'Security': { resource: 'OWASP Top 10 Guide', resourceType: 'Guide', estimatedHours: 10 },
  'Networking': { resource: 'Computer Networking: Top-Down Approach', resourceType: 'Book', estimatedHours: 30 },
  // Blockchain
  'Solidity': { resource: 'CryptoZombies (cryptozombies.io)', resourceType: 'Interactive', estimatedHours: 20 },
  'Web3.js': { resource: 'Web3.js Official Docs', resourceType: 'Documentation', estimatedHours: 12 },
  'Smart Contracts': { resource: 'Ethereum.org — Smart Contract Docs', resourceType: 'Documentation', estimatedHours: 15 },
  'Cryptography': { resource: 'Cryptography I by Dan Boneh (Coursera)', resourceType: 'Course', estimatedHours: 25 },
};

const generateSteps = async (missingSkills) => {
  return missingSkills.map(skill => {
    const info = resourcesMap[skill.name] || {
      resource: `Search "${skill.name} tutorial"`,
      resourceType: 'General',
      estimatedHours: 10
    };
    return { skill: skill.name, ...info, completed: false };
  });
};

module.exports = { generateSteps };
