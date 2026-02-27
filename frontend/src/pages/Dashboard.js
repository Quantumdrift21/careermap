import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI, skillsAPI, learningPathAPI } from '../services/api';

export default function Dashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [learningPath, setLearningPath] = useState(null);
  const [historyCount, setHistoryCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      authAPI.getProfile(),
      learningPathAPI.get(),
      skillsAPI.getHistory(),
    ]).then(([profileRes, pathRes, historyRes]) => {
      setProfile(profileRes.data);
      setLearningPath(pathRes.data);
      setHistoryCount(historyRes.data?.length ?? 0);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const skillCount = profile?.skills?.length ?? 0;
  const pathProgress = learningPath?.progress ?? null;
  const pathRole = learningPath?.targetRole ?? null;
  const stepsTotal = learningPath?.steps?.length ?? 0;
  const stepsComplete = learningPath?.steps?.filter(s => s.completed).length ?? 0;

  return (
    <>
      <div className="page-header">
        <h1>Welcome back, {user?.name}</h1>
        <p>{profile?.university ? `${profile.major} · ${profile.university}` : 'Your career hub'}</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Skills Tracked</span>
          <span className="stat-value">{loading ? '—' : skillCount}</span>
          <span className="stat-sub">in your profile</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Learning Progress</span>
          <span className="stat-value">{loading ? '—' : pathProgress !== null ? `${pathProgress}%` : '—'}</span>
          <span className="stat-sub">{pathRole ? `for ${pathRole}` : 'no path yet'}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Steps Complete</span>
          <span className="stat-value">{loading ? '—' : pathProgress !== null ? `${stepsComplete}/${stepsTotal}` : '—'}</span>
          <span className="stat-sub">learning steps</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Analyses Run</span>
          <span className="stat-value">{loading ? '—' : historyCount}</span>
          <span className="stat-sub">skill gap reports</span>
        </div>
      </div>

      {learningPath && (
        <div className="card mb-2">
          <div className="card-title">Current Learning Path — {learningPath.targetRole}</div>
          <div className="progress-wrap">
            <div className="progress-bar" style={{ width: `${learningPath.progress}%` }} />
          </div>
          <p className="progress-label">{learningPath.progress}% complete · {stepsComplete} of {stepsTotal} steps done</p>
        </div>
      )}

      <div className="quick-links">
        <Link to="/skills" className="quick-link-card">
          <div className="ql-icon">🎯</div>
          <div className="ql-title">Skill Gap Analysis</div>
          <div className="ql-desc">Find what skills you need for your target role</div>
        </Link>
        <Link to="/learning-path" className="quick-link-card">
          <div className="ql-icon">📚</div>
          <div className="ql-title">My Learning Path</div>
          <div className="ql-desc">Track your progress through curated resources</div>
        </Link>
        <Link to="/job-market" className="quick-link-card">
          <div className="ql-icon">📈</div>
          <div className="ql-title">Job Market Trends</div>
          <div className="ql-desc">See what skills are in demand right now</div>
        </Link>
        <Link to="/history" className="quick-link-card">
          <div className="ql-icon">🕐</div>
          <div className="ql-title">Analysis History</div>
          <div className="ql-desc">Review your past skill gap reports</div>
        </Link>
        <Link to="/profile" className="quick-link-card">
          <div className="ql-icon">👤</div>
          <div className="ql-title">My Profile</div>
          <div className="ql-desc">Update your name, university, and major</div>
        </Link>
      </div>
    </>
  );
}
