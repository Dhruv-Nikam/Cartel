import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSessionCtx } from '../context/SessionContext';
import { useAuth } from '../context/AuthContext';
import SessionCard from '../components/SessionCard';
import { mock } from '../mockDb';

export default function Dashboard() {
  const { user } = useAuth();
  const { sessions, loadSessions } = useSessionCtx();

  useEffect(() => { loadSessions(); }, [loadSessions]);

  // Enrich sessions with item counts for display
  const enriched = sessions.map(s => ({
    ...s,
    itemCount: mock.getItems(s.id).length,
  }));

  const activeSessions = enriched.filter(s => s.status !== 'placed');
  const pastSessions   = enriched.filter(s => s.status === 'placed');

  return (
    <div className="page dashboard">
      <div className="container">
        {/* Header */}
        <div className="dashboard__header">
          <div>
            <h2 className="dashboard__greeting">
              Hey, {user?.displayName?.split(' ')[0]} 👋
            </h2>
            <p className="dashboard__sub">
              {activeSessions.length > 0
                ? `${activeSessions.length} active session${activeSessions.length > 1 ? 's' : ''} right now`
                : 'No active sessions. Start one or join with a code.'}
            </p>
          </div>
          <div className="dashboard__header-actions">
            <Link to="/session/new" className="btn btn-primary" id="dashboard-new-session">
              + New Session
            </Link>
            <JoinByCode />
          </div>
        </div>

        {/* Live sessions */}
        {activeSessions.length > 0 && (
          <section className="dashboard__section">
            <div className="dashboard__section-label">
              <span className="dashboard__section-dot" />
              LIVE SESSIONS
            </div>
            <div className="session-grid">
              {activeSessions.map(s => <SessionCard key={s.id} session={s} />)}
            </div>
          </section>
        )}

        {/* Empty state */}
        {activeSessions.length === 0 && (
          <div className="dashboard__empty">
            <div className="dashboard__empty-icon">⬡</div>
            <h3>No active sessions</h3>
            <p>Create one to start aggregating orders with your group.</p>
            <Link to="/session/new" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
              + Create Session
            </Link>
          </div>
        )}

        {/* Past sessions */}
        {pastSessions.length > 0 && (
          <section className="dashboard__section" style={{ marginTop: '3rem' }}>
            <div className="dashboard__section-label" style={{ color: '#888' }}>
              PAST ORDERS
            </div>
            <div className="session-grid">
              {pastSessions.map(s => <SessionCard key={s.id} session={s} />)}
            </div>
          </section>
        )}
      </div>

      <style>{`
        .dashboard { padding-top: 84px; padding-bottom: 4rem; }
        .dashboard__header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: wrap;
          padding: 2rem 0 2.5rem;
          border-bottom: 1px solid #e0e0e0;
          margin-bottom: 2.5rem;
        }
        .dashboard__greeting {
          font-size: 2rem;
          font-weight: 900;
          color: #000;
          letter-spacing: -0.02em;
        }
        .dashboard__sub {
          color: #888;
          font-size: 0.9rem;
          margin-top: 0.35rem;
        }
        .dashboard__header-actions {
          display: flex; gap: 0.75rem; flex-wrap: wrap; align-items: center;
        }
        .dashboard__section-label {
          display: flex; align-items: center; gap: 0.5rem;
          font-size: 0.68rem; font-weight: 800;
          letter-spacing: 0.12em; color: #FF5A5F;
          text-transform: uppercase; margin-bottom: 1.25rem;
        }
        .dashboard__section-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #FF5A5F;
          animation: pulse 2s ease-in-out infinite;
          flex-shrink: 0;
        }
        .session-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1rem;
        }
        .dashboard__empty {
          text-align: center;
          padding: 6rem 1rem;
          border: 1px dashed #ddd;
        }
        .dashboard__empty-icon {
          font-size: 4rem;
          color: #e0e0e0;
          margin-bottom: 1rem;
        }
        .dashboard__empty h3 { color: #000; margin-bottom: 0.5rem; }
        .dashboard__empty p  { color: #aaa; font-size: 0.9rem; }
      `}</style>
    </div>
  );
}

// ── Quick join by code ─────────────────────────────────────────
function JoinByCode() {
  const [open, setOpen] = React.useState(false);
  const [code, setCode] = React.useState('');
  const { joinSession } = useSessionCtx();
  const navigate        = useNavigate();

  const handle = (e) => {
    e.preventDefault();
    const id = code.trim().toUpperCase();
    if (!id) return;
    joinSession(id);
    navigate(`/session/${id}`);
  };

  if (!open) return (
    <button className="btn btn-ghost" onClick={() => setOpen(true)} id="join-code-btn">
      Join with Code
    </button>
  );

  return (
    <form onSubmit={handle} className="join-code-form">
      <input
        className="input join-code-input"
        value={code}
        onChange={e => setCode(e.target.value.toUpperCase())}
        placeholder="ABC123XY"
        maxLength={8}
        autoFocus
      />
      <button type="submit" className="btn btn-primary btn-sm">Go →</button>
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>✕</button>
      <style>{`
        .join-code-form { display: flex; gap: 0.5rem; align-items: center; }
        .join-code-input {
          width: 130px; padding: 0.6rem 0.75rem;
          font-family: 'Courier New', monospace;
          font-weight: 700; letter-spacing: 0.1em;
          text-transform: uppercase;
        }
      `}</style>
    </form>
  );
}
