import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSessionCtx } from '../context/SessionContext';
import { useAuth } from '../context/AuthContext';
import { useSplitBill } from '../hooks/useSplitBill';
import BillTable from '../components/BillTable';
import StatusBadge from '../components/StatusBadge';

export default function BillSummary() {
  const { id }    = useParams();
  const navigate  = useNavigate();
  const { user }  = useAuth();
  const { session, items, joinSession, leaveSession } = useSessionCtx();

  useEffect(() => {
    joinSession(id);
    return () => leaveSession();
  }, [id]); // eslint-disable-line

  const { rows, grandSubtotal, grandTotal } = useSplitBill(
    items,
    session?.deliveryFee ?? 0,
    session?.taxRate ?? 0
  );

  const isHost  = user?.uid === session?.hostId;
  const myRow   = rows.find(r => r.uid === user?.uid);

  if (!session) return (
    <div style={{ minHeight: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span className="spinner" />
    </div>
  );

  const handlePrint = () => window.print();

  return (
    <div className="bs-page">
      <div className="container">
        {/* Header */}
        <div className="bs-header">
          <div className="bs-header__left">
            <Link to={`/session/${id}`} className="bs-back">← Back to Session</Link>
            <h2 className="bs-title">Bill Summary</h2>
            <p className="bs-restaurant">
              {session.restaurantName} · <StatusBadge status={session.status} />
            </p>
          </div>
          <div className="bs-header__right">
            <button className="btn btn-ghost btn-sm" onClick={handlePrint} id="print-bill-btn">
              🖨️ Print / Share
            </button>
            {isHost && session.status !== 'placed' && (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => navigate(`/session/${id}`)}
              >
                ← Go to Room
              </button>
            )}
          </div>
        </div>

        {/* My Highlight Card */}
        {myRow && (
          <div className="bs-my-card anim-fadeUp">
            <div className="bs-my-card__eyebrow">YOUR TOTAL</div>
            <div className="bs-my-card__amount">₹{myRow.total.toFixed(2)}</div>
            <div className="bs-my-card__breakdown">
              <span>₹{myRow.subtotal.toFixed(2)} items</span>
              <span>+ ₹{myRow.deliveryShare.toFixed(2)} delivery</span>
              <span>+ ₹{myRow.taxShare.toFixed(2)} tax</span>
            </div>
          </div>
        )}

        {/* Full table */}
        <div className="bs-table-wrap">
          <div className="bs-table-label">FULL BREAKDOWN</div>
          <BillTable
            rows={rows}
            grandSubtotal={grandSubtotal}
            grandTotal={grandTotal}
            deliveryFee={session.deliveryFee}
            taxRate={session.taxRate}
          />
        </div>

        {/* Session details */}
        <div className="bs-details">
          <div className="bs-details__row">
            <span>Session Code</span>
            <span className="mono">{id}</span>
          </div>
          <div className="bs-details__row">
            <span>Platform</span>
            <span>{capitalize(session.platform)}</span>
          </div>
          <div className="bs-details__row">
            <span>Host</span>
            <span>{session.hostName}</span>
          </div>
          <div className="bs-details__row">
            <span>Total Items</span>
            <span>{items.length}</span>
          </div>
          <div className="bs-details__row">
            <span>Participants</span>
            <span>{rows.length}</span>
          </div>
          <div className="bs-details__row">
            <span>Delivery Fee</span>
            <span>₹{session.deliveryFee.toFixed(2)}</span>
          </div>
          <div className="bs-details__row bs-details__row--total">
            <span>Grand Total</span>
            <span>₹{grandTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Savings callout */}
        {rows.length > 1 && (
          <div className="bs-savings">
            <div className="bs-savings__icon">💰</div>
            <div>
              <div className="bs-savings__title">
                Each person saved ₹{(session.deliveryFee - session.deliveryFee / rows.length).toFixed(2)}
              </div>
              <div className="bs-savings__sub">
                vs. ordering individually — {rows.length} separate delivery fees avoided.
              </div>
            </div>
          </div>
        )}

        <div style={{ marginTop: '2rem' }}>
          <Link to="/dashboard" className="btn btn-dark">← Back to Dashboard</Link>
        </div>
      </div>

      <style>{`
        .bs-page { padding-top: 84px; padding-bottom: 5rem; background: #fff; }
        .bs-header {
          display: flex; align-items: flex-start;
          justify-content: space-between; flex-wrap: wrap; gap: 1rem;
          padding: 2rem 0 2.5rem;
          border-bottom: 1px solid #e0e0e0;
          margin-bottom: 2rem;
        }
        .bs-back {
          font-size: 0.8rem; color: #888; font-weight: 600;
          text-decoration: none; display: block; margin-bottom: 0.75rem;
        }
        .bs-back:hover { color: #000; }
        .bs-title { font-size: 2rem; font-weight: 900; color: #000; margin-bottom: 0.4rem; }
        .bs-restaurant {
          font-size: 0.9rem; color: #888;
          display: flex; align-items: center; gap: 0.75rem;
        }
        .bs-header__right { display: flex; gap: 0.75rem; align-items: center; }

        .bs-my-card {
          background: #000; color: #fff;
          padding: 2rem 2.5rem;
          margin-bottom: 2rem;
          border: 1px solid #000;
          display: flex; flex-direction: column;
        }
        .bs-my-card__eyebrow {
          font-size: 0.65rem; font-weight: 800;
          letter-spacing: 0.12em; color: #FF5A5F;
          text-transform: uppercase; margin-bottom: 0.5rem;
        }
        .bs-my-card__amount {
          font-size: clamp(2.5rem, 6vw, 4rem);
          font-weight: 900; color: #FF5A5F;
          letter-spacing: -0.03em; line-height: 1;
          margin-bottom: 1rem;
        }
        .bs-my-card__breakdown {
          display: flex; gap: 1.5rem; flex-wrap: wrap;
          font-size: 0.82rem; color: #555;
        }

        .bs-table-wrap {
          background: #000;
          border: 1px solid #000;
          margin-bottom: 2rem;
          overflow: hidden;
        }
        .bs-table-label {
          padding: 0.875rem 1rem;
          font-size: 0.65rem; font-weight: 800;
          letter-spacing: 0.12em; color: #555;
          text-transform: uppercase;
          border-bottom: 1px solid #1a1a1a;
        }

        .bs-details {
          border: 1px solid #e8e8e8;
          margin-bottom: 2rem;
        }
        .bs-details__row {
          display: flex; justify-content: space-between;
          align-items: center; padding: 0.875rem 1.25rem;
          font-size: 0.875rem; color: #666;
          border-bottom: 1px solid #f0f0f0;
        }
        .bs-details__row:last-child { border-bottom: none; }
        .bs-details__row--total {
          font-weight: 800; font-size: 1rem; color: #000;
          background: #f9f9f9;
        }
        .bs-details__row--total span:last-child { color: #FF5A5F; }

        .bs-savings {
          background: #f0fff4;
          border: 1px solid #86efac;
          padding: 1.25rem 1.5rem;
          display: flex; gap: 1rem; align-items: flex-start;
          margin-bottom: 1.5rem;
        }
        .bs-savings__icon { font-size: 1.5rem; flex-shrink: 0; }
        .bs-savings__title { font-size: 0.95rem; font-weight: 800; color: #166534; margin-bottom: 0.25rem; }
        .bs-savings__sub { font-size: 0.8rem; color: #4ade80; }

        @media print {
          .bs-header__right, .btn { display: none !important; }
          .bs-page { padding-top: 1rem; }
        }
      `}</style>
    </div>
  );
}

function capitalize(s) { return s ? s[0].toUpperCase() + s.slice(1) : ''; }
