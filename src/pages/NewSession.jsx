import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionCtx } from '../context/SessionContext';
import { useAuth } from '../context/AuthContext';

const PLATFORMS = [
  { value: 'zomato',  label: 'Zomato',  emoji: '🔴', color: '#E23744' },
  { value: 'swiggy',  label: 'Swiggy',  emoji: '🟠', color: '#FC8019' },
  { value: 'blinkit', label: 'Blinkit', emoji: '🟡', color: '#F8C200' },
];

const DURATIONS = [
  { value: 5,  label: '5 min'  },
  { value: 10, label: '10 min' },
  { value: 15, label: '15 min' },
  { value: 20, label: '20 min' },
  { value: 30, label: '30 min' },
];

const DEFAULT = {
  platform:       'zomato',
  restaurantName: '',
  deliveryFee:    49,
  taxRate:        5,
  duration:       15,
};

export default function NewSession() {
  const { createSession } = useSessionCtx();
  const { user }          = useAuth();
  const navigate          = useNavigate();

  const [form, setForm]   = useState(DEFAULT);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.restaurantName.trim())  e.restaurantName = 'Restaurant name is required';
    if (form.deliveryFee < 0)         e.deliveryFee    = 'Must be ≥ 0';
    if (form.taxRate < 0 || form.taxRate > 50) e.taxRate = 'Enter a value between 0 and 50';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  }, []);

  const handlePlatform = (val) => setForm(prev => ({ ...prev, platform: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    const expiresAt = new Date(Date.now() + form.duration * 60 * 1000).toISOString();
    const session = createSession({
      platform:       form.platform,
      restaurantName: form.restaurantName.trim(),
      deliveryFee:    parseFloat(form.deliveryFee),
      taxRate:        parseFloat(form.taxRate) / 100,
      expiresAt,
    }, user);

    navigate(`/session/${session.id}`);
  };

  const selectedPlatform = PLATFORMS.find(p => p.value === form.platform);

  return (
    <div className="page ns-page">
      <div className="container">
        <div className="ns-header">
          <span className="tag">HOST FLOW</span>
          <h2 className="ns-title">Create a Session</h2>
          <p className="ns-sub">
            Set up your order session. Share the generated code with your group.
          </p>
        </div>

        <form className="ns-form" onSubmit={handleSubmit} autoComplete="off">
          {/* Platform */}
          <div className="ns-section">
            <div className="ns-section-label">Platform</div>
            <div className="platform-pills">
              {PLATFORMS.map(p => (
                <button
                  key={p.value}
                  type="button"
                  className={`platform-pill ${form.platform === p.value ? 'platform-pill--active' : ''}`}
                  onClick={() => handlePlatform(p.value)}
                  id={`platform-${p.value}`}
                >
                  <span>{p.emoji}</span>
                  <span>{p.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Restaurant */}
          <div className="ns-section">
            <div className="ns-section-label">Restaurant / Store</div>
            <div className="input-group">
              <input
                id="restaurantName"
                name="restaurantName"
                className={`input ns-input ${errors.restaurantName ? 'input--error' : ''}`}
                value={form.restaurantName}
                onChange={handleChange}
                placeholder={`e.g. Wow! Momo, Burger King...`}
                autoFocus
              />
              {errors.restaurantName && <span className="ns-error">{errors.restaurantName}</span>}
            </div>
          </div>

          {/* Fee + Tax */}
          <div className="ns-section">
            <div className="ns-section-label">Delivery Details</div>
            <div className="ns-row">
              <div className="input-group" style={{ flex: 1 }}>
                <label className="input-label" htmlFor="deliveryFee">Delivery Fee (₹)</label>
                <input
                  id="deliveryFee"
                  name="deliveryFee"
                  type="number"
                  min="0"
                  step="1"
                  className={`input ns-input ${errors.deliveryFee ? 'input--error' : ''}`}
                  value={form.deliveryFee}
                  onChange={handleChange}
                  placeholder="49"
                />
                {errors.deliveryFee && <span className="ns-error">{errors.deliveryFee}</span>}
              </div>

              <div className="input-group" style={{ flex: 1 }}>
                <label className="input-label" htmlFor="taxRate">GST / Tax (%)</label>
                <input
                  id="taxRate"
                  name="taxRate"
                  type="number"
                  min="0"
                  max="50"
                  step="0.5"
                  className={`input ns-input ${errors.taxRate ? 'input--error' : ''}`}
                  value={form.taxRate}
                  onChange={handleChange}
                  placeholder="5"
                />
                {errors.taxRate && <span className="ns-error">{errors.taxRate}</span>}
              </div>
            </div>
          </div>

          {/* Duration */}
          <div className="ns-section">
            <div className="ns-section-label">Order Window</div>
            <div className="duration-pills">
              {DURATIONS.map(d => (
                <button
                  key={d.value}
                  type="button"
                  className={`duration-pill ${parseInt(form.duration) === d.value ? 'duration-pill--active' : ''}`}
                  onClick={() => setForm(prev => ({ ...prev, duration: d.value }))}
                  id={`duration-${d.value}`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="ns-preview">
            <div className="ns-preview__label">Preview</div>
            <div className="ns-preview__line">
              <span>{selectedPlatform?.emoji} {selectedPlatform?.label}</span>
              <span>—</span>
              <span style={{ fontWeight: 700 }}>
                {form.restaurantName || 'Your Restaurant'}
              </span>
            </div>
            <div className="ns-preview__line ns-preview__small">
              ₹{form.deliveryFee || 0} delivery · {form.taxRate || 0}% tax · {form.duration} min window
            </div>
          </div>

          <button
            type="submit"
            id="create-session-btn"
            className="btn btn-primary btn-lg"
            disabled={loading}
            style={{ width: '100%', marginTop: '0.5rem' }}
          >
            {loading ? <span className="spinner" /> : '🚀 Open Session'}
          </button>
        </form>
      </div>

      <style>{`
        .ns-page { padding-top: 84px; padding-bottom: 4rem; }
        .ns-header { margin: 2rem 0 2.5rem; }
        .ns-title { margin-top: 0.75rem; margin-bottom: 0.5rem; font-size: 2.2rem; }
        .ns-sub { color: #888; font-size: 0.9rem; }

        .ns-form {
          max-width: 600px;
          display: flex; flex-direction: column; gap: 0;
        }
        .ns-section {
          padding: 1.75rem 0;
          border-bottom: 1px solid #e8e8e8;
        }
        .ns-section:last-of-type { border-bottom: none; }
        .ns-section-label {
          font-size: 0.7rem; font-weight: 800;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: #888; margin-bottom: 1rem;
        }
        .ns-input {
          font-size: 1rem;
        }
        .input--error { border-color: #FF5A5F !important; }
        .ns-error {
          font-size: 0.75rem; color: #FF5A5F; font-weight: 600; margin-top: 0.25rem;
        }
        .ns-row { display: flex; gap: 1rem; flex-wrap: wrap; }

        .platform-pills { display: flex; gap: 0; }
        .platform-pill {
          flex: 1;
          display: flex; align-items: center; justify-content: center; gap: 0.5rem;
          padding: 0.875rem;
          background: #fff; color: #000;
          border: 1px solid #000; border-right: none;
          font-size: 0.85rem; font-weight: 700;
          cursor: pointer; transition: 140ms ease;
        }
        .platform-pill:last-child { border-right: 1px solid #000; }
        .platform-pill:hover { background: #f5f5f5; }
        .platform-pill--active {
          background: #000; color: #fff;
        }

        .duration-pills { display: flex; gap: 0.5rem; flex-wrap: wrap; }
        .duration-pill {
          padding: 0.5rem 1rem;
          background: #fff; color: #000;
          border: 1px solid #ddd;
          font-size: 0.82rem; font-weight: 700;
          cursor: pointer; transition: 140ms ease;
          border-radius: 0;
        }
        .duration-pill:hover { border-color: #000; }
        .duration-pill--active { background: #000; color: #fff; border-color: #000; }

        .ns-preview {
          background: #000; color: #fff;
          padding: 1.25rem 1.5rem;
          margin: 1.5rem 0 1rem;
          border: 1px solid #000;
        }
        .ns-preview__label {
          font-size: 0.65rem; font-weight: 800;
          letter-spacing: 0.1em; color: #555;
          text-transform: uppercase; margin-bottom: 0.75rem;
        }
        .ns-preview__line {
          display: flex; gap: 0.75rem; align-items: center;
          color: #fff; font-size: 1rem; margin-bottom: 0.35rem;
        }
        .ns-preview__small { font-size: 0.8rem; color: #666; }
      `}</style>
    </div>
  );
}
