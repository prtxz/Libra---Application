import { useEffect, useRef } from 'react';

function useReveal(ref, delay = 0) {
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { ref.current.classList.add('cs-visible'); io.disconnect(); } },
      { threshold: 0.08 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
}

const signals = ['Execution Quality', 'Product Clarity', 'Technical Depth', 'Usability', 'Market Relevance', 'Founder Conviction'];



const takeaways = [
  { label: 'AI Product Workflows' },
  { label: 'Marketplace Dynamics' },
  { label: 'Evaluation Systems' },
  { label: 'Investor Psychology' },
  { label: 'Onboarding Strategy' },
  { label: 'First-Principles Thinking' },
];

export default function CaseStudy() {
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const bodyRef = useRef(null);
  useReveal(labelRef);
  useReveal(titleRef);
  useReveal(bodyRef);

  return (
    <section id="casestudy" style={{ background: 'var(--bg2, #0a0a0a)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <style>{`
        .cs-reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .cs-reveal.cs-visible { opacity: 1; transform: translateY(0); }

        .cs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 3rem; }
        @media (max-width: 860px) { .cs-grid { grid-template-columns: 1fr; gap: 1.25rem; } }

        .cs-card {
          border: 1px solid var(--border);
          padding: 1.75rem;
          border-radius: 2px;
          background: var(--bg);
          transition: border-color 0.3s ease;
        }
        .cs-card:hover { border-color: var(--orange); }

        .cs-card-label {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--orange);
          text-transform: uppercase;
          letter-spacing: 0.15em;
          margin-bottom: 1rem;
        }

        .cs-decision-vs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin: 0.75rem 0 1rem; }
        @media (max-width: 480px) { .cs-decision-vs { grid-template-columns: 1fr; } }
        .cs-option {
          padding: 0.75rem;
          border-radius: 2px;
          border: 1px solid var(--border);
        }
        .cs-option--rejected { opacity: 0.55; }
        .cs-option--chosen { border-color: var(--orange); background: var(--orange-dim, rgba(255,120,0,0.05)); }
        .cs-option-tag {
          font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.12em;
          text-transform: uppercase; margin-bottom: 0.4rem;
        }
        .cs-option--rejected .cs-option-tag { color: var(--faint); }
        .cs-option--chosen .cs-option-tag { color: var(--orange); }
        .cs-option-title { font-size: 14px; color: var(--text); font-weight: 600; line-height: 1.4; margin-bottom: 0.3rem; }
        .cs-option-sub { font-size: 13px; color: var(--muted); line-height: 1.5; font-family: var(--font-mono); }
        .cs-decision-outcome {
          border-top: 1px solid var(--border);
          padding-top: 0.75rem;
          font-size: 14px; color: var(--muted); line-height: 1.6;
          font-family: var(--font-mono);
        }
        .cs-decision-outcome strong { color: var(--orange); font-weight: 500; }

        .cs-signals { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 0.5rem; }
        .cs-signal {
          font-family: var(--font-mono); font-size: 13px; color: var(--muted);
          border: 1px solid var(--border); padding: 4px 10px; border-radius: 2px;
          transition: color 0.2s, border-color 0.2s;
        }
        .cs-signal:hover { color: var(--orange); border-color: var(--orange); }

        .cs-takeaways { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; margin-top: 0.5rem; }
        @media (max-width: 600px) { .cs-takeaways { grid-template-columns: repeat(2, 1fr); } }
        .cs-takeaway {
          display: flex; align-items: center; gap: 8px;
          font-size: 13px; color: var(--muted); font-family: var(--font-mono);
          padding: 0.5rem 0.75rem; border: 1px solid var(--border); border-radius: 2px;
          transition: color 0.2s, border-color 0.2s;
        }
        .cs-takeaway:hover { color: var(--text); border-color: var(--orange); }

        .cs-insight {
          border-left: 2px solid var(--orange);
          padding: 0.75rem 1rem;
          background: var(--orange-dim, rgba(255,120,0,0.05));
          border-radius: 0 2px 2px 0;
          font-size: clamp(14px, 2.5vw, 17px);
          color: var(--text);
          line-height: 1.6;
          font-style: italic;
          margin-top: 1rem;
        }

        .cs-funnel {
          display: flex; flex-direction: column; gap: 0.5rem; margin-top: 0.75rem;
        }
        .cs-funnel-step {
          display: flex; align-items: center; gap: 10px;
          font-size: 15px; color: var(--muted); font-family: var(--font-body);
        }
        .cs-funnel-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: var(--orange); flex-shrink: 0; opacity: 0.7;
        }
      `}</style>

      <div className="container">
        <p ref={labelRef} className="section-label cs-reveal">02 — Featured Case Study</p>
        <h2 ref={titleRef} className="section-title cs-reveal" style={{ transitionDelay: '0.1s' }}>
          Zer0.pro —<br />AI-Assisted Investor Discovery
        </h2>

        <div ref={bodyRef} className="cs-reveal" style={{ transitionDelay: '0.2s' }}>

          {/* Top insight strip */}
          <div className="cs-insight">
            "Investors don't just evaluate ideas — they evaluate <strong>signal density</strong>."
          </div>

          <div className="cs-grid">

            {/* Card 1 — The Problem */}
            <div className="cs-card">
              <p className="cs-card-label">The Problem</p>
              <p style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.75, marginBottom: '1rem' }}>
                Early-stage investors waste hours filtering low-signal pitches. Strong student projects go undiscovered without structured visibility.
              </p>
              <p style={{ fontSize: 14, color: 'var(--text)', fontFamily: 'var(--font-mono)', marginBottom: '0.75rem' }}>
                Key investor signals researched:
              </p>
              <div className="cs-signals">
                {signals.map(s => <span key={s} className="cs-signal">{s}</span>)}
              </div>
            </div>

            {/* Card 2 — Key Decision */}
            <div className="cs-card">
              <p className="cs-card-label">Key Decision — Scoring Design</p>
              <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                How should the AI score a project? Two options on the table:
              </p>
              <div className="cs-decision-vs">
                <div className="cs-option cs-option--rejected">
                  <p className="cs-option-tag">✕ Rejected</p>
                  <p className="cs-option-title">Single aggregate score</p>
                  <p className="cs-option-sub">Faster to build. Cleaner UI. One number.</p>
                </div>
                <div className="cs-option cs-option--chosen">
                  <p className="cs-option-tag">✓ Chosen</p>
                  <p className="cs-option-title">Dimension-by-dimension breakdown</p>
                  <p className="cs-option-sub">Execution, Clarity, Depth, Usability, Market Fit — each scored separately.</p>
                </div>
              </div>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                Investors won't trust a number they can't interrogate. An aggregate score optimises for clicks — a breakdown lets them verify signal themselves. That's the actual job-to-be-done.
              </p>
              <div className="cs-decision-outcome">
                → <strong>Outcome:</strong> Explainability became the core trust mechanism. Investors engaged with projects they could validate, not just ones with high totals.
              </div>
            </div>

            {/* Card 3 — Distribution Strategy */}
            <div className="cs-card">
              <p className="cs-card-label">Distribution Strategy</p>
              <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                Used hackathons as a high-signal acquisition funnel — onboarding award-winning projects to bootstrap quality and investor trust.
              </p>
              <div className="cs-funnel">
                {[
                  'Hackathon event ends',
                  'Top projects onboarded to Zer0.pro',
                  'AI scoring surfaces quality signal',
                  'Investors discover vetted builders',
                ].map((step, i) => (
                  <div key={i} className="cs-funnel-step">
                    <div className="cs-funnel-dot" style={{ opacity: 0.4 + i * 0.2 }} />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '2rem', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                <div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--orange)', lineHeight: 1 }}>35+</p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--faint)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>Projects Onboarded</p>
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--orange)', lineHeight: 1 }}>3</p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--faint)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>Hackathon Pipelines</p>
                </div>
              </div>
            </div>

            {/* Card 4 — Core Takeaways */}
            <div className="cs-card">
              <p className="cs-card-label">Core Takeaways</p>
              <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                This role deepened my understanding across the full PM spectrum:
              </p>
              <div className="cs-takeaways">
                {takeaways.map(t => (
                  <div key={t.label} className="cs-takeaway">
                    <span>{t.icon}</span>
                    <span>{t.label}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
