import { useEffect, useRef } from 'react';
import DotField from './DotField';


export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* DotField interactive background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <DotField
          dotRadius={1.5}
          dotSpacing={16}
          bulgeStrength={70}
          glowRadius={200}
          sparkle={false}
          waveAmplitude={0}
          gradientFrom="rgba(255, 128, 80, 0.55)"
          gradientTo="rgba(255, 60, 10, 0.25)"
          glowColor="#090909"
        />
      </div>

      {/* Vignette — dark edges keep text readable */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(9,9,9,0.35) 20%, rgba(9,9,9,0.85) 100%)',
      }} />

      {/* Content */}
      <div className="hero-inner" style={{ position: 'relative', zIndex: 2, maxWidth: 1240, margin: '0 auto', width: '100%' }}>
        <div style={{
          marginBottom: '2rem',
          opacity: 0,
          animation: 'fadeUp 0.8s ease 0.2s forwards',
          display: 'flex', flexDirection: 'column', gap: '0.6rem',
        }}>
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: 12,
            color: 'var(--orange)', letterSpacing: '0.15em', textTransform: 'uppercase',
            border: '1px solid var(--orange)', padding: '4px 12px', borderRadius: 2,
            display: 'inline-block', alignSelf: 'flex-start',
          }}>
            → Applying for AI PM Intern @ Libra AI
          </span>
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: 11,
            color: 'var(--faint)', letterSpacing: '0.1em',
          }}>
            B.Tech Electronics &amp; Communication Engineering · Dayananda Sagar University · 2026
          </span>
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(64px, 10vw, 120px)',
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: '-0.03em',
          marginBottom: '1.5rem',
          opacity: 0,
          animation: 'fadeUp 0.8s ease 0.4s forwards',
        }}>
          Building AI<br />
          products that<br />
          <span style={{ color: 'var(--orange)', display: 'block' }}>actually ship.</span>
        </h1>

        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 18,
          color: 'var(--muted)',
          maxWidth: 480,
          lineHeight: 1.6,
          marginBottom: '3rem',
          opacity: 0,
          animation: 'fadeUp 0.8s ease 0.6s forwards',
        }}>
I want to make Libra the AI product people can't imagine working without. I get there through user insight, crisp specs, and relentless execution.</p>

        <div className="hero-cta" style={{
          display: 'flex', gap: '1rem', alignItems: 'center',
          opacity: 0, animation: 'fadeUp 0.8s ease 0.8s forwards',
        }}>
          <a href="#forlibra" style={{
            display: 'inline-block',
            background: 'var(--orange)',
            color: '#000',
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            padding: '14px 28px',
            textDecoration: 'none',
            borderRadius: 2,
            transition: 'background 0.2s, transform 0.15s',
          }}
            onMouseEnter={e => { e.target.style.background = '#ff8060'; e.target.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.target.style.background = 'var(--orange)'; e.target.style.transform = 'none'; }}
          >What I'd build for Libra →</a>

          <a href="#contact" style={{
            display: 'inline-block',
            border: '1px solid var(--border-bright)',
            color: 'var(--muted)',
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            padding: '14px 28px',
            textDecoration: 'none',
            borderRadius: 2,
            transition: 'border-color 0.2s, color 0.2s',
          }}
            onMouseEnter={e => { e.target.style.borderColor = 'var(--orange)'; e.target.style.color = 'var(--orange)'; }}
            onMouseLeave={e => { e.target.style.borderColor = 'var(--border-bright)'; e.target.style.color = 'var(--muted)'; }}
          >Let's talk</a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '3rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        opacity: 0, animation: 'fadeIn 1s ease 1.5s forwards',
        zIndex: 2, pointerEvents: 'none',
      }}>
        <div style={{
          width: 1, height: 48,
          background: 'linear-gradient(var(--orange), transparent)',
          animation: 'scrollPulse 2s ease infinite',
        }} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--faint)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Scroll</span>
      </div>

      <style>{`
        #hero .hero-inner { padding: 0 3.5rem; }
        @media (max-width: 900px) {
          #hero .hero-inner { padding: 0 1.5rem; }
        }
        @media (max-width: 600px) {
          #hero .hero-inner { padding: 0 1.25rem; }
          #hero .hero-cta { flex-direction: column; align-items: flex-start; }
          #hero .hero-cta a { width: 100%; text-align: center; box-sizing: border-box; }
          #hero .hero-badge span { font-size: 11px !important; }
        }
        @media (max-width: 480px) {
          #hero .hero-inner { padding: 0 1rem; }
        }
      `}</style>
    </section>
  );
}
