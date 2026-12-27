import { useEffect, useRef } from 'react';

/**
 * A big companion that continuously walks around the whole viewport.
 * - Fixed to the viewport (140px on desktop, 90px on mobile via CSS), so
 *   it is present in every section and never stays in one place.
 * - A requestAnimationFrame loop walks it between waypoints spread over
 *   the full viewport: right along the bottom, up the right side, left
 *   along the top, down the left side, then diagonally through the
 *   middle and corners before looping. It flips round whenever it
 *   changes horizontal direction, and its legs keep moving throughout.
 * - No React re-renders: the loop mutates the DOM node directly.
 * - prefers-reduced-motion keeps it still in the bottom-left corner.
 */
const WAYPOINTS: Array<[number, number]> = [
  [0.02, 0.86],
  [0.88, 0.86],
  [0.88, 0.06],
  [0.03, 0.06],
  [0.45, 0.45],
  [0.88, 0.35],
  [0.1, 0.64],
  [0.58, 0.05],
  [0.04, 0.3],
  [0.55, 0.87],
];

export default function SiteDog() {
  const dogRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dog = dogRef.current;
    const flip = flipRef.current;
    if (!dog || !flip) return;

    const margin = 8;
    const maxX = () => Math.max(margin, window.innerWidth - dog.offsetWidth - margin);
    const maxY = () => Math.max(margin, window.innerHeight - dog.offsetHeight - margin);
    const place = (x: number, y: number) => {
      dog.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      place(margin, maxY());
      return;
    }

    dog.classList.add('is-walking');
    let x = margin;
    let y = maxY();
    let target = 1;
    let frame = 0;
    let last = performance.now();
    let bubbleTimer = 0;
    place(x, y);

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const [fx, fy] = WAYPOINTS[target % WAYPOINTS.length];
      const tx = margin + fx * (maxX() - margin);
      const ty = margin + fy * (maxY() - margin);
      const dx = tx - x;
      const dy = ty - y;
      const distance = Math.hypot(dx, dy);
      const speed = window.innerWidth < 640 ? 105 : 145;
      const travel = speed * dt;

      if (distance <= Math.max(travel, 1)) {
        x = tx;
        y = ty;
        target += 1;
        dog.classList.add('is-focused');
        window.clearTimeout(bubbleTimer);
        bubbleTimer = window.setTimeout(() => dog.classList.remove('is-focused'), 900);
      } else {
        x += (dx / distance) * travel;
        y += (dy / distance) * travel;
      }
      if (dx < -2) flip.style.transform = 'scaleX(-1)';
      else if (dx > 2) flip.style.transform = 'scaleX(1)';
      place(x, y);
      frame = window.requestAnimationFrame(step);
    };
    frame = window.requestAnimationFrame(step);

    const onResize = () => {
      x = Math.min(Math.max(margin, x), maxX());
      y = Math.min(Math.max(margin, y), maxY());
      place(x, y);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(bubbleTimer);
      window.removeEventListener('resize', onResize);
      dog.classList.remove('is-walking', 'is-focused');
    };
  }, []);

  return (
    <div ref={dogRef} className="site-dog" aria-hidden="true">
      <span className="site-dog-bubble">🐾</span>
      <div ref={flipRef} className="site-dog-flip">
        <svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g className="dog-bob">
            <path className="dog-tail" d="M24 34 Q10 30 8 16" stroke="#d99a55" strokeWidth="7" strokeLinecap="round" fill="none" />
            <g className="dog-leg dog-leg-b"><rect x="30" y="46" width="7" height="20" rx="3.5" fill="#c98a4b" /></g>
            <g className="dog-leg"><rect x="40" y="46" width="7" height="20" rx="3.5" fill="#d99a55" /></g>
            <g className="dog-leg dog-leg-b"><rect x="70" y="46" width="7" height="20" rx="3.5" fill="#c98a4b" /></g>
            <g className="dog-leg"><rect x="80" y="46" width="7" height="20" rx="3.5" fill="#d99a55" /></g>
            <ellipse cx="56" cy="38" rx="34" ry="17" fill="#e6b06e" />
            <ellipse cx="44" cy="33" rx="13" ry="9" fill="#c98a4b" opacity="0.65" />
            <ellipse cx="58" cy="46" rx="24" ry="8" fill="#f4e3c8" opacity="0.8" />
            <g className="dog-head">
              <circle cx="92" cy="28" r="15" fill="#e6b06e" />
              <path className="dog-ear" d="M84 16 Q74 24 80 38 Q88 40 90 28 Z" fill="#a96a35" />
              <ellipse cx="104" cy="34" rx="10" ry="7" fill="#f4e3c8" />
              <circle cx="112" cy="31" r="3.4" fill="#33261a" />
              <circle cx="96" cy="25" r="2.6" fill="#33261a" />
              <path d="M82 40 Q92 46 101 41" fill="none" stroke="#c9a227" strokeWidth="4" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
