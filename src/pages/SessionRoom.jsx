import React, { useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSessionCtx } from '../context/SessionContext';
import { useAuth } from '../context/AuthContext';
import { useSplitBill } from '../hooks/useSplitBill';
import AddItemForm from '../components/AddItemForm';
import ItemCard from '../components/ItemCard';
import StatusBadge from '../components/StatusBadge';
import Timer from '../components/Timer';

const PLATFORM_EMOJI = { zomato: '🔴', swiggy: '🟠', blinkit: '🟡' };

export default function SessionRoom() {
  const { id }    = useParams();
  const navigate  = useNavigate();
  const { user }  = useAuth();
  const {
    session, items, loading, error,
    joinSession, lockSession, placeOrder, leaveSession,
  } = useSessionCtx();

  // Join on mount (or re-enter)
  useEffect(() => {
    joinSession(id);
    return () => leaveSession();
  }, [id]); // eslint-disable-line

  // Split bill preview (memoized)
  const { rows, grandSubtotal, grandTotal } = useSplitBill(
    items,
    session?.deliveryFee ?? 0,
    session?.taxRate ?? 0
  );

  const isHost   = user?.uid === session?.hostId;
  const isLocked = session?.status === 'locked' || session?.status === 'placed';
  const isOpen   = session?.status === 'open';

  const handleLock = useCallback(() => {
    if (window.confirm('Lock the session? No more items can be added.')) {
      lockSession(id);
    }
  }, [id, lockSession]);

  const handlePlace = useCallback(() => {
    if (window.confirm('Mark order as placed? This finalises the session.')) {
      placeOrder(id);
      navigate(`/session/${id}/summary`);
    }
  }, [id, placeOrder, navigate]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(id).catch(() => {});
    // Simple visual feedback via DOM
    const el = document.getElementById('copy-code-btn');
    if (el) { el.textContent = 'Copied!'; setTimeout(() => { el.textContent = `📋 ${id}`; }, 1500); }
  };

  if (loading) return <PageLoader />;
  if (error)   return <PageError msg={error} />;
  if (!session) return <PageError msg="Session not found." />;

  const myItems     = items.filter(i => i.addedBy === user?.uid);
  const mySubtotal  = myItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const myRow       = rows.find(r => r.uid === user?.uid);

  return (
    <div className="sr-page">
      {/* ── SESSION HEADER ── */}
      <div className="sr-top-bar">
        <div className="container">
          <div className="sr-top-inner">
            <div className="sr-top-left">
              <div className="sr-platform">
                {PLATFORM_EMOJI[session.platform]} {capitalize(session.platform)}
              </div>
              <h2 className="sr-restaurant">{session.restaurantName}</h2>
              <div className="sr-meta">
                <StatusBadge status={session.status} />
                <span className="sr-code-label">Code:</span>
                <button
                  id="copy-code-btn"
                  className="sr-code"
                  onClick={handleCopyCode}
                >
                  📋 {id}
                </button>
                <span className="sr-host">Host: {session.hostName}</span>
              </div>
            </div>

            <div className="sr-top-right">
              {isOpen && session.expiresAt && (
                <Timer expiresAt={session.expiresAt} onExpire={() => isHost && lockSession(id)} />
              )}
              {isHost && isOpen && (
                <button className="btn btn-dark btn-sm" onClick={handleLock} id="lock-session-btn">
                  🔒 Lock Session
                </button>
              )}
              {isHost && session.status === 'locked' && (
                <button className="btn btn-primary btn-sm" onClick={handlePlace} id="place-order-btn">
                  ✅ Place Order
                </button>
              )}
              <Link to={`/session/${id}/summary`} className="btn btn-ghost-white btn-sm">
                View Bill →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="container sr-body">
        <div className="sr-layout">

          {/* LEFT — Cart */}
          <div className="sr-cart-col">
            <div className="sr-section-label">
              <span className="sr-dot" />
              LIVE CART
              <span className="sr-item-count">{items.length} item{items.length !== 1 ? 's' : ''}</span>
            </div>

            {items.length === 0 ? (
              <div className="sr-empty-cart">
                <p>No items yet. Add something!</p>
              </div>
            ) : (
              <div className="sr-cart">
                {items.map(item => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    sessionId={id}
                    isHost={isHost}
                  />
                ))}
                <div className="sr-cart-footer">
                  <span className="sr-cart-label">Cart Subtotal</span>
                  <span className="sr-cart-total">₹{grandSubtotal.toFixed(2)}</span>
                </div>
              </div>
            )}

            {/* Add item form */}
            {!isLocked && (
              <div style={{ marginTop: '1rem' }}>
                <AddItemForm sessionId={id} disabled={isLocked} />
              </div>
            )}
          </div>

          {/* RIGHT — My share + quick split */}
          <div className="sr-side-col">
            {/* My share card */}
            <div className="sr-my-card">
              <div className="sr-my-card__label">YOUR SHARE</div>
              <div className="sr-my-card__name">{user?.displayName}</div>
              <div className="sr-my-card__items">
                {myItems.length} item{myItems.length !== 1 ? 's' : ''} added
              </div>
              <div className="sr-my-card__divider" />
              <div className="sr-my-card__row">
                <span>Subtotal</span>
                <span>₹{mySubtotal.toFixed(2)}</span>
              </div>
              <div className="sr-my-card__row">
                <span>Delivery share</span>
                <span>₹{(myRow?.deliveryShare ?? 0).toFixed(2)}</span>
              </div>
              <div className="sr-my-card__row">
                <span>Tax</span>
                <span>₹{(myRow?.taxShare ?? 0).toFixed(2)}</span>
              </div>
              <div className="sr-my-card__divider" />
              <div className="sr-my-card__total">
                <span>YOU OWE</span>
                <span className="sr-my-card__total-val">
                  ₹{(myRow?.total ?? 0).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Fee breakdown */}
            <div className="sr-fee-card">
              <div className="sr-fee-row">
                <span>Delivery Fee</span>
                <span>₹{session.deliveryFee.toFixed(2)}</span>
              </div>
              <div className="sr-fee-row">
                <span>Tax Rate</span>
                <span>{(session.taxRate * 100).toFixed(0)}%</span>
              </div>
              <div className="sr-fee-row sr-fee-row--total">
                <span>GRAND TOTAL</span>
                <span>₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Per-person preview */}
            {rows.length > 1 && (
              <div className="sr-split-preview">
                <div className="sr-section-label" style={{ marginBottom: '0.75rem' }}>
                  SPLIT PREVIEW
                </div>
                {rows.map(r => (
                  <div key={r.uid} className="sr-split-row">
                    <span className={r.uid === user?.uid ? 'sr-split-you' : ''}>
                      {r.uid === user?.uid ? '★ ' : ''}{r.name}
                    </span>
                    <span className="sr-split-amt">₹{r.total.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .sr-page { min-height: 100vh; background: #fff; }
        .sr-top-bar {
          position: sticky; top: 64px; z-index: 100;
          background: #000; border-bottom: 1px solid #1a1a1a;
          padding: 1rem 0;
        }
        .sr-top-inner {
          display: flex; align-items: flex-start;
          justify-content: space-between; gap: 1rem; flex-wrap: wrap;
        }
        .sr-platform {
          font-size: 0.7rem; font-weight: 800;
          letter-spacing: 0.1em; color: #888;
          text-transform: uppercase; margin-bottom: 0.3rem;
        }
        .sr-restaurant {
          color: #fff; font-size: 1.5rem;
          font-weight: 900; letter-spacing: -0.02em;
          margin-bottom: 0.6rem;
        }
        .sr-meta {
          display: flex; align-items: center;
          gap: 0.75rem; flex-wrap: wrap;
        }
        .sr-code-label { font-size: 0.72rem; color: #555; font-weight: 600; }
        .sr-code {
          font-family: 'Courier New', monospace;
          font-size: 0.82rem; font-weight: 800;
          color: #FF5A5F; background: transparent;
          border: 1px solid #2a2a2a; padding: 0.25rem 0.6rem;
          cursor: pointer; letter-spacing: 0.06em;
          transition: 140ms ease;
        }
        .sr-code:hover { background: #1a1a1a; }
        .sr-host { font-size: 0.72rem; color: #555; }
        .sr-top-right {
          display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap;
        }

        .sr-body { padding-top: 2rem; padding-bottom: 4rem; }
        .sr-layout {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 2rem;
          align-items: start;
        }

        .sr-section-label {
          display: flex; align-items: center; gap: 0.5rem;
          font-size: 0.68rem; font-weight: 800;
          letter-spacing: 0.12em; color: #888;
          text-transform: uppercase; margin-bottom: 1rem;
        }
        .sr-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #FF5A5F;
          animation: pulse 2s ease-in-out infinite;
        }
        .sr-item-count {
          margin-left: auto;
          font-size: 0.7rem; color: #bbb;
        }

        .sr-cart { border: 1px solid #000; }
        .sr-cart-footer {
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 1rem 1.25rem;
          background: #0a0a0a;
          border-top: 1px solid #1a1a1a;
        }
        .sr-cart-label { font-size: 0.75rem; font-weight: 700; color: #888; text-transform: uppercase; letter-spacing: 0.06em; }
        .sr-cart-total { font-size: 1.1rem; font-weight: 900; color: #fff; }
        .sr-empty-cart {
          border: 1px dashed #ddd; padding: 3rem;
          text-align: center; color: #aaa; font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        /* Side cards */
        .sr-my-card {
          background: #000; color: #fff;
          padding: 1.5rem; margin-bottom: 1rem;
          border: 1px solid #000;
        }
        .sr-my-card__label {
          font-size: 0.65rem; font-weight: 800;
          letter-spacing: 0.1em; color: #FF5A5F;
          text-transform: uppercase; margin-bottom: 0.75rem;
        }
        .sr-my-card__name { font-size: 1.1rem; font-weight: 800; color: #fff; }
        .sr-my-card__items { font-size: 0.78rem; color: #666; margin-bottom: 0.75rem; }
        .sr-my-card__divider { height: 1px; background: #1a1a1a; margin: 0.75rem 0; }
        .sr-my-card__row {
          display: flex; justify-content: space-between;
          font-size: 0.85rem; color: #888; margin-bottom: 0.35rem;
        }
        .sr-my-card__total {
          display: flex; justify-content: space-between;
          align-items: baseline; margin-top: 0.25rem;
        }
        .sr-my-card__total > span:first-child {
          font-size: 0.65rem; font-weight: 800;
          letter-spacing: 0.1em; color: #555; text-transform: uppercase;
        }
        .sr-my-card__total-val {
          font-size: 1.6rem; font-weight: 900; color: #FF5A5F;
          letter-spacing: -0.02em;
        }

        .sr-fee-card {
          background: #f9f9f9; border: 1px solid #e8e8e8;
          padding: 1.25rem; margin-bottom: 1rem;
        }
        .sr-fee-row {
          display: flex; justify-content: space-between;
          font-size: 0.85rem; color: #888; padding: 0.35rem 0;
          border-bottom: 1px solid #eee;
        }
        .sr-fee-row:last-child { border-bottom: none; }
        .sr-fee-row--total {
          font-size: 0.9rem; font-weight: 800; color: #000;
          margin-top: 0.35rem; padding-top: 0.5rem;
          border-top: 2px solid #000; border-bottom: none;
        }

        .sr-split-preview {
          border: 1px solid #e8e8e8; padding: 1.25rem;
        }
        .sr-split-row {
          display: flex; justify-content: space-between;
          font-size: 0.85rem; padding: 0.4rem 0;
          border-bottom: 1px solid #f0f0f0; color: #444;
        }
        .sr-split-row:last-child { border-bottom: none; }
        .sr-split-you { font-weight: 700; color: #000; }
        .sr-split-amt { font-weight: 700; color: #000; }

        @media (max-width: 900px) {
          .sr-layout { grid-template-columns: 1fr; }
          .sr-side-col { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        }
        @media (max-width: 600px) {
          .sr-side-col { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

function capitalize(s) { return s ? s[0].toUpperCase() + s.slice(1) : ''; }

function PageLoader() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
      <span className="spinner" />
    </div>
  );
}

function PageError({ msg }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#000', gap: '1rem' }}>
      <p style={{ color: '#FF5A5F', fontWeight: 700, fontSize: '1.1rem' }}>{msg}</p>
      <Link to="/dashboard" className="btn btn-ghost-white btn-sm">← Back to Dashboard</Link>
    </div>
  );
}
