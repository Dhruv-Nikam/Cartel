import React, { useCallback } from 'react';
import { useSessionCtx } from '../context/SessionContext';
import { useAuth } from '../context/AuthContext';

export default function ItemCard({ item, sessionId, isHost }) {
  const { removeItem, updateQty } = useSessionCtx();
  const { user } = useAuth();

  const canEdit = isHost || item.addedBy === user?.uid;

  const handleQty = useCallback((delta) => {
    updateQty(sessionId, item.id, item.quantity + delta);
  }, [sessionId, item.id, item.quantity, updateQty]);

  const handleRemove = useCallback(() => {
    removeItem(sessionId, item.id);
  }, [sessionId, item.id, removeItem]);

  const subtotal = (item.price * item.quantity).toFixed(2);

  return (
    <div className="item-card anim-scaleIn">
      <div className="item-card__left">
        <div className="item-card__name">{item.name}</div>
        <div className="item-card__meta">
          <span className="item-card__by">by {item.addedByName}</span>
          <span className="item-card__price-unit">₹{item.price.toFixed(2)} each</span>
        </div>
      </div>

      <div className="item-card__right">
        <div className="item-card__subtotal">₹{subtotal}</div>

        {canEdit && (
          <div className="item-card__controls">
            <button
              className="item-card__qty-btn"
              onClick={() => handleQty(-1)}
              aria-label="Decrease quantity"
            >−</button>
            <span className="item-card__qty">{item.quantity}</span>
            <button
              className="item-card__qty-btn"
              onClick={() => handleQty(1)}
              aria-label="Increase quantity"
            >+</button>
            <button
              className="item-card__remove"
              onClick={handleRemove}
              aria-label="Remove item"
            >✕</button>
          </div>
        )}

        {!canEdit && (
          <div className="item-card__qty-readonly">× {item.quantity}</div>
        )}
      </div>

      <style>{`
        .item-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1rem 1.25rem;
          background: #000;
          border-bottom: 1px solid #1a1a1a;
          transition: background 140ms ease;
        }
        .item-card:hover { background: #0d0d0d; }
        .item-card:last-child { border-bottom: none; }

        .item-card__left { flex: 1; min-width: 0; }
        .item-card__name {
          font-weight: 700;
          font-size: 0.95rem;
          color: #fff;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .item-card__meta {
          display: flex;
          gap: 1rem;
          margin-top: 0.2rem;
        }
        .item-card__by {
          font-size: 0.75rem;
          color: #888;
        }
        .item-card__price-unit {
          font-size: 0.75rem;
          color: #666;
        }

        .item-card__right {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-shrink: 0;
        }
        .item-card__subtotal {
          font-size: 0.95rem;
          font-weight: 800;
          color: #FF5A5F;
          min-width: 64px;
          text-align: right;
        }
        .item-card__controls {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .item-card__qty-btn {
          width: 28px; height: 28px;
          background: #1a1a1a;
          color: #fff;
          border: 1px solid #333;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: 140ms ease;
          border-radius: 0;
        }
        .item-card__qty-btn:hover { background: #FF5A5F; border-color: #FF5A5F; }
        .item-card__qty {
          min-width: 28px;
          text-align: center;
          font-weight: 700;
          color: #fff;
          font-size: 0.9rem;
        }
        .item-card__qty-readonly {
          color: #888;
          font-size: 0.85rem;
          font-weight: 600;
        }
        .item-card__remove {
          width: 28px; height: 28px;
          background: transparent;
          color: #555;
          border: 1px solid #333;
          font-size: 0.7rem;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: 140ms ease;
          margin-left: 0.25rem;
          border-radius: 0;
        }
        .item-card__remove:hover { background: #cc3e43; color: #fff; border-color: #cc3e43; }
      `}</style>
    </div>
  );
}
