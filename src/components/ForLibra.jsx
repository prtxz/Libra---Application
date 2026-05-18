import { useEffect, useRef } from 'react';

function useReveal(ref) {
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { ref.current.classList.add('fl-visible'); io.disconnect(); } },
      { threshold: 0.08 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
}

const traits = [
  { tag: 'Horsepower',       line: 'I shipped features across 3 companies in under 2 years. I read fast, context-switch fast, and don\'t need things explained twice.' },
  { tag: 'Taste',            line: 'I notice misaligned pixels. I can look at a screen, tell you exactly what\'s wrong, and fix it in Figma myself.' },
  { tag: 'Ownership',        line: 'I don\'t wait for direction. I find the problem, write the spec, get alignment, and drive to launch — unblocked.' },
  { tag: 'First principles',  line: 'Every feature I\'ve shipped started with a clear problem statement and hypotheses. I decompose before I build.' },
  { tag: 'AI-native',        line: 'I use AI tools daily, understand their seams, and can tell you where AI adds friction vs. where it genuinely removes it.' },
];

export default function ForLibra() {
  const labelRef  = useRef(null);
  const titleRef  = useRef(null);
  const cardRef   = useRef(null);
  const whyRef    = useRef(null);
  const traitsRef = useRef(null);
  useReveal(labelRef);
  useReveal(titleRef);
  useReveal(cardRef);
  useReveal(whyRef);
  useReveal(traitsRef);

  return (
    <section id="forlibra" style={{ background: '#000', position: 'relative', overflow: 'hidden', paddingTop: '5rem' }}>

      {/* Radial glow */}
      <div style={{
        position: 'absolute', bottom: '-15%', left: '50%', transform: 'translateX(-50%)',
        width: 800, height: 380,
        background: 'radial-gradient(ellipse at center, #ff8050 0%, #cc4400 28%, transparent 70%)',
        opacity: 0.14, filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Dot grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle, #ff805016 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        maskImage: 'radial-gradient(ellipse 100% 55% at 50% 100%, black 0%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 100% 55% at 50% 100%, black 0%, transparent 100%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <style>{`
          .fl-reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
          .fl-reveal.fl-visible { opacity: 1; transform: translateY(0); }

          /* ── Feature card ── */
          .fl-card {
            border: 1px solid #ffffff14;
            border-top: 2px solid var(--orange);
            background: #0a0a0a;
            padding: 2.5rem 3rem;
            max-width: 780px;
            margin-bottom: 5rem;
          }
          .fl-problem {
            font-family: var(--font-mono);
            font-size: 12px;
            color: var(--orange);
            text-transform: uppercase;
            letter-spacing: 0.15em;
            margin-bottom: 0.6rem;
          }
          .fl-feature-title {
            font-family: var(--font-display);
            font-size: clamp(22px, 3vw, 30px);
            font-weight: 700; color: #fff; line-height: 1.2; margin-bottom: 1.25rem;
          }
          .fl-body { font-size: 17px; color: #999; line-height: 1.85; margin-bottom: 1.5rem; }
          .fl-body strong { color: #d4d0ca; font-weight: 500; }
          .fl-hypothesis {
            border-left: 2px solid var(--orange);
            background: rgba(255,128,80,0.05);
            padding: 0.75rem 1rem; border-radius: 0 2px 2px 0;
            font-family: var(--font-mono); font-size: 14px; color: #999; line-height: 1.75;
          }
          .fl-hypothesis strong { color: var(--orange); font-weight: 500; }

          /* ── Why me ── */
          .fl-divider {
            width: 40px; height: 1px;
            background: var(--orange); opacity: 0.4; margin-bottom: 3rem;
          }
          .fl-traits {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 1px;
            background: #ffffff0a;
            border: 1px solid #ffffff0f;
          }
          @media (max-width: 900px) {
            .fl-traits { grid-template-columns: repeat(2, 1fr); }
            .fl-card { padding: 1.75rem 1.5rem; }
          }
          @media (max-width: 500px) {
            .fl-traits { grid-template-columns: 1fr; }
            .fl-card { padding: 1.25rem 1rem; max-width: 100%; }
          }

          .fl-trait-cell {
            background: #000;
            padding: 1.75rem 1.5rem;
            transition: background 0.25s ease;
          }
          .fl-trait-cell:hover { background: #0f0f0f; }
          .fl-trait-tag {
            font-family: var(--font-mono); font-size: 11px; color: var(--orange);
            text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 0.6rem;
          }
          .fl-trait-line { font-size: 14px; color: #888; line-height: 1.7; }
        `}</style>

        {/* ── For Libra: Feature ── */}
        <p ref={labelRef} className="section-label fl-reveal" style={{ color: 'var(--orange)' }}>
          For Libra 
        </p>
        <h2 ref={titleRef} className="section-title fl-reveal" style={{ color: '#fff', transitionDelay: '0.1s' }}>
          One thing I'd<br />build first.
        </h2>

        <div ref={cardRef} className="fl-card fl-reveal" style={{ transitionDelay: '0.2s' }}>
          <p className="fl-problem">The problem I'd solve</p>
          <p className="fl-feature-title">Smart Meeting Prep: 60-second context brief before every call</p>
          <p className="fl-body">
            Libra already sits across calendar and email. The gap: users still walk into meetings cold.
            I'd ship a <strong>pre-meeting brief</strong> that surfaces 60 seconds before the call —
            who's attending, last email thread context, any open action items, and one suggested agenda item.
            Zero setup, zero configuration. It just appears.
          </p>
          <p className="fl-body" style={{ marginBottom: '1.5rem' }}>
            The differentiator: unlike generic AI meeting summaries, Libra's brief reads the <strong>emotional tone</strong> of the last email thread.
            If the last message was terse or unresolved, the brief surfaces that signal — so you walk in knowing the room temperature, not just the agenda.
            That's the detail no other tool provides, and it's only possible because Libra owns the email layer.
          </p>
          <div className="fl-hypothesis">
            <strong>Hypothesis:</strong> If Libra removes the prep anxiety before a meeting, users will
            attribute that calm to Libra — making it sticky in a way no feature list can achieve.
            That's the wedge into daily-driver status.
          </div>
        </div>

        {/* ── Why Me ── */}
        <div ref={whyRef} className="fl-reveal" style={{ transitionDelay: '0.15s' }}>
          <p className="section-label" style={{ color: 'var(--orange)', marginBottom: '0.75rem' }}>Why me</p>
          <h2 className="section-title" style={{ color: '#fff', marginBottom: '2.5rem' }}>
            What I bring<br />to the table.
          </h2>
          <div className="fl-divider" />
        </div>

        <div ref={traitsRef} className="fl-traits fl-reveal" style={{ transitionDelay: '0.25s', marginBottom: '1rem' }}>
          {traits.map(t => (
            <div key={t.tag} className="fl-trait-cell">
              <p className="fl-trait-tag">{t.tag}</p>
              <p className="fl-trait-line">{t.line}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
