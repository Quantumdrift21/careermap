const resourcesMap = {
  'JavaScript': { resource: 'javascript.info', resourceType: 'Website', estimatedHours: 20 },
  'Python': { resource: 'Python.org Official Tutorial', resourceType: 'Documentation', estimatedHours: 15 },
  'React': { resource: 'React Official Docs', resourceType: 'Documentation', estimatedHours: 25 },
  'Machine Learning': { resource: 'Coursera ML Specialization', resourceType: 'Course', estimatedHours: 60 },
  'SQL': { resource: 'SQLZoo', resourceType: 'Interactive', estimatedHours: 10 },
  'Docker': { resource: 'Docker Official Docs', resourceType: 'Documentation', estimatedHours: 8 },
  'Figma': { resource: 'Figma Academy', resourceType: 'Course', estimatedHours: 12 },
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
