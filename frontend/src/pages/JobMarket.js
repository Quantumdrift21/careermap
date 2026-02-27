import React, { useEffect, useState } from 'react';
import { jobMarketAPI } from '../services/api';

const SUGGESTED_ROLES = [
  'Software Engineer', 'Frontend Developer', 'Backend Developer', 'Fullstack Developer',
  'Data Scientist', 'Data Analyst', 'Data Engineer', 'Machine Learning Engineer',
  'DevOps Engineer', 'Cloud Architect', 'Cybersecurity Analyst', 'Product Manager',
  'UX Designer', 'Mobile Developer',
];

export default function JobMarket() {
  const [trending, setTrending] = useState([]);
  const [role, setRole] = useState('');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    jobMarketAPI.getTrending().then(({ data }) => setTrending(data));
  }, []);

  const search = async (searchRole) => {
    const q = (searchRole || role).trim();
    if (!q) return;
    setRole(q);
    setLoading(true);
    setSearched(true);
    try {
      const { data } = await jobMarketAPI.getByRole(q);
      setJobs(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <h1>Job Market Insights</h1>
        <p>Explore trending skills and find roles that match your goals.</p>
      </div>

      <div className="card mb-2">
        <div className="card-title">Trending Skills</div>
        <ul className="trending-list">
          {trending.map(skill => (
            <li key={skill.name} className="trending-item">
              <span style={{ fontWeight: 500 }}>{skill.name}</span>
              <span className="growth">+{skill.demandGrowth} demand</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <div className="card-title">Jobs by Role</div>
        <div className="form-row mb-2">
          <input
            placeholder="e.g. Software Engineer"
            value={role}
            onChange={e => setRole(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && search()}
          />
          <button className="primary" onClick={() => search()} disabled={loading}>
            {loading ? 'Searching…' : 'Search'}
          </button>
        </div>

        <div className="role-chips mb-2">
          {SUGGESTED_ROLES.map(r => (
            <button
              key={r}
              className={role === r ? 'secondary' : 'ghost'}
              style={{ fontSize: 12, padding: '4px 10px' }}
              onClick={() => search(r)}
            >
              {r}
            </button>
          ))}
        </div>

        {searched && jobs.length === 0 && !loading && (
          <p className="text-muted text-sm">No jobs found for this role.</p>
        )}

        {jobs.length > 0 && (
          <ul className="job-list">
            {jobs.map((job, i) => (
              <li key={i} className="job-item">
                <div className="flex justify-between items-center">
                  <div className="job-title">{job.title}</div>
                  {job.salary && <span className="job-salary">{job.salary}</span>}
                </div>
                <div className="job-meta">{job.company} · {job.location}</div>
                {job.skills?.length > 0 && (
                  <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {job.skills.map(s => (
                      <span key={s} className="badge badge-intermediate">{s}</span>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
