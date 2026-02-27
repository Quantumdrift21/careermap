import React, { useEffect, useState } from 'react';
import { jobMarketAPI } from '../services/api';

export default function JobMarket() {
  const [trending, setTrending] = useState([]);
  const [role, setRole] = useState('');
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    jobMarketAPI.getTrending().then(({ data }) => setTrending(data));
  }, []);

  const search = async () => {
    const { data } = await jobMarketAPI.getByRole(role);
    setJobs(data);
  };

  return (
    <div>
      <h1>Job Market Insights</h1>
      <section>
        <h2>Trending Skills</h2>
        <ul>
          {trending.map(skill => (
            <li key={skill.name}>{skill.name} — {skill.demandGrowth} growth</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Jobs by Role</h2>
        <input placeholder="e.g. Software Engineer" value={role} onChange={e => setRole(e.target.value)} />
        <button onClick={search}>Search</button>
        <ul>
          {jobs.map((job, i) => (
            <li key={i}><strong>{job.title}</strong> at {job.company} — {job.location}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
