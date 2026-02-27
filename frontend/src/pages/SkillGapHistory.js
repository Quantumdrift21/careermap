import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { skillsAPI } from '../services/api';

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function SkillGapHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    skillsAPI.getHistory()
      .then(({ data }) => setHistory(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-muted">Loading…</p>;

  return (
    <>
      <div className="page-header">
        <h1>Analysis History</h1>
        <p>Past skill gap analyses for all your target roles.</p>
      </div>

      {history.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 40 }}>
          <p className="text-muted" style={{ marginBottom: 16 }}>No analyses yet.</p>
          <Link to="/skills" className="btn primary">Run Your First Analysis</Link>
        </div>
      ) : (
        <div className="history-list">
          {history.map((item) => {
            const isOpen = expanded === item._id;
            return (
              <div key={item._id} className="card history-card">
                <div
                  className="history-header"
                  onClick={() => setExpanded(isOpen ? null : item._id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setExpanded(isOpen ? null : item._id)}
                >
                  <div className="history-meta">
                    <span className="history-role">{item.targetRole}</span>
                    <span className="text-muted text-sm">{formatDate(item.analyzedAt)}</span>
                  </div>
                  <div className="history-right">
                    <span
                      className="history-match"
                      style={{ color: item.overallMatchPercent >= 70 ? 'var(--success)' : 'var(--warning)' }}
                    >
                      {item.overallMatchPercent}% match
                    </span>
                    <span className="history-chevron">{isOpen ? '▲' : '▼'}</span>
                  </div>
                </div>

                {isOpen && (
                  <div className="history-body">
                    <div className="progress-wrap" style={{ marginBottom: 12 }}>
                      <div
                        className="progress-bar"
                        style={{
                          width: `${item.overallMatchPercent}%`,
                          background: item.overallMatchPercent >= 70 ? 'var(--success)' : 'var(--warning)',
                        }}
                      />
                    </div>

                    {item.matchedSkills?.length > 0 && (
                      <div className="history-section">
                        <h4 className="history-section-title">Matched ({item.matchedSkills.length})</h4>
                        <div className="badge-row">
                          {item.matchedSkills.map(s => (
                            <span key={s.name} className="badge badge-advanced">{s.name}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {item.missingSkills?.length > 0 && (
                      <div className="history-section">
                        <h4 className="history-section-title">Missing ({item.missingSkills.length})</h4>
                        <div className="badge-row">
                          {item.missingSkills.map(s => (
                            <span key={s.name} className={`badge badge-${s.priority}`}>{s.name}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    <Link to="/skills" className="btn secondary" style={{ marginTop: 12, fontSize: 13 }}>
                      Re-run Analysis
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
