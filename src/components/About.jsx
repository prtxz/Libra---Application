import { useEffect, useRef } from 'react';

function useReveal(ref) {
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { ref.current.classList.add('sq-visible'); io.disconnect(); } },
      { threshold: 0.08 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
}

const quests = [
  {
    icon: '🏆',
    type: 'Hackathon — $1,000 Prize',
    name: 'Runner-up, Agentic Ethereum Global Hackathon',
    desc: 'Awarded $1,000 for developing CLEN 3.0 — a blockchain-based peer-to-peer lending platform with a conversational AI agent for automating admin workflows and user interactions.',
    result: '→ $1,000 Awarded',
  },
  {
    icon: '🌐',
    type: 'Webathon',
    name: 'Runner-up, Web Wizards Webathon',
    desc: 'Built a dynamic full-stack web application with advanced UI/UX workflows under competitive time constraints, earning runner-up recognition for design quality and technical execution.',
    result: '→ Runner-up',
  },
  {
    icon: '⚡',
    type: 'Secretary — IEEE SPS DSU',
    name: 'Secretary, IEEE SPS DSU',
    desc: 'Coordinated 7+ technical events at the IEEE Signal Processing Society student chapter. Managed documentation, member engagement, and cross-chapter communications.',
    result: '→ 7+ Events Coordinated',
  },
  {
    icon: '🎨',
    type: 'Design & Marketing Lead — IEEE MTTS DSU',
    name: 'Design & Marketing Lead, IEEE MTTS DSU',
    desc: 'Led branding, promotions, and outreach for technical workshops at the IEEE Microwave Theory & Technology Society chapter, driving event attendance and community engagement.',
    result: '→ Branding & Outreach',
  },
  {
    icon: '💻',
    type: 'Webmaster — IEEE DSU',
    name: 'Webmaster, IEEE DSU',
    desc: 'Managed website systems and led the technical team of the IEEE student chapter at Dayananda Sagar University, ensuring platform reliability and digital presence.',
    result: '→ Chapter Tech Lead',
  },
  {
    icon: '📈',
    type: 'Mentorship',
    name: 'Mentor, DSU Techflix Hackathon',
    desc: 'Engaged in mentoring students nationwide for 24hr Hackathon giving them technical and product insights and guiding them through their projects.',
    result: '→ One of them secured First place',
  },
];

function QuestCard({ q }) {
  return (
    <div className="sq-card">
      <div className="sq-icon" style={{
        width: 40, height: 40, border: '1px solid var(--border-bright)',
        borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '1.25rem', fontSize: 18, transition: 'border-color 0.35s ease',
      }}>{q.icon}</div>
      <p className="sq-type" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--orange)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.5rem', transition: 'color 0.35s ease' }}>{q.type}</p>
      <p className="sq-name" style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--text)', marginBottom: '0.5rem', lineHeight: 1.2, transition: 'color 0.35s ease' }}>{q.name}</p>
      <p className="sq-desc" style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7, marginBottom: '1rem', transition: 'color 0.35s ease' }}>{q.desc}</p>
      <p className="sq-result" style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--orange)', display: 'flex', alignItems: 'center', gap: 6, transition: 'color 0.35s ease' }}>{q.result}</p>
    </div>
  );
}

export default function SideQuests() {
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const gridRef = useRef(null);
  useReveal(labelRef);
  useReveal(titleRef);
  useReveal(gridRef);

  return (
    <section id="sidequests" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <style>{`
          .sq-reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
          .sq-reveal.sq-visible { opacity: 1; transform: translateY(0); }
          .sq-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); }
          @media (max-width: 900px) { .sq-grid { grid-template-columns: 1fr !important; } }
          @media (min-width: 600px) and (max-width: 900px) { .sq-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          .sq-card { background: var(--bg); padding: 2rem; transition: background 0.2s ease, border-left 0.2s ease; cursor: default; border-left: 2px solid transparent; }
          .sq-card:hover { background: var(--bg3) !important; border-left: 2px solid var(--orange); }
          .sq-card:hover .sq-icon { border-color: var(--orange) !important; }
          .sq-card:hover .sq-type { color: var(--orange) !important; }
          .sq-card:hover .sq-name { color: var(--text) !important; }
          .sq-card:hover .sq-desc { color: #aaa !important; }
          .sq-card:hover .sq-result { color: var(--orange) !important; }
        `}</style>

        <p ref={labelRef} className="section-label sq-reveal">06 — Side Quests</p>
        <h2 ref={titleRef} className="section-title sq-reveal" style={{ transitionDelay: '0.1s' }}>Beyond<br />the resume.</h2>

        <div ref={gridRef} className="sq-grid sq-reveal" style={{ transitionDelay: '0.2s' }}>
          {quests.map(q => <QuestCard key={q.name} q={q} />)}
        </div>
      </div>
    </section>
  );
}
