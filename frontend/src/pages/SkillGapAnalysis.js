import React, { useState } from 'react';
import { skillsAPI, learningPathAPI } from '../services/api';

export default function SkillGapAnalysis() {
  const [targetRole, setTargetRole] = useState('');
  const [newSkill, setNewSkill] = useState({ name: '', level: 'beginner' });
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const addSkill = async () => {
    await skillsAPI.add(newSkill);
    setNewSkill({ name: '', level: 'beginner' });
  };

  const analyze = async () => {
    setLoading(true);
    try {
      const { data } = await skillsAPI.analyzeGap(targetRole);
      setAnalysis(data);
    } finally {
      setLoading(false);
    }
  };

  const generatePath = async () => {
    await learningPathAPI.generate({ targetRole, missingSkills: analysis.missingSkills });
    alert('Learning path generated! Check the Learning Path page.');
  };

  return (
    <div>
      <h1>Skill Gap Analysis</h1>
      <section>
        <h2>Add Your Skills</h2>
        <input placeholder="Skill name" value={newSkill.name} onChange={e => setNewSkill({ ...newSkill, name: e.target.value })} />
        <select value={newSkill.level} onChange={e => setNewSkill({ ...newSkill, level: e.target.value })}>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
        <button onClick={addSkill}>Add Skill</button>
      </section>

      <section>
        <h2>Analyze Gap</h2>
        <input placeholder="Target Role (e.g. Software Engineer)" value={targetRole} onChange={e => setTargetRole(e.target.value)} />
        <button onClick={analyze} disabled={loading}>{loading ? 'Analyzing...' : 'Analyze'}</button>
      </section>

      {analysis && (
        <section>
          <h2>Results for: {analysis.targetRole}</h2>
          <p>Match: {analysis.overallMatchPercent}%</p>
          <h3>Missing Skills</h3>
          <ul>{analysis.missingSkills.map(s => <li key={s.name}>{s.name} - {s.priority} priority</li>)}</ul>
          <h3>Matched Skills</h3>
          <ul>{analysis.matchedSkills.map(s => <li key={s.name}>{s.name}</li>)}</ul>
          <button onClick={generatePath}>Generate Learning Path</button>
        </section>
      )}
    </div>
  );
}
