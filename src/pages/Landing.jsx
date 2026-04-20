import React from 'react';
import { Link } from 'react-router-dom';

const STATS = [
  { value: '₹80', label: 'Avg fee saved per person' },
  { value: '6x',  label: 'Fewer delivery charges' },
  { value: '< 2m',label: 'Session setup time' },
];

const STEPS = [
  {
    num: '01',
    role: 'HOST',
    title: 'Open a Session',
    desc: 'Choose a platform (Zomato/Blinkit/Swiggy), set a restaurant, and share the 8-character code with your group.',
  },
  {
    num: '02',
    role: 'JOINERS',
    title: 'Add Your Items',
    desc: 'Anyone with the code can join and add items in real-time. Watch the cart fill up live.',
  },
  {
    num: '03',
    role: 'HOST',
    title: 'Lock & Place',
    desc: 'Lock the session, place the single master order. Delivery fee & taxes split proportionally — automatically.',
  },
];

const FEATURES = [
  { icon: '⚡', title: 'Real-time Sync',    desc: 'Items appear instantly for everyone in the session — no refresh needed.' },
  { icon: '🧮', title: 'Smart Split Logic', desc: 'Proportional delivery & tax share. You pay exactly what you ordered.' },
  { icon: '🔒', title: 'Host Control',      desc: 'Only the host can lock the session and finalize the master order.' },
  { icon: '📱', title: 'Zero Friction',     desc: 'No app install. Join with a nickname and a code — done in 10 seconds.' },
];

