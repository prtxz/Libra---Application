export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '1rem',
    }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--faint)', letterSpacing: '0.05em' }}>© 2026 — Prathiksha</p>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--faint)', letterSpacing: '0.05em' }}>
        Built for <span style={{ color: 'var(--orange)' }}>Libra AI</span> — AI PM Intern Application
      </p>
      <style>{`
        footer { padding: 2rem 3.5rem; }
        @media (max-width: 900px) { footer { padding: 2rem 1.5rem; } }
        @media (max-width: 600px) { footer { flex-direction: column; text-align: center; padding: 1.75rem 1.25rem; } }
        @media (max-width: 480px) { footer { padding: 1.5rem 1rem; } }
      `}</style>
    </footer>
  );
}
