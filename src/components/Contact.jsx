import { useEffect, useRef } from 'react';

function useReveal(ref) {
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { ref.current.classList.add('ct-visible'); io.disconnect(); } },
      { threshold: 0.1 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
}

export default function Contact() {
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const linksRef = useRef(null);
  const ctaRef = useRef(null);
  useReveal(labelRef);
  useReveal(titleRef);
  useReveal(subRef);
  useReveal(linksRef);
  useReveal(ctaRef);

  return (
    <section id="contact" style={{
      background: 'var(--bg)',
      minHeight: '70vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Glow orb */}
      <div style={{
        position: 'absolute',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, #ff683310 0%, transparent 65%)',
        bottom: -200, right: -100, pointerEvents: 'none',
      }} />

      <div className="container" style={{ width: '100%' }}>
        <style>{`
          .ct-reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
          .ct-reveal.ct-visible { opacity: 1; transform: translateY(0); }
          .ct-link { display: flex; align-items: center; gap: 8px; border: 1px solid var(--border-bright); color: var(--muted); font-family: var(--font-mono); font-size: 15px; padding: 12px 24px; border-radius: 2px; text-decoration: none; transition: border-color 0.2s, color 0.2s; letter-spacing: 0.05em; }
          .ct-link:hover { border-color: var(--orange); color: var(--orange); }
          .ct-links-row { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-bottom: 3rem; }
          @media (max-width: 600px) {
            .ct-links-row { flex-direction: column; align-items: stretch; gap: 0.75rem; }
            .ct-link { justify-content: center; font-size: 14px; padding: 12px 16px; }
            #contact .ct-cta { padding: 14px 24px !important; font-size: 13px !important; }
          }
        `}</style>

        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
          <p ref={labelRef} className="section-label ct-reveal" style={{ display: 'block', textAlign: 'center' }}>07 — Let's Talk</p>

          <h2 ref={titleRef} className="ct-reveal" style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 7vw, 80px)', fontWeight: 800,
            lineHeight: 0.95, letterSpacing: '-0.03em', marginBottom: '1.5rem',
            transitionDelay: '0.1s',
          }}>
            Ready to<br /><span style={{ color: 'var(--orange)' }}>ship</span> together.
          </h2>

          <p ref={subRef} className="ct-reveal" style={{ fontSize: 16, color: 'var(--muted)', marginBottom: '3rem', lineHeight: 1.7, transitionDelay: '0.2s' }}>
            I don't do fluff. I'll keep my note crisp.<br />
            Here's my work. Here's my thinking. Let's build Libra's next great product feature.
          </p>

          <div ref={linksRef} className="ct-reveal ct-links-row" style={{ transitionDelay: '0.2s' }}>
            <a href="https://www.linkedin.com/in/prathiksha-guggari" className="ct-link" target="_blank" rel="noopener noreferrer">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              LinkedIn
            </a>
            <a href="https://github.com/prtxz" className="ct-link" target="_blank" rel="noopener noreferrer">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
              &lt;/&gt; GitHub
            </a>
            <a href="mailto:prathikshaguggari@gmail.com" className="ct-link">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>
              prathikshaguggari@gmail.com
            </a>
            <a href="tel:+916360592542" className="ct-link">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.61 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.59a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              +91 6360592542
            </a>
          </div>

          <a
            ref={ctaRef}
            href="https://drive.google.com/file/d/1An_GyJoVOpigtqYTSKo3nt_omQ4E1Gms/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="ct-reveal ct-cta"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: 'var(--orange)', color: '#000',
              fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 500,
              padding: '16px 36px', borderRadius: 2, textDecoration: 'none',
              letterSpacing: '0.06em', textTransform: 'uppercase',
              transition: 'background 0.2s, transform 0.15s',
              transitionDelay: '0.3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#ff8060'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--orange)'; e.currentTarget.style.transform = 'none'; }}
          >
            View Resume ↗
          </a>
        </div>
      </div>
    </section>
  );
}
