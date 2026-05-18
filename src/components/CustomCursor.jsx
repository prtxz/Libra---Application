import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef  = useRef(null);
  const handRef = useRef(null);
  const [isTouch, setIsTouch] = useState(false);

  const mouse = useRef({ x: -200, y: -200 });
  const dot   = useRef({ x: -200, y: -200 });
  const hand  = useRef({ x: -200, y: -200 });

  const raf = useRef(null);

  useEffect(() => {
    // Detect if primary input is touch (no fine pointer)
    const noFinePointer = !window.matchMedia('(pointer: fine)').matches;
    if (noFinePointer) { setIsTouch(true); return; }

    const dotEl  = dotRef.current;
    const handEl = handRef.current;
    if (!dotEl || !handEl) return;

    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const onEnter = (e) => {
      const t = e.target.closest(
        'a, button, [data-cursor="orange"], .sq-card, .cs-card, .ct-link, .wm-list-item, .pj-card'
      );
      if (t) {
        dotEl.classList.add('cur-dot--hidden');
        handEl.classList.add('cur-hand--visible');
      }
    };
    const onLeave = () => {
      dotEl.classList.remove('cur-dot--hidden');
      handEl.classList.remove('cur-hand--visible');
    };

    const loop = () => {
      // Dot: snappy (0.28)
      dot.current.x += (mouse.current.x - dot.current.x) * 0.28;
      dot.current.y += (mouse.current.y - dot.current.y) * 0.28;

      // Hand: smooth lag (0.12)
      hand.current.x += (mouse.current.x - hand.current.x) * 0.12;
      hand.current.y += (mouse.current.y - hand.current.y) * 0.12;

      dotEl.style.transform  = `translate(${dot.current.x}px,${dot.current.y}px) translate(-50%,-50%)`;
      handEl.style.transform = `translate(${hand.current.x}px,${hand.current.y}px) translate(-4px,-2px)`;

      raf.current = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout',  onLeave);
    raf.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout',  onLeave);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  // Don't render custom cursor on touch devices
  if (isTouch) return null;

  return (
    <>
      <style>{`
        @media (pointer: fine) {
          *, *::before, *::after { cursor: none !important; }
        }

        /* ── Small dot — always visible ── */
        .cur-dot {
          position: fixed;
          top: 0; left: 0;
          width: 7px; height: 7px;
          border-radius: 50%;
          background: var(--orange);
          pointer-events: none;
          z-index: 100000;
          will-change: transform;
          transition: opacity 0.18s ease, transform 0.1s ease;
        }
        .cur-dot--hidden { opacity: 0; }

        /* ── Hand pointer — shown on hover ── */
        .cur-hand {
          position: fixed;
          top: 0; left: 0;
          pointer-events: none;
          z-index: 99999;
          will-change: transform;
          opacity: 0;
          transition: opacity 0.18s ease;
        }
        .cur-hand--visible { opacity: 1; }

        .cur-hand svg {
          width: 28px;
          height: 28px;
          filter: drop-shadow(0 2px 8px rgba(0,0,0,0.5));
        }
      `}</style>

      <div ref={dotRef} className="cur-dot" />

      <div ref={handRef} className="cur-hand">
        {/* Clean hand pointer SVG */}
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12m0 0a1.5 1.5 0 0 1 3 0v1m0 0a1.5 1.5 0 0 1 3 0v1m0 0v2a6 6 0 0 1-6 6H9a5 5 0 0 1-5-5v-3a1.5 1.5 0 0 1 3 0"
            stroke="var(--orange)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}
