import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const PLATFORM_EMOJI = { zomato: '🔴', swiggy: '🟠', blinkit: '🟡' };

export default function SessionCard({ session }) {
  const itemCountLabel = session.itemCount != null ? `${session.itemCount} items` : '';
  const timeAgo = getTimeAgo(session.createdAt);

  return (
    <Link to={`/session/${session.id}`} className="session-card" id={`session-${session.id}`}>
      <div className="session-card__top">
        <div className="session-card__platform">
          <span className="session-card__emoji">{PLATFORM_EMOJI[session.platform] || '🍽️'}</span>
          <span className="session-card__platform-name">{capitalize(session.platform)}</span>
        </div>
        <StatusBadge status={session.status} />
      </div>

      <div className="session-card__restaurant">{session.restaurantName}</div>

      <div className="session-card__meta">
        <span>🏠 {session.hostName}</span>
        {itemCountLabel && <span>{itemCountLabel}</span>}
        <span>🕐 {timeAgo}</span>
      </div>

      <div className="session-card__fee">
        <span className="session-card__fee-label">Delivery Fee</span>
        <span className="session-card__fee-val">₹{session.deliveryFee}</span>
      </div>

      <div className="session-card__arrow">→</div>

      <style>{`
        .session-card {
          display: block;
          background: #000;
          border: 1px solid #000;
          padding: 1.5rem;
          position: relative;
          text-decoration: none;
          transition: transform 140ms ease, box-shadow 140ms ease;
          overflow: hidden;
        }
        .session-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 3px; height: 100%;
          background: #FF5A5F;
          transform: scaleY(0);
          transform-origin: bottom;
          transition: transform 200ms ease;
        }
        .session-card:hover { transform: translateY(-2px); }
        .session-card:hover::before { transform: scaleY(1); }

        .session-card__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.75rem;
        }
        .session-card__platform {
          display: flex; align-items: center; gap: 0.4rem;
        }
        .session-card__emoji { font-size: 1rem; }
        .session-card__platform-name {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #888;
        }

        .session-card__restaurant {
          font-size: 1.2rem;
          font-weight: 800;
          color: #fff;
          margin-bottom: 0.6rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .session-card__meta {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          font-size: 0.75rem;
          color: #666;
          margin-bottom: 1rem;
        }

        .session-card__fee {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
        }
        .session-card__fee-label {
          font-size: 0.7rem;
          color: #555;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .session-card__fee-val {
          font-size: 1.1rem;
          font-weight: 900;
          color: #FF5A5F;
        }

        .session-card__arrow {
          position: absolute;
          bottom: 1.25rem;
          right: 1.25rem;
          font-size: 1.2rem;
          color: #333;
          transition: 200ms ease;
        }
        .session-card:hover .session-card__arrow {
          color: #FF5A5F;
          transform: translateX(4px);
        }
      `}</style>
    </Link>
  );
}

function capitalize(s) { return s ? s[0].toUpperCase() + s.slice(1) : ''; }

function getTimeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1)  return 'just now';
  if (m < 60) return `${m}m ago`;
  return `${Math.floor(m / 60)}h ago`;
}
