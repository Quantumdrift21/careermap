import React, { useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, login, token } = useAuth();
  const [form, setForm] = useState({ name: '', university: '', major: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    authAPI.getProfile().then(({ data }) => {
      setForm({ name: data.name || '', university: data.university || '', major: data.major || '' });
    }).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setSaving(true);
    try {
      const { data } = await authAPI.updateProfile(form);
      login({ ...user, name: data.name }, token);
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  const set = (field) => (e) => {
    setSuccess(false);
    setForm({ ...form, [field]: e.target.value });
  };

  if (loading) return <p className="text-muted">Loading…</p>;

  return (
    <>
      <div className="page-header">
        <h1>My Profile</h1>
        <p>Update your personal details.</p>
      </div>

      <div className="card" style={{ maxWidth: 520 }}>
        <div className="card-title">Account Details</div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">Profile updated successfully.</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              placeholder="Jane Smith"
              value={form.name}
              onChange={set('name')}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              style={{ opacity: 0.6, cursor: 'not-allowed' }}
            />
            <span className="text-muted text-sm">Email cannot be changed.</span>
          </div>

          <div className="form-row">
            <div className="form-group flex-1">
              <label>University</label>
              <input
                placeholder="MIT"
                value={form.university}
                onChange={set('university')}
              />
            </div>
            <div className="form-group flex-1">
              <label>Major</label>
              <input
                placeholder="Computer Science"
                value={form.major}
                onChange={set('major')}
              />
            </div>
          </div>

          <button type="submit" className="primary" disabled={saving}>
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </form>
      </div>

      <div className="card mt-2" style={{ maxWidth: 520 }}>
        <div className="card-title">Account Info</div>
        <div className="profile-info-row">
          <span className="text-muted text-sm">Email</span>
          <span style={{ fontSize: 14, fontWeight: 500 }}>{user?.email}</span>
        </div>
        <div className="profile-info-row">
          <span className="text-muted text-sm">University</span>
          <span style={{ fontSize: 14, fontWeight: 500 }}>{form.university || '—'}</span>
        </div>
        <div className="profile-info-row">
          <span className="text-muted text-sm">Major</span>
          <span style={{ fontSize: 14, fontWeight: 500 }}>{form.major || '—'}</span>
        </div>
      </div>
    </>
  );
}
