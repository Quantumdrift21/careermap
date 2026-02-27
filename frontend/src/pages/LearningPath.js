import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { learningPathAPI } from '../services/api';

export default function LearningPath() {
  const [path, setPath] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    learningPathAPI.get()
      .then(({ data }) => setPath(data))
      .finally(() => setLoading(false));
  }, []);

  const completeStep = async (stepId) => {
    const { data } = await learningPathAPI.completeStep(stepId);
    setPath(data);
  };

  if (loading) return <p className="text-muted">Loading…</p>;

  if (!path) return (
    <>
      <div className="page-header">
        <h1>My Learning Path</h1>
      </div>
      <div className="card" style={{ textAlign: 'center', padding: 40 }}>
        <p className="text-muted" style={{ marginBottom: 16 }}>No learning path yet.</p>
        <Link to="/skills" className="btn primary">Run Skill Gap Analysis</Link>
      </div>
    </>
  );

  const stepsComplete = path.steps.filter(s => s.completed).length;

  return (
    <>
      <div className="page-header">
        <h1>Learning Path</h1>
        <p>Target role: <strong>{path.targetRole}</strong></p>
      </div>

      <div className="card mb-2">
        <div className="flex justify-between items-center mb-1">
          <span className="card-title" style={{ marginBottom: 0 }}>Overall Progress</span>
          <span style={{ fontWeight: 700, color: 'var(--success)' }}>{path.progress}%</span>
        </div>
        <div className="progress-wrap">
          <div className="progress-bar" style={{ width: `${path.progress}%` }} />
        </div>
        <p className="progress-label">{stepsComplete} of {path.steps.length} steps completed</p>
      </div>

      <div className="card">
        <div className="card-title">Steps</div>
        <ul className="skill-list">
          {path.steps.map(step => (
            <li key={step._id} className="skill-item" style={{ opacity: step.completed ? 0.6 : 1 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, textDecoration: step.completed ? 'line-through' : 'none' }}>
                  {step.skill}
                </div>
                <div className="text-muted text-sm">
                  {step.resource} · {step.resourceType} · ~{step.estimatedHours}h
                </div>
              </div>
              {step.completed ? (
                <span className="badge badge-advanced">Done</span>
              ) : (
                <button className="secondary" style={{ fontSize: 12, padding: '4px 12px' }} onClick={() => completeStep(step._id)}>
                  Mark Complete
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
