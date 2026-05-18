const words = [
  'Ship fast, ship right', '✦', 'Find the real problem', '✦', 'Own it end-to-end', '✦',
  'No hand-holding needed', '✦', 'Talk to users first', '✦', 'Spec before you build', '✦',
  '→ Built for Libra AI →', '✦',
  'First principles always', '✦', 'Taste is non-negotiable', '✦', 'Measure everything', '✦',
  'AI-native mindset', '✦', 'Pixel-perfect or nothing', '✦', 'High agency, low ego', '✦',
  '→ Built for Libra AI →', '✦',
];

const isAccent = w => w === '✦' || w.startsWith('→');

export default function Marquee() {
  return (
    <div style={{
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      padding: '1rem 0',
      background: 'var(--bg2)',
    }} aria-hidden="true">
      <div style={{ display: 'inline-block', animation: 'marquee 22s linear infinite', whiteSpace: 'nowrap' }}>
        {words.map((w, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            color: isAccent(w) ? 'var(--orange)' : 'var(--faint)',
            letterSpacing: '0.1em',
            textTransform: isAccent(w) ? 'none' : 'uppercase',
            padding: '0 2rem',
          }}>{w}</span>
        ))}
      </div>
    </div>
  );
}
