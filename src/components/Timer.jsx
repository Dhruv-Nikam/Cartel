import React, { useState, useEffect } from 'react';

function formatTime(ms) {
  if (ms <= 0) return '00:00';
  const totalSec = Math.floor(ms / 1000);
  const m = Math.floor(totalSec / 60).toString().padStart(2, '0');
  const s = (totalSec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function Timer({ expiresAt, onExpire }) {
  const [remaining, setRemaining] = useState(() => {
    return Math.max(0, new Date(expiresAt).getTime() - Date.now());
  });

  useEffect(() => {
    if (remaining <= 0) { onExpire?.(); return; }
    const id = setInterval(() => {
      const left = Math.max(0, new Date(expiresAt).getTime() - Date.now());
      setRemaining(left);
      if (left <= 0) { clearInterval(id); onExpire?.(); }
    }, 1000);
    return () => clearInterval(id);
  }, [expiresAt, onExpire]);

  const isWarning = remaining > 0 && remaining < 2 * 60 * 1000; // last 2 min
  const isDone    = remaining <= 0;

  return (
    <div className={`timer ${isWarning ? 'timer--warn' : ''} ${isDone ? 'timer--done' : ''}`}>
      <span className="timer__icon">{isDone ? '⏱' : '⏳'}</span>
      <span className="timer__val">{isDone ? 'Expired' : formatTime(remaining)}</span>
      <style>{`
        .timer {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.25rem 0.75rem;
          border: 1px solid #333;
          background: #111;
          font-size: 0.85rem;
          font-weight: 700;
          color: #fff;
          font-family: 'Courier New', monospace;
          letter-spacing: 0.04em;
          transition: 300ms ease;
        }
        .timer--warn {
          border-color: #FF5A5F;
          color: #FF5A5F;
          animation: timerPulse 1s ease-in-out infinite;
        }
        .timer--done {
          border-color: #555;
          color: #555;
        }
        .timer__icon { font-size: 0.75rem; }
        @keyframes timerPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
