import React, { useState, useCallback, useRef } from 'react';
import { useSessionCtx } from '../context/SessionContext';
import { useAuth } from '../context/AuthContext';

const PLATFORMS = [
  { value: 'zomato',  label: 'Zomato',  emoji: '🔴' },
  { value: 'swiggy',  label: 'Swiggy',  emoji: '🟠' },
  { value: 'blinkit', label: 'Blinkit', emoji: '🟡' },
];

export default function AddItemForm({ sessionId, disabled }) {
  const { addItem }  = useSessionCtx();
  const { user }     = useAuth();
  const nameRef      = useRef(null);

  const [form, setForm]     = useState({ name: '', price: '', quantity: 1 });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setError('');
  }, []);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    const name  = form.name.trim();
    const price = parseFloat(form.price);
    const qty   = parseInt(form.quantity, 10);

    if (!name)          return setError('Item name is required');
    if (isNaN(price) || price <= 0) return setError('Enter a valid price');
    if (qty < 1)        return setError('Quantity must be at least 1');

    setLoading(true);
    addItem(sessionId, { name, price, quantity: qty }, user);
    setForm({ name: '', price: '', quantity: 1 });
    setLoading(false);

    // Refocus on item name field for rapid entry
    setTimeout(() => nameRef.current?.focus(), 50);
  }, [form, sessionId, user, addItem]);

  return (
    <form className="add-item-form" onSubmit={handleSubmit} autoComplete="off">
      <div className="add-item-form__title">
        <span className="tag">Add Item</span>
      </div>

      <div className="add-item-fields">
        <div className="input-group" style={{ flex: 2 }}>
          <label className="input-label">Item Name</label>
          <input
            ref={nameRef}
            className="input"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Paneer Butter Masala"
            disabled={disabled}
            autoFocus
          />
        </div>

        <div className="input-group" style={{ flex: 1 }}>
          <label className="input-label">Price (₹)</label>
          <input
            className="input"
            name="price"
            type="number"
            min="1"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            placeholder="149"
            disabled={disabled}
          />
        </div>

        <div className="input-group" style={{ flex: '0 0 90px' }}>
          <label className="input-label">Qty</label>
          <input
            className="input"
            name="quantity"
            type="number"
            min="1"
            max="99"
            value={form.quantity}
            onChange={handleChange}
            disabled={disabled}
          />
        </div>
      </div>

      {error && <p className="add-item-error">{error}</p>}

      <button
        type="submit"
        className="btn btn-primary"
        disabled={disabled || loading}
        style={{ width: '100%', marginTop: '0.75rem' }}
      >
        {loading ? <span className="spinner" /> : '+ Add to Cart'}
      </button>

      {disabled && (
        <p className="add-item-locked">🔒 Session is locked — no more items can be added.</p>
      )}

      <style>{`
        .add-item-form {
          background: #000;
          border: 1px solid #000;
          padding: 1.5rem;
        }
        .add-item-form__title {
          margin-bottom: 1rem;
        }
        .add-item-fields {
          display: flex;
          gap: 0.75rem;
          align-items: flex-end;
          flex-wrap: wrap;
        }
        .add-item-fields .input-group {
          min-width: 120px;
        }
        .add-item-fields .input {
          background: #111;
          color: #fff;
          border-color: #333;
        }
        .add-item-fields .input:focus {
          border-color: #FF5A5F;
          box-shadow: 0 2px 0 0 #FF5A5F;
        }
        .add-item-fields .input::placeholder { color: #555; }
        .add-item-fields .input-label { color: #888; }
        .add-item-error {
          font-size: 0.8rem;
          color: #FF5A5F;
          margin-top: 0.5rem;
          font-weight: 600;
        }
        .add-item-locked {
          font-size: 0.8rem;
          color: #888;
          margin-top: 0.5rem;
          text-align: center;
        }
      `}</style>
    </form>
  );
}
