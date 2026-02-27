import React, { useEffect, useState } from 'react';
import { learningPathAPI } from '../services/api';

export default function LearningPath() {
  const [path, setPath] = useState(null);

  useEffect(() => {
    learningPathAPI.get().then(({ data }) => setPath(data));
  }, []);

  const completeStep = async (stepId) => {
    const { data } = await learningPathAPI.completeStep(stepId);
    setPath(data);
  };

  if (!path) return <p>No learning path yet. Run a Skill Gap Analysis first.</p>;

  return (
    <div>
      <h1>Learning Path: {path.targetRole}</h1>
      <p>Progress: {path.progress}%</p>
      <div style={{ background: '#eee', height: 20, borderRadius: 10 }}>
        <div style={{ background: '#4CAF50', width: `${path.progress}%`, height: '100%', borderRadius: 10 }} />
      </div>
      <ul>
        {path.steps.map(step => (
          <li key={step._id} style={{ textDecoration: step.completed ? 'line-through' : 'none' }}>
            <strong>{step.skill}</strong> — {step.resource} ({step.resourceType}, ~{step.estimatedHours}h)
            {!step.completed && <button onClick={() => completeStep(step._id)}>Mark Complete</button>}
          </li>
        ))}
      </ul>
    </div>
  );
}
