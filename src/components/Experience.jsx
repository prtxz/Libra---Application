import { useEffect, useRef } from 'react';

function useReveal(ref) {
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { ref.current.classList.add('visible'); io.disconnect(); } },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
}

const experiences = [
  {
    period: 'Oct 2025 – Feb 2026',
    company: 'zer0.pro',
    location: 'Bengaluru, IN',
    role: 'Product Management Intern',
    desc: 'Engineering was shipping features without clear specs — releases were inconsistent and issues piled up unresolved. I introduced structured PRDs, sprint planning cadences, and QA validation workflows to give the team a repeatable system. That alone cut unresolved issues by 30% and pushed feature delivery timelines up by 20%+.',
    tags: [
      { label: 'PRDs', orange: true }, { label: 'Sprint Planning', orange: true },
      { label: 'AI Workflows' }, { label: 'QA Validation' }, { label: 'Cross-functional' }, { label: 'Roadmapping' },
    ],
  },
  {
    period: 'Jan 2026 – Present',
    company: 'aden.hq',
    location: 'Open Source / Remote',
    role: 'Open Source Contributor — Autonomous AI Agents',
    desc: 'Spotted a consistent gap between how the autonomous agents were specced to behave and how they actually performed in production. Translated those gaps into structured product feedback — documenting edge cases with expected vs. actual behavior, proposing fixes at the workflow level, and filing GitHub issues that shaped agent reliability improvements. Several contributions were merged into the core pipeline.',
    tags: [
      { label: 'AI Agents', orange: true }, { label: 'Open Source', orange: true },
      { label: 'Debugging' }, { label: 'System Logs' }, { label: 'GitHub' },
    ],
  },
  {
    period: 'Aug 2025 – Sept 2025',
    company: 'flikt',
    location: 'Remote',
    role: 'Software Development Intern',
    desc: 'Frontend-backend gaps were breaking the onboarding flow — users were dropping before activation because API failures had no graceful fallback. I diagnosed the integration bottlenecks, rewrote the affected workflows with proper error handling, and collaborated with the engineering lead to ship the fix within the sprint. API performance improved by 25% and onboarding reliability stabilized.',
    tags: [
      { label: 'React', orange: true }, { label: 'Node.js', orange: true },
      { label: 'REST APIs' }, { label: 'Onboarding' }, { label: 'Frontend' }, { label: 'Performance' },
    ],
  },
];

function ActiveBadge() {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: 'rgba(34,197,94,0.08)', border: '1px solid #22c55e',
      color: '#22c55e', fontFamily: 'var(--font-mono)', fontSize: 11,
      padding: '4px 10px', borderRadius: 2, marginBottom: '0.75rem', letterSpacing: '0.08em',
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', flexShrink: 0, animation: 'pulseDot 2s ease infinite' }} />
      Active
    </div>
  );
}

function ExpItem({ exp, delay }) {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <>
      <style>{`
        .exp-item-reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s; }
        .exp-item-reveal.visible { opacity: 1; transform: translateY(0); }
        .exp-row { display: grid; grid-template-columns: 220px 1fr; gap: 3rem; padding: 2.5rem 0; border-bottom: 1px solid var(--border); transition: padding-left 0.3s ease; cursor: default; }
        .exp-row:hover { padding-left: 1rem; }
        .exp-row:first-child { border-top: 1px solid var(--border); }
        @media (max-width: 900px) { .exp-row { grid-template-columns: 1fr !important; gap: 1rem !important; } }
      `}</style>
      <div ref={ref} className="exp-item-reveal">
        <div className="exp-row">
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 15, color: 'var(--orange)', letterSpacing: '0.05em', marginBottom: 4 }}>{exp.period}</p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{exp.company}</p>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--muted)', letterSpacing: '0.05em' }}>{exp.location}</p>
          </div>
          <div>
            {exp.badge === 'active' && <ActiveBadge />}
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem', fontWeight: 600 }}>{exp.role}</p>
            <p style={{ fontSize: 17, color: 'var(--muted)', lineHeight: 1.8, marginBottom: '1rem' }}>{exp.desc}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {exp.tags.map(t => <span key={t.label} className={`tag${t.orange ? ' orange' : ''}`}>{t.label}</span>)}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function Experience() {
  const titleRef = useRef(null);
  const labelRef = useRef(null);
  useReveal(titleRef);
  useReveal(labelRef);

  return (
    <section id="experience" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <style>{`
          .reveal-el { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
          .reveal-el.visible { opacity: 1; transform: translateY(0); }
        `}</style>
        <p ref={labelRef} className="section-label reveal-el">01 — Experience</p>
        <h2 ref={titleRef} className="section-title reveal-el" style={{ transitionDelay: '0.1s' }}>Things I've<br />already shipped.</h2>
        <p style={{
          fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--faint)',
          letterSpacing: '0.08em', marginBottom: '2.5rem', marginTop: '-1.5rem',
          opacity: 0, animation: 'fadeUp 0.6s ease 0.3s forwards',
        }}>
          Structured internships run concurrently during final year B.Tech — each chosen for speed of ownership and real product exposure.
        </p>

        <div>
          {experiences.map((exp, i) => <ExpItem key={exp.company} exp={exp} delay={i * 0.12} />)}
        </div>
      </div>
    </section>
  );
}
