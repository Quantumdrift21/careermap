import React, { useState, useEffect } from 'react';
import { skillsAPI, learningPathAPI } from '../services/api';

const ROLE_SUGGESTIONS = [
  'Software Engineer', 'Frontend Developer', 'Backend Developer', 'Fullstack Developer',
  'Data Scientist', 'Data Analyst', 'Data Engineer', 'Machine Learning Engineer',
  'DevOps Engineer', 'Cloud Architect', 'Cybersecurity Analyst', 'Product Manager',
  'UX Designer', 'Mobile Developer',
];

export default function SkillGapAnalysis() {
  const [skills, setSkills] = useState([]);
  const [targetRole, setTargetRole] = useState('');
  const [newSkill, setNewSkill] = useState({ name: '', level: 'beginner' });
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pathGenerated, setPathGenerated] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    skillsAPI.getAll().then(({ data }) => setSkills(data));
  }, []);

  const addSkill = async () => {
    if (!newSkill.name.trim()) return;
    const { data } = await skillsAPI.add(newSkill);
    setSkills(data);
    setNewSkill({ name: '', level: 'beginner' });
  };

  const removeSkill = async (skillId) => {
    const { data } = await skillsAPI.remove(skillId);
    setSkills(data);
  };

  const analyze = async () => {
    if (!targetRole.trim()) { setError('Enter a target role first.'); return; }
    setError('');
    setLoading(true);
    setAnalysis(null);
    setPathGenerated(false);
    try {
      const { data } = await skillsAPI.analyzeGap(targetRole);
      setAnalysis(data);
    } catch {
      setError('Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const generatePath = async () => {
    await learningPathAPI.generate({ targetRole, missingSkills: analysis.missingSkills });
    setPathGenerated(true);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addSkill();
  };

  return (
    <>
      <div className="page-header">
        <h1>Skill Gap Analysis</h1>
        <p>Add your current skills, then analyze the gap to your target role.</p>
      </div>

      <div className="card mb-2">
        <div className="card-title">Your Skills ({skills.length})</div>
        <div className="form-row mb-2">
          <input
            placeholder="Skill name (e.g. Python)"
            value={newSkill.name}
            onChange={e => setNewSkill({ ...newSkill, name: e.target.value })}
            onKeyDown={handleKeyDown}
          />
          <select value={newSkill.level} onChange={e => setNewSkill({ ...newSkill, level: e.target.value })}>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
          <button className="primary" onClick={addSkill}>Add</button>
        </div>

        {skills.length === 0 ? (
          <p className="text-muted text-sm">No skills yet — add some above.</p>
        ) : (
          <ul className="skill-list">
            {skills.map(skill => (
              <li key={skill._id} className="skill-item">
                <span className="skill-name">{skill.name}</span>
                <span className={`badge badge-${skill.level}`}>{skill.level}</span>
                <button className="danger" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => removeSkill(skill._id)}>Remove</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="card mb-2">
        <div className="card-title">Analyze Gap</div>
        {error && <div className="alert alert-error">{error}</div>}
        <div className="form-row mb-2">
          <input
            placeholder="Target Role (e.g. Software Engineer)"
            value={targetRole}
            onChange={e => setTargetRole(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && analyze()}
          />
          <button className="primary" onClick={analyze} disabled={loading}>
            {loading ? 'Analyzing…' : 'Analyze'}
          </button>
        </div>
        <div className="role-chips">
          {ROLE_SUGGESTIONS.map(r => (
            <button
              key={r}
              className={targetRole === r ? 'secondary' : 'ghost'}
              style={{ fontSize: 12, padding: '4px 10px' }}
              onClick={() => setTargetRole(r)}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {analysis && (
        <div className="card">
          <div className="flex justify-between items-center mb-2">
            <div className="card-title" style={{ marginBottom: 0 }}>Results — {analysis.targetRole}</div>
            <span style={{ fontSize: 22, fontWeight: 700, color: analysis.overallMatchPercent >= 70 ? 'var(--success)' : 'var(--warning)' }}>
              {analysis.overallMatchPercent}% match
            </span>
          </div>

          <div className="progress-wrap mb-2">
            <div className="progress-bar" style={{ width: `${analysis.overallMatchPercent}%`, background: analysis.overallMatchPercent >= 70 ? 'var(--success)' : 'var(--warning)' }} />
          </div>

          {analysis.missingSkills.length > 0 && (
            <>
              <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, marginTop: 16 }}>Missing Skills</h3>
              <ul className="skill-list mb-2">
                {analysis.missingSkills.map(s => (
                  <li key={s.name} className="skill-item">
                    <span className="skill-name">{s.name}</span>
                    <span className={`badge badge-${s.priority}`}>{s.priority} priority</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {analysis.matchedSkills.length > 0 && (
            <>
              <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Skills You Have</h3>
              <ul className="skill-list mb-2">
                {analysis.matchedSkills.map(s => (
                  <li key={s.name} className="skill-item">
                    <span className="skill-name">{s.name}</span>
                    <span className="badge badge-advanced">matched</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {analysis.missingSkills.length > 0 && (
            pathGenerated ? (
              <div className="alert alert-success">Learning path generated! Check the Learning Path page.</div>
            ) : (
              <button className="primary" onClick={generatePath}>Generate Learning Path</button>
            )
          )}
        </div>
      )}
    </>
  );
}
