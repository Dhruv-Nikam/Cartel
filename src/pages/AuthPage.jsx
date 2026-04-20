import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const { signIn } = useAuth();
  const navigate   = useNavigate();
  const location   = useLocation();
  const from       = location.state?.from?.pathname || '/dashboard';
  const isDemo     = new URLSearchParams(location.search).get('demo') === '1';

  const [form, setForm]   = useState({ displayName: isDemo ? 'Demo User' : '', room: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.displayName.trim();
    if (!name || name.length < 2) return setError('Enter at least 2 characters for your name.');
    setLoading(true);
    signIn({ displayName: name, room: form.room.trim() });
    navigate(from, { replace: true });
  };

  return (
    <div className="auth-page">
      <div className="auth-box anim-scaleIn">
        <div className="auth-box__logo">
          <span style={{ fontSize: '1.8rem', color: '#FF5A5F' }}>⬡</span>
          <span className="auth-box__logo-text">CARTEL</span>
        </div>

        <h2 className="auth-box__title">
          {isDemo ? 'Enter Demo Mode' : 'Join the Cartel'}
        </h2>
        <p className="auth-box__subtitle">
          No account needed — just pick a name and you're in.
        </p>

        <form onSubmit={handleSubmit} className="auth-form" autoComplete="off">
          <div className="input-group">
            <label className="input-label" htmlFor="displayName">Your Name / Nickname</label>
            <input
              id="displayName"
              name="displayName"
              className="input input-dark"
              value={form.displayName}
              onChange={handleChange}
              placeholder="e.g. Arjun, Room 204"
              autoFocus
              maxLength={30}
            />
          </div>

          <div className="input-group" style={{ marginTop: '1rem' }}>
            <label className="input-label" htmlFor="room">Room / Block (optional)</label>
            <input
              id="room"
              name="room"
              className="input input-dark"
              value={form.room}
              onChange={handleChange}
              placeholder="e.g. A-204"
              maxLength={20}
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button
            type="submit"
            id="auth-submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: '100%', marginTop: '1.5rem' }}
          >
            {loading ? <span className="spinner" /> : 'Continue →'}
          </button>
        </form>

        <div className="auth-note">
          <span>🔒</span>
          <span>Your name is only visible inside your session. No data is stored externally.</span>
        </div>
      </div>

      <style>{`
        .auth-page {
          min-height: 100vh;
          background: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1rem;
          background-image:
            linear-gradient(rgba(255,90,95,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,90,95,0.04) 1px, transparent 1px);
          background-size: 48px 48px;
        }
        .auth-box {
          width: 100%;
          max-width: 440px;
          background: #0a0a0a;
          border: 1px solid #222;
          padding: 2.5rem;
        }
        .auth-box__logo {
          display: flex; align-items: center; gap: 0.6rem;
          margin-bottom: 2rem;
        }
        .auth-box__logo-text {
          font-size: 1.1rem; font-weight: 900;
          letter-spacing: 0.18em; color: #fff;
        }
        .auth-box__title {
          color: #fff;
          font-size: 1.6rem;
          margin-bottom: 0.5rem;
        }
        .auth-box__subtitle {
          color: #666;
          font-size: 0.875rem;
          margin-bottom: 2rem;
          line-height: 1.6;
        }
        .auth-form { display: flex; flex-direction: column; }
        .auth-error {
          font-size: 0.8rem;
          color: #FF5A5F;
          margin-top: 0.75rem;
          font-weight: 600;
        }
        .auth-note {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          margin-top: 1.5rem;
          padding: 0.875rem;
          background: #111;
          border: 1px solid #1f1f1f;
          font-size: 0.75rem;
          color: #555;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
}
