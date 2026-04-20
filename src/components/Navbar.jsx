import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => { signOut(); navigate('/'); };

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link to={user ? '/dashboard' : '/'} className="navbar__logo">
          <span className="navbar__logo-icon">⬡</span>
          <span className="navbar__logo-text">CARTEL</span>
        </Link>

        <div className="navbar__right">
          {user ? (
            <>
              <div className="navbar__user">
                <span className="navbar__user-dot" />
                <span className="navbar__user-name">{user.displayName}</span>
                {user.room && <span className="navbar__user-room">· {user.room}</span>}
              </div>
              <Link to="/session/new" className="btn btn-primary btn-sm hide-mobile">
                + New Session
              </Link>
              <button onClick={handleSignOut} className="btn btn-ghost btn-sm">
                Sign Out
              </button>
            </>
          ) : (
            <Link to="/auth" className="btn btn-primary btn-sm">Join / Sign In</Link>
          )}
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: 64px;
          background: #000;
          border-bottom: 1px solid #1a1a1a;
          z-index: 1000;
          display: flex;
          align-items: center;
        }
        .navbar__inner {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .navbar__logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
        }
        .navbar__logo-icon {
          font-size: 1.4rem;
          color: #FF5A5F;
          line-height: 1;
        }
        .navbar__logo-text {
          font-size: 1.1rem;
          font-weight: 900;
          letter-spacing: 0.18em;
          color: #fff;
          font-family: 'Inter', sans-serif;
        }
        .navbar__right {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .navbar__user {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.35rem 0.75rem;
          border: 1px solid #222;
        }
        .navbar__user-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: #FF5A5F;
          animation: pulse 2s ease-in-out infinite;
          flex-shrink: 0;
        }
        .navbar__user-name {
          font-size: 0.82rem;
          font-weight: 700;
          color: #fff;
        }
        .navbar__user-room {
          font-size: 0.75rem;
          color: #666;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @media (max-width: 480px) {
          .navbar__user { display: none; }
        }
      `}</style>
    </nav>
  );
}
