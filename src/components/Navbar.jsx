import { useState, useEffect } from 'react';

const links = [
  { label: 'Work',        href: '#experience', num: '01' },
  { label: 'Case Study',  href: '#casestudy',  num: '02' },
  { label: 'Stack',       href: '#toolkit',    num: '03' },
  { label: 'Projects',    href: '#projects',   num: '04' },
  { label: 'For Libra',  href: '#forlibra',   num: '05' },
  { label: 'Side Quests', href: '#sidequests', num: '06' },
  { label: 'Talk',        href: '#contact',    num: '07' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleLinkClick = (href) => {
    closeMenu();
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 600);
  };

  return (
    <>
      <style>{`
        /* Nav link stagger fade-in */
        .menu-link-enter {
          opacity: 0;
          transform: translateY(20px);
          /* Only animate opacity & transform with stagger; color always instant */
          transition: opacity 0.45s ease, transform 0.45s ease;
        }
        .menu-link-enter.is-open {
          opacity: 1;
          transform: translateY(0);
        }
        /* Color change must always be instant — no delay, no slow fade */
        .menu-link-enter {
          color: var(--text);
          transition: opacity 0.45s ease, transform 0.45s ease, color 0.08s ease;
        }
        .menu-link-enter:hover { color: var(--orange) !important; transition-delay: 0s !important; }

        /* Hamburger bars */
        .hb-bar {
          display: block;
          height: 2px;
          border-radius: 2px;
          background: var(--orange);
          transition: transform 0.38s cubic-bezier(0.23,1,0.32,1),
                      opacity 0.22s ease,
                      width 0.25s ease;
        }
      `}</style>

      {/* ── FIXED NAVBAR STRIP ── */}
      <nav style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 400,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.25rem 4rem',
        background: menuOpen ? 'transparent' : scrolled ? 'rgba(9,9,9,0.92)' : 'rgba(9,9,9,0.5)',
        backdropFilter: menuOpen ? 'none' : 'blur(14px)',
        borderBottom: `1px solid ${scrolled && !menuOpen ? 'var(--border)' : 'transparent'}`,
        transition: 'background 0.4s, border-color 0.3s',
      }}>
        <a href="#hero" onClick={closeMenu} style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 13,
          color: 'var(--orange)',
          letterSpacing: '0.05em',
          textDecoration: 'none',
        }}>PRATHIKSHA</a>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '8px',
            display: 'flex', flexDirection: 'column', gap: 6,
            alignItems: 'flex-end',
          }}
        >
          <span className="hb-bar" style={{
            width: 28,
            transform: menuOpen ? 'translateY(8px) rotate(45deg)' : 'none',
          }} />
          <span className="hb-bar" style={{
            width: 18,
            opacity: menuOpen ? 0 : 1,
          }} />
          <span className="hb-bar" style={{
            width: menuOpen ? 28 : 22,
            transform: menuOpen ? 'translateY(-8px) rotate(-45deg)' : 'none',
          }} />
        </button>
      </nav>

      {/* ── FULL-PAGE PULL-DOWN OVERLAY (slides top → bottom) ── */}
      <div style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        zIndex: 300,
        transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.65s cubic-bezier(0.76, 0, 0.24, 1)',
        background: '#090909',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Subtle grid bg */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage:
            'linear-gradient(rgba(255,104,57,0.04) 1px, transparent 1px),' +
            'linear-gradient(90deg, rgba(255,104,57,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        {/* Orange glow orb */}
        <div style={{
          position: 'absolute', pointerEvents: 'none',
          width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,104,57,0.08) 0%, transparent 65%)',
          top: '40%', left: '30%', transform: 'translate(-50%, -50%)',
        }} />

        {/* Bottom border */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: 1, background: 'var(--border)',
        }} />

        {/* Nav content */}
        <div className="menu-nav-content" style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '7rem 4rem 3rem',
          position: 'relative', zIndex: 1,
          maxWidth: 1400, margin: '0 auto', width: '100%',
        }}>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11, color: 'var(--orange)',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            marginBottom: '2rem',
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? 'none' : 'translateY(12px)',
            transition: `opacity 0.4s ease ${menuOpen ? '0.4s' : '0s'}, transform 0.4s ease ${menuOpen ? '0.4s' : '0s'}`,
          }}>→ Navigate</p>

          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={`menu-link-enter${menuOpen ? ' is-open' : ''}`}
              style={{
                transitionDelay: menuOpen ? `${0.32 + i * 0.06}s` : '0s',
                display: 'flex', alignItems: 'baseline', gap: '1.25rem',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(22px, 3.5vw, 44px)',
                fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.15,
                textDecoration: 'none',
                borderBottom: '1px solid var(--border)',
                padding: '0.45rem 0',
              }}
              onClick={e => { e.preventDefault(); handleLinkClick(l.href); }}
            >
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 11,
                color: 'var(--faint)', letterSpacing: '0.1em', fontWeight: 400,
              }}>{l.num}</span>
              {l.label}
            </a>
          ))}


        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          nav { padding: 1rem 1.5rem !important; }
          .menu-link-enter { font-size: clamp(20px, 4vw, 36px) !important; }
        }
        @media (max-width: 600px) {
          nav { padding: 0.875rem 1.25rem !important; }
          .menu-link-enter { font-size: clamp(18px, 5.5vw, 30px) !important; }
        }
        @media (max-width: 480px) {
          nav { padding: 0.75rem 1rem !important; }
          .menu-link-enter { font-size: clamp(16px, 5vw, 26px) !important; }
        }
        /* Menu overlay padding on mobile */
        @media (max-width: 768px) {
          .menu-nav-content { padding: 5rem 1.5rem 2rem !important; }
        }
        @media (max-width: 480px) {
          .menu-nav-content { padding: 4.5rem 1rem 1.5rem !important; }
        }
      `}</style>
    </>
  );
}