export default function Landing() {
  return (
    <div className="landing">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="container">
          <div className="hero__eyebrow">
            <span className="tag">BETA</span>
            <span className="hero__eyebrow-text">Solving the Delivery Fee Paradox</span>
          </div>
          <h1 className="hero__title">
            One Order.<br />
            <span className="hero__title-accent">Split Smart.</span>
          </h1>
          <p className="hero__desc">
            Stop paying ₹80 delivery fees individually. Cartel aggregates your group's
            orders into a single master order — one fee, shared fairly.
          </p>
          <div className="hero__cta">
            <Link to="/auth" className="btn btn-primary btn-lg" id="hero-cta-join">
              Get Started →
            </Link>
            <Link to="/auth?demo=1" className="btn btn-ghost-white btn-lg" id="hero-cta-demo">
              View Demo
            </Link>
          </div>
          <div className="hero__stats">
            {STATS.map((s) => (
              <div key={s.label} className="hero__stat">
                <span className="hero__stat-val">{s.value}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero__grid-bg" aria-hidden="true" />
      </section>

      {/* ── PROBLEM STATEMENT ── */}
      <section className="problem-section">
        <div className="container">
          <div className="problem-card">
            <div className="problem-card__label">
              <span className="tag" style={{ background: '#fff', color: '#000' }}>THE PARADOX</span>
            </div>
            <h2 className="problem-card__title">The Delivery Fee Paradox</h2>
            <p className="problem-card__desc">
              In hostels and PGs, 6 people ordering from the same restaurant each pay a
              separate ₹49–₹80 delivery fee. That's up to <strong>₹480 in pure overhead</strong> — 
              vanishing before a single bite is taken. Cartel eliminates this with a
              Host-Joiner architecture: one person places the master order, everyone pays
              their fair share.
            </p>
            <div className="problem-comparison">
              <div className="problem-comparison__col problem-comparison__col--bad">
                <div className="problem-comparison__label">WITHOUT CARTEL</div>
                <div className="problem-comparison__calc">6 people × ₹49 fee = <span>₹294 wasted</span></div>
              </div>
              <div className="problem-comparison__divider">VS</div>
              <div className="problem-comparison__col problem-comparison__col--good">
                <div className="problem-comparison__label">WITH CARTEL</div>
                <div className="problem-comparison__calc">1 order × ₹49 fee = <span>₹8.16 each</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-section">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps">
            {STEPS.map((step) => (
              <div key={step.num} className="step-card">
                <div className="step-card__num">{step.num}</div>
                <div className="step-card__role">{step.role}</div>
                <h3 className="step-card__title">{step.title}</h3>
                <p className="step-card__desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title section-title--light">Built Different.</h2>
          <div className="features-grid">
            {FEATURES.map((f) => (
              <div key={f.title} className="feature-card">
                <div className="feature-card__icon">{f.icon}</div>
                <h3 className="feature-card__title">{f.title}</h3>
                <p className="feature-card__desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER CTA ── */}
      <section className="footer-cta">
        <div className="container">
          <h2>Ready to stop wasting money?</h2>
          <Link to="/auth" className="btn btn-primary btn-lg" id="footer-cta">
            Start Your First Session →
          </Link>
        </div>
      </section>

      <style>{`
        .landing { background: #fff; }

        /* Hero */
        .hero {
          position: relative;
          background: #000;
          color: #fff;
          padding: 120px 0 80px;
          overflow: hidden;
        }
        .hero__grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,90,95,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,90,95,0.06) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }
        .hero .container { position: relative; z-index: 1; }
        .hero__eyebrow {
          display: flex; align-items: center; gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .hero__eyebrow-text {
          font-size: 0.8rem; font-weight: 600;
          letter-spacing: 0.06em; color: #888;
          text-transform: uppercase;
        }
        .hero__title { color: #fff; margin-bottom: 1.5rem; }
        .hero__title-accent { color: #FF5A5F; }
        .hero__desc {
          max-width: 540px;
          color: #aaa;
          font-size: 1.1rem;
          line-height: 1.7;
          margin-bottom: 2.5rem;
        }
        .hero__cta {
          display: flex; gap: 1rem; flex-wrap: wrap;
          margin-bottom: 3rem;
        }
        .hero__stats {
          display: flex; gap: 3rem; flex-wrap: wrap;
          padding-top: 2rem;
          border-top: 1px solid #1a1a1a;
        }
        .hero__stat { display: flex; flex-direction: column; gap: 0.25rem; }
        .hero__stat-val {
          font-size: 2rem; font-weight: 900; color: #FF5A5F;
          line-height: 1; letter-spacing: -0.03em;
        }
        .hero__stat-label { font-size: 0.75rem; color: #666; font-weight: 500; }

        /* Problem */
        .problem-section { padding: 80px 0; background: #fff; }
        .problem-card {
          background: #000; color: #fff;
          padding: 3rem; border: 1px solid #000;
        }
        .problem-card__label { margin-bottom: 1.25rem; }
        .problem-card__title { color: #fff; margin-bottom: 1rem; }
        .problem-card__desc { color: #aaa; max-width: 620px; line-height: 1.75; margin-bottom: 2rem; }
        .problem-card__desc strong { color: #FF5A5F; }
        .problem-comparison {
          display: flex; align-items: center; gap: 2rem; flex-wrap: wrap;
        }
        .problem-comparison__col { flex: 1; min-width: 200px; }
        .problem-comparison__label {
          font-size: 0.65rem; font-weight: 800; letter-spacing: 0.12em;
          color: #555; margin-bottom: 0.5rem; text-transform: uppercase;
        }
        .problem-comparison__calc { font-size: 1rem; font-weight: 700; color: #888; }
        .problem-comparison__col--bad .problem-comparison__calc span { color: #ff5a5f; }
        .problem-comparison__col--good .problem-comparison__calc span { color: #4ade80; }
        .problem-comparison__divider {
          font-size: 0.75rem; font-weight: 900;
          color: #333; letter-spacing: 0.1em; flex-shrink: 0;
        }

        /* How it works */
        .how-section { padding: 80px 0; background: #f9f9f9; }
        .section-title {
          font-size: clamp(1.8rem, 4vw, 2.8rem);
          font-weight: 900;
          letter-spacing: -0.02em;
          color: #000;
          margin-bottom: 3rem;
        }
        .section-title--light { color: #fff; }
        .steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 0;
        }
        .step-card {
          background: #000; color: #fff;
          padding: 2.5rem 2rem;
          border: 1px solid #000;
          border-right: none;
          position: relative;
        }
        .step-card:last-child { border-right: 1px solid #000; }
        .step-card__num {
          font-size: 3rem; font-weight: 900;
          color: #1a1a1a; line-height: 1;
          letter-spacing: -0.04em;
          margin-bottom: 0.5rem;
        }
        .step-card__role {
          font-size: 0.65rem; font-weight: 800;
          letter-spacing: 0.12em; color: #FF5A5F;
          text-transform: uppercase; margin-bottom: 1rem;
        }
        .step-card__title { color: #fff; margin-bottom: 0.75rem; font-size: 1.15rem; }
        .step-card__desc { color: #888; font-size: 0.875rem; line-height: 1.7; }

        /* Features */
        .features-section { padding: 80px 0; background: #000; }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1px;
          background: #1a1a1a;
          border: 1px solid #1a1a1a;
        }
        .feature-card {
          background: #000;
          padding: 2.5rem 2rem;
          transition: background 200ms ease;
        }
        .feature-card:hover { background: #0a0a0a; }
        .feature-card__icon { font-size: 2rem; margin-bottom: 1rem; }
        .feature-card__title { font-size: 1rem; font-weight: 700; color: #fff; margin-bottom: 0.5rem; }
        .feature-card__desc { font-size: 0.85rem; color: #666; line-height: 1.65; }

        /* Footer CTA */
        .footer-cta {
          padding: 80px 0;
          background: #FF5A5F;
          text-align: center;
        }
        .footer-cta h2 { color: #fff; margin-bottom: 2rem; }
        .footer-cta .btn-primary {
          background: #fff; color: #FF5A5F; border-color: #fff;
        }
        .footer-cta .btn-primary:hover { background: #f0f0f0; }

        @media (max-width: 600px) {
          .hero { padding: 100px 0 60px; }
          .hero__stats { gap: 1.5rem; }
          .problem-card { padding: 1.5rem; }
          .step-card { border-right: 1px solid #000; border-bottom: none; }
          .step-card:last-child { border-bottom: 1px solid #000; }
        }
      `}</style>
    </div>
  );
}
