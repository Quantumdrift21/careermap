import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Welcome, {user?.name}</h1>
      <nav>
        <Link to="/skills">Skill Gap Analysis</Link>
        <Link to="/learning-path">My Learning Path</Link>
        <Link to="/job-market">Job Market Trends</Link>
        <button onClick={logout}>Logout</button>
      </nav>
      <section>
        <h2>Your Career Dashboard</h2>
        <p>Analyze your skill gaps, explore trending jobs, and follow your personalized learning path.</p>
      </section>
    </div>
  );
}
