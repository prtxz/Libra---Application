import { useEffect, useRef, useState } from 'react';

function useReveal(ref) {
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { ref.current.classList.add('pj-visible'); io.disconnect(); } },
      { threshold: 0.08 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
}

const projects = [
  {
    num: '01',
    type: 'Web3 & Conversational AI — Global Hackathon',
    title: 'CLEN 3.0 — Web3 Lending Platform',
    tagline: 'Peer-to-peer lending with AI workflows. Runner-up at Agentic Ethereum Global Hackathon.',
    desc: 'Designed and developed a peer-to-peer Web3 lending platform with AI-assisted workflows, scalable product flows, REST APIs, and transaction lifecycle systems. Built a conversational AI agent to automate admin workflows, improve operational efficiency, and streamline user interactions. Awarded $1,000 as Runner-up at the Agentic Ethereum Global Hackathon.',
    pmRole: 'I mapped the full lending lifecycle (application → approval → disbursement → repayment) and identified admin overhead as the biggest early-adoption blocker. That insight drove the decision to prioritise the conversational AI agent as the MVP feature — not the blockchain layer.',
    metrics: [{ val: '$1K', label: 'Prize Won' }, { val: 'Runner-up', label: 'Global Hackathon' }],
    tags: [{ label: 'Web3', orange: true }, { label: 'Conversational AI', orange: true }, { label: 'REST APIs' }, { label: 'Product Design' }],
    github: 'https://github.com/prtxz/CLEN3',
  },
  {
    num: '02',
    type: 'AI Accessibility — Product & Engineering',
    title: 'LEXIPAL — AI Reading System for Dyslexia',
    tagline: 'OCR-powered accessibility tool that transforms reading for dyslexic users.',
    desc: 'Designed OCR-powered accessibility workflows to improve reading experiences for users with dyslexia. Translated accessibility pain points into functional product features and user-centric interaction flows. Built AI-driven automation pipelines to improve readability, comprehension, and usability.',
    pmRole: `I ran user interviews with dyslexic students before writing a single spec. The key insight: they didn't want "accessibility features" — they wanted a tool that felt as fast as reading normally. That reframed the entire UX direction away from toggles and settings toward zero-friction inline transformation.`,
    metrics: [{ val: 'OCR', label: 'AI-Powered' }, { val: '100%', label: 'Accessibility First' }],
    tags: [{ label: 'AI Product', orange: true }, { label: 'Accessibility', orange: true }, { label: 'OCR' }, { label: 'UX Design' }],
    github: 'https://github.com/prtxz/lexipal-read-earn',
  },
  {
    num: '03',
    type: 'ML & IoT — Sustainability',
    title: 'BINKS — Smart Waste Disposal Ecosystem',
    tagline: 'ML-based waste classifier achieving 85%+ accuracy with IoT smart bin integration.',
    desc: 'Developed an ML-based proof of concept achieving 85%+ accuracy for waste classification. Designed automated disposal workflows and tracking systems for operational efficiency, combining computer vision with smart IoT integration.',
    pmRole: 'I made the call to deprioritise real-time IoT sync in v1 entirely. The reasoning: a wrong classification is worse for user trust than no classification. We set an 80% accuracy threshold as the hard gate before any hardware integration — classify first, integrate later.',
    metrics: [{ val: '85%+', label: 'ML Accuracy' }, { val: 'IoT', label: 'Integrated' }],
    tags: [{ label: 'Machine Learning', orange: true }, { label: 'Computer Vision', orange: true }, { label: 'IoT' }, { label: 'Automation' }],
    github: 'https://github.com/prtxz/binks-hope-so-final',
  },
  {
    num: '04',
    type: 'NLP & Conversational AI — Campus Tool',
    title: 'DIRIGO — Campus Navigation Chatbot',
    tagline: "NLP chatbot that guides students through DSU's engineering block using structured data.",
    desc: "Built an NLP-powered chatbot to help students navigate DSU's School of Engineering block. Fed with structured CSV data of lab room numbers and faculty cabin locations, the bot resolves natural language queries to direct students accurately — cutting down hallway confusion and front-desk interruptions.",
    pmRole: `I reframed the problem early: the real pain wasn't navigation, it was the 10–15 minute interruption to the front desk every time a student needed directions. I specced the bot to resolve any query in under 3 exchanges and used conversation length as the primary UX success metric.`,
    metrics: [{ val: 'NLP', label: 'Query Engine' }, { val: 'CSV', label: 'Data-Driven' }],
    tags: [{ label: 'NLP', orange: true }, { label: 'Chatbot', orange: true }, { label: 'Python' }, { label: 'Campus Tool' }],
    github: 'https://github.com/prtxz/DIRIGO-Chatbot-',
  },
];
export default function Projects() {
  const wrapRef = useRef(null);
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const [active, setActive] = useState(null);

  useReveal(labelRef);
  useReveal(titleRef);
  useReveal(wrapRef);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [active]);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setActive(null); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <section id="projects" style={{ background: 'var(--bg)' }}>
      <style>{`
        /* â”€â”€ Reveal â”€â”€ */
        .pj-reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .pj-reveal.pj-visible { opacity: 1; transform: translateY(0); }

        /* â”€â”€ Grid â”€â”€ */
        .pj-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
        }
        @media (max-width: 900px) { .pj-grid { grid-template-columns: 1fr; } }

        /* â”€â”€ Minimal card â”€â”€ */
        .pj-card {
          background: var(--bg);
          padding: 2.2rem 2.5rem;
          position: relative;
          cursor: pointer;
          transition: background 0.25s;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .pj-card:hover { background: var(--bg3); }
        .pj-card::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0; height: 2px;
          background: var(--orange);
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.4s ease;
        }
        .pj-card:hover::before { transform: scaleX(1); }

        .pj-c-num {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--faint);
          letter-spacing: 0.12em;
        }
        .pj-c-type {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--orange);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        .pj-c-title {
          font-family: var(--font-display);
          font-size: 23px;
          font-weight: 700;
          color: var(--text);
          line-height: 1.15;
          margin: 0.1rem 0;
        }
        .pj-c-tagline {
          font-size: 14px;
          color: var(--muted);
          line-height: 1.6;
        }
        .pj-expand-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 0.8rem;
          color: var(--orange);
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.08em;
          opacity: 0.7;
          transition: opacity 0.2s, gap 0.2s;
        }
        .pj-card:hover .pj-expand-row { opacity: 1; gap: 0.75rem; }
        .pj-expand-icon {
          width: 28px; height: 28px;
          border: 1px solid var(--orange);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          transition: background 0.2s;
        }
        .pj-card:hover .pj-expand-icon { background: var(--orange); }
        .pj-expand-icon svg { transition: fill 0.2s; fill: var(--orange); }
        .pj-card:hover .pj-expand-icon svg { fill: #000; }

        /* â”€â”€ Modal overlay â”€â”€ */
        .pj-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }
        .pj-overlay.open {
          opacity: 1;
          pointer-events: all;
        }
        .pj-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          cursor: pointer;
        }

        /* â”€â”€ Modal panel â”€â”€ */
        .pj-modal {
          position: relative;
          z-index: 1;
          background: var(--bg3, #111);
          border: 1px solid var(--border);
          border-top: 2px solid var(--orange);
          padding: 3rem 3.5rem 3rem;
          width: min(680px, 92vw);
          max-height: 88vh;
          overflow-y: auto;
          transform: scale(0.9) translateY(20px);
          opacity: 0;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease;
          box-shadow: 0 40px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.05);
        }
        .pj-overlay.open .pj-modal {
          transform: scale(1) translateY(0);
          opacity: 1;
        }

        /* Close button */
        .pj-close {
          position: absolute;
          top: 1.25rem; right: 1.25rem;
          width: 34px; height: 34px;
          border: 1px solid var(--border);
          border-radius: 50%;
          background: transparent;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          color: var(--muted);
          font-size: 18px;
          line-height: 1;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .pj-close:hover { border-color: var(--orange); color: var(--orange); background: rgba(255,255,255,0.04); }

        /* Modal content */
        .pj-m-num  { font-family: var(--font-mono); font-size: 12px; color: var(--faint); letter-spacing: 0.1em; margin-bottom: 1rem; }
        .pj-m-type { font-family: var(--font-mono); font-size: 12px; color: var(--orange); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.5rem; }
        .pj-m-title { font-family: var(--font-display); font-size: 32px; font-weight: 700; color: var(--text); line-height: 1.15; margin-bottom: 1rem; }
        .pj-m-desc { font-size: 16px; color: var(--muted); line-height: 1.85; margin-bottom: 1.25rem; }
        .pj-m-pm {
          border-left: 2px solid var(--orange);
          background: var(--orange-dim, rgba(255,120,0,0.05));
          padding: 0.75rem 1rem;
          border-radius: 0 2px 2px 0;
          margin-bottom: 2rem;
        }
        .pj-m-pm-label {
          font-family: var(--font-mono); font-size: 11px; color: var(--orange);
          text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 0.35rem;
        }
        .pj-m-pm-text { font-size: 15px; color: var(--muted); line-height: 1.8; }
        .pj-m-metrics { display: flex; gap: 2.5rem; margin-bottom: 2rem; }
        .pj-m-val { font-family: var(--font-display); font-size: 36px; font-weight: 700; color: var(--orange); line-height: 1; }
        .pj-m-label { font-family: var(--font-mono); font-size: 10px; color: var(--faint); letter-spacing: 0.08em; text-transform: uppercase; margin-top: 4px; }
        .pj-m-tags { display: flex; flex-wrap: wrap; gap: 8px; }

        /* Scrollbar */
        .pj-modal::-webkit-scrollbar { width: 4px; }
        .pj-modal::-webkit-scrollbar-track { background: transparent; }
        .pj-modal::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

        /* ── Responsive ── */
        @media (max-width: 600px) {
          .pj-card { padding: 1.5rem 1.25rem; }
          .pj-c-title { font-size: 19px; }
          .pj-modal { padding: 2rem 1.5rem 2rem; }
          .pj-m-title { font-size: 24px; }
          .pj-m-metrics { gap: 1.5rem; flex-wrap: wrap; }
          .pj-m-val { font-size: 28px; }
        }
        @media (max-width: 400px) {
          .pj-card { padding: 1.25rem 1rem; }
          .pj-modal { padding: 1.75rem 1.25rem; }
        }
      `}</style>

      <div className="container">
        <p ref={labelRef} className="section-label pj-reveal">04 &mdash; Projects</p>
        <h2 ref={titleRef} className="section-title pj-reveal" style={{ transitionDelay: '0.1s' }}>
          Stuff I built<br />from scratch.
        </h2>

        <div ref={wrapRef} className="pj-grid pj-reveal" style={{ transitionDelay: '0.2s' }}>
          {projects.map(p => (
            <div key={p.num} className="pj-card" onClick={() => setActive(p)}>
              <p className="pj-c-num">{p.num}</p>
              <p className="pj-c-type">{p.type}</p>
              <h3 className="pj-c-title">{p.title}</h3>
              <p className="pj-c-tagline">{p.tagline}</p>
              <div className="pj-expand-row">
                <div className="pj-expand-icon">
                  <svg width="11" height="11" viewBox="0 0 11 11" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 9L9 2M9 2H4M9 2V7" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                VIEW PROJECT
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <div className={`pj-overlay${active ? ' open' : ''}`}>
        <div className="pj-backdrop" onClick={() => setActive(null)} />
        {active && (
          <div className="pj-modal">
            <button className="pj-close" onClick={() => setActive(null)} aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 1L9 9M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></button>
            <p className="pj-m-num">{active.num}</p>
            <p className="pj-m-type">{active.type}</p>
            <h3 className="pj-m-title">{active.title}</h3>
            <p className="pj-m-desc">{active.desc}</p>
            {active.pmRole && (
              <div className="pj-m-pm">
                <p className="pj-m-pm-label">My PM Contribution</p>
                <p className="pj-m-pm-text">{active.pmRole}</p>
              </div>
            )}
            <div className="pj-m-metrics">
              {active.metrics.map(m => (
                <div key={m.label}>
                  <p className="pj-m-val">{m.val}</p>
                  <p className="pj-m-label">{m.label}</p>
                </div>
              ))}
            </div>
            <div className="pj-m-tags">
              {active.tags.map(t => (
                <span key={t.label} className={`tag${t.orange ? ' orange' : ''}`}>{t.label}</span>
              ))}
            </div>
            {active.github && (
              <a
                href={active.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  marginTop: '1.5rem',
                  fontFamily: 'var(--font-mono)', fontSize: 13,
                  color: 'var(--orange)', letterSpacing: '0.06em',
                  border: '1px solid var(--orange)', padding: '10px 20px',
                  borderRadius: 2, textDecoration: 'none',
                  transition: 'background 0.15s, color 0.15s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--orange)'; e.currentTarget.style.color = '#000'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--orange)'; }}
              >
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                View on GitHub ↗
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

