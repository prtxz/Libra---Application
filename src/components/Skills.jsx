import { useEffect, useRef, useState } from 'react';

function useReveal(ref) {
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { ref.current.classList.add('tk-visible'); io.disconnect(); } },
      { threshold: 0.1 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
}

const categories = [
  {
    label: 'Fullstack',
    tools: ['React.js', 'Node.js', 'Python', 'REST APIs', 'System Design', 'SDLC', 'AWS', 'Docker'],
  },
  {
    label: 'AI & Analytics',
    tools: ['AI Product Management', 'AI Agents', 'Conversational AI', 'AI Automation Workflows', 'Product Analytics', 'KPI Tracking', 'Funnel Analysis', 'Activation Metrics', 'Retention Metrics', 'A/B Testing', 'User Behavior Analysis', 'Market Research', 'Competitive Analysis', 'SQL', 'Excel'],
  },
  {
    label: 'Product & Design',
    tools: ['Product Discovery', 'PRDs', 'Feature Prioritization', 'Roadmapping', 'User Stories', 'MVP Launches', 'Product Lifecycle Management', 'Sprint Planning', 'Agile Workflows', 'Product Experimentation', 'User Journey Mapping', 'UX Optimization', 'Design Reviews', 'Figma'],
  },
  {
    label: 'Tools',
    tools: ['Jira', 'Notion', 'Postman', 'Google Analytics', 'Slack', 'GitHub', 'Linear', 'Loom'],
  },
];

function SkillDropdown({ label, tools, delay }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s`,
        position: 'relative',
      }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onClick={() => setOpen(o => !o)}
    >
      {/* Row label — full-width bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.25rem 1.75rem',
        borderBottom: `1px solid ${open ? 'var(--orange)' : 'var(--border)'}`,
        cursor: 'pointer',
        transition: 'border-color 0.25s',
        userSelect: 'none',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            color: 'var(--faint)',
            letterSpacing: '0.1em',
          }}>
            {String(categories.indexOf(categories.find(c => c.label === label)) + 1).padStart(2, '0')}
          </span>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(20px, 3vw, 36px)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: open ? 'var(--orange)' : 'var(--text)',
            transition: 'color 0.25s',
          }}>
            {label}
          </span>
        </div>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 13,
          color: open ? 'var(--orange)' : 'var(--faint)',
          letterSpacing: '0.08em',
          transition: 'color 0.25s, transform 0.25s',
          display: 'inline-block',
          transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
        }}>+</span>
      </div>

      {/* Dropdown tools panel */}
      <div style={{
        overflow: 'hidden',
        maxHeight: open ? 400 : 0,
        opacity: open ? 1 : 0,
        transition: 'max-height 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease',
        background: 'rgba(255,104,57,0.03)',
        borderBottom: open ? '1px solid var(--border)' : 'none',
      }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
          padding: '1.25rem 1.75rem',
        }}>
          {tools.map(tool => (
            <span key={tool} style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 14,
              color: 'var(--muted)',
              border: '1px solid var(--border-bright)',
              padding: '6px 14px',
              borderRadius: 2,
              letterSpacing: '0.05em',
              background: 'rgba(255,255,255,0.02)',
              transition: 'color 0.15s, border-color 0.15s',
            }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--orange)'; e.currentTarget.style.borderColor = 'var(--orange)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border-bright)'; }}
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Toolkit() {
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  useReveal(labelRef);
  useReveal(titleRef);

  return (
    <section id="toolkit" style={{ background: 'var(--bg2)' }}>
      <div className="container">
        <style>{`
          .tk-reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
          .tk-reveal.tk-visible { opacity: 1; transform: translateY(0); }
        `}</style>

        <p ref={labelRef} className="section-label tk-reveal">03 — Toolkit</p>
        <h2 ref={titleRef} className="section-title tk-reveal" style={{ transitionDelay: '0.1s' }}>How I work.</h2>

        <div style={{ border: '1px solid var(--border)', borderBottom: 'none' }}>
          {categories.map((cat, i) => (
            <SkillDropdown
              key={cat.label}
              label={cat.label}
              tools={cat.tools}
              delay={0.15 + i * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
