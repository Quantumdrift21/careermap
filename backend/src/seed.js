require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const SkillGap = require('./models/SkillGap');
const LearningPath = require('./models/LearningPath');

const users = [
  {
    name: 'Sara Hassan',
    email: 'sara@test.com',
    password: 'password123',
    university: 'Alexandria University',
    major: 'Computer Science',
    skills: [
      { name: 'Python', level: 'intermediate' },
      { name: 'SQL', level: 'beginner' },
      { name: 'Statistics', level: 'beginner' },
    ],
  },
  {
    name: 'Omar Khaled',
    email: 'omar@test.com',
    password: 'password123',
    university: 'Ain Shams University',
    major: 'Information Systems',
    skills: [
      { name: 'Figma', level: 'advanced' },
      { name: 'User Research', level: 'intermediate' },
      { name: 'CSS', level: 'intermediate' },
    ],
  },
  {
    name: 'Nour Eldin',
    email: 'nour@test.com',
    password: 'password123',
    university: 'Cairo University',
    major: 'Business Administration',
    skills: [
      { name: 'Communication', level: 'advanced' },
      { name: 'Data Analysis', level: 'beginner' },
      { name: 'Agile', level: 'beginner' },
    ],
  },
];

const seedSkillGaps = [
  {
    targetRole: 'Data Scientist',
    missingSkills: [
      { name: 'Machine Learning', priority: 'high', demandScore: 92 },
      { name: 'TensorFlow', priority: 'high', demandScore: 78 },
      { name: 'Pandas', priority: 'medium', demandScore: 65 },
    ],
    matchedSkills: [{ name: 'Python' }, { name: 'SQL' }, { name: 'Statistics' }],
    overallMatchPercent: 50,
  },
  {
    targetRole: 'UX Designer',
    missingSkills: [
      { name: 'Wireframing', priority: 'high', demandScore: 85 },
      { name: 'Prototyping', priority: 'medium', demandScore: 70 },
    ],
    matchedSkills: [{ name: 'Figma' }, { name: 'User Research' }, { name: 'CSS' }],
    overallMatchPercent: 60,
  },
  {
    targetRole: 'Product Manager',
    missingSkills: [
      { name: 'Roadmapping', priority: 'high', demandScore: 88 },
      { name: 'User Research', priority: 'medium', demandScore: 72 },
    ],
    matchedSkills: [{ name: 'Communication' }, { name: 'Data Analysis' }, { name: 'Agile' }],
    overallMatchPercent: 60,
  },
];

const seedLearningPaths = [
  {
    targetRole: 'Data Scientist',
    steps: [
      { skill: 'Machine Learning', resource: 'Coursera ML Specialization', resourceType: 'Course', estimatedHours: 60, completed: true },
      { skill: 'TensorFlow', resource: 'TensorFlow Official Docs', resourceType: 'Documentation', estimatedHours: 20, completed: true },
      { skill: 'Pandas', resource: 'Kaggle Pandas Course', resourceType: 'Course', estimatedHours: 10, completed: false },
    ],
    progress: 67,
  },
  {
    targetRole: 'UX Designer',
    steps: [
      { skill: 'Wireframing', resource: 'Figma Academy', resourceType: 'Course', estimatedHours: 8, completed: true },
      { skill: 'Prototyping', resource: 'Google UX Design Certificate', resourceType: 'Course', estimatedHours: 30, completed: false },
    ],
    progress: 50,
  },
  {
    targetRole: 'Product Manager',
    steps: [
      { skill: 'Roadmapping', resource: 'Product School PM Course', resourceType: 'Course', estimatedHours: 20, completed: false },
      { skill: 'User Research', resource: 'Nielsen Norman Group Articles', resourceType: 'Website', estimatedHours: 10, completed: false },
    ],
    progress: 0,
  },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  await User.deleteMany({ email: { $in: users.map(u => u.email) } });
  await console.log('Cleared existing seed users');

  const createdUsers = [];
  for (const u of users) {
    const hashed = await bcrypt.hash(u.password, 10);
    const user = await User.create({ ...u, password: hashed });
    createdUsers.push(user);
    console.log(`Created user: ${user.name} (${user.email})`);
  }

  await SkillGap.deleteMany({ userId: { $in: createdUsers.map(u => u._id) } });
  await LearningPath.deleteMany({ userId: { $in: createdUsers.map(u => u._id) } });

  for (let i = 0; i < createdUsers.length; i++) {
    const gap = await SkillGap.create({ userId: createdUsers[i]._id, ...seedSkillGaps[i] });
    console.log(`Created skill gap for: ${createdUsers[i].name} → ${gap.targetRole} (${gap.overallMatchPercent}% match)`);

    const path = await LearningPath.create({ userId: createdUsers[i]._id, ...seedLearningPaths[i] });
    console.log(`Created learning path for: ${createdUsers[i].name} → ${path.targetRole} (${path.progress}% progress)`);
  }

  console.log('\nSeed complete!');
  await mongoose.disconnect();
};

seed().catch(err => { console.error(err); process.exit(1); });
