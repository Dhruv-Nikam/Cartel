import React from 'react';

const STATUS_CONFIG = {
  open:   { label: 'Open',   color: '#FF5A5F', dot: true  },
  locked: { label: 'Locked', color: '#fff',    dot: false },
  placed: { label: 'Placed', color: '#888',    dot: false },
};

export default function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.open;
  return (
    <span className="status-badge" style={{ color: cfg.color, borderColor: cfg.color }}>
      {cfg.dot && <span className="status-badge__dot" style={{ background: cfg.color }} />}
      {cfg.label}
      <style>{`
        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.2rem 0.65rem;
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border: 1px solid;
          font-family: 'Inter', sans-serif;
        }
        .status-badge__dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          animation: pulse 1.8s ease-in-out infinite;
          flex-shrink: 0;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </span>
  );
}
