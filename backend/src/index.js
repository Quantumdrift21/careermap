const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const skillRoutes = require('./routes/skills');
const jobMarketRoutes = require('./routes/jobMarket');
const learningPathRoutes = require('./routes/learningPaths');

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/job-market', jobMarketRoutes);
app.use('/api/learning-paths', learningPathRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'CareerMap API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
