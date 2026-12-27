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
      <div ref={flipRef} className="site-dog-flip">
        <span className="site-dog-bubble">🐾</span>
        <svg viewBox="0 0 120 96" role="presentation" focusable="false">
          <g className="dog-bob">
            <g className="dog-leg dog-leg-b">
              <path d="M34 66v18" stroke="#b96a32" strokeWidth="8" strokeLinecap="round" />
              <path d="M34 84h9" stroke="#8a4b22" strokeWidth="6" strokeLinecap="round" />
            </g>
            <g className="dog-leg">
              <path d="M76 66v18" stroke="#b96a32" strokeWidth="8" strokeLinecap="round" />
              <path d="M76 84h9" stroke="#8a4b22" strokeWidth="6" strokeLinecap="round" />
            </g>
            <path className="dog-tail" d="M22 52C10 46 6 34 12 24" fill="none" stroke="#c97b3d" strokeWidth="8" strokeLinecap="round" />
            <ellipse cx="54" cy="58" rx="34" ry="18" fill="#d98e4a" />
            <ellipse cx="46" cy="52" rx="15" ry="9" fill="#f2c184" opacity=".75" />
            <g className="dog-head">
              <circle cx="86" cy="42" r="19" fill="#e09a55" />
              <path className="dog-ear" d="M76 28c-8 2-11 16-5 25 5 7 14 3 15-6 1-10-3-20-10-19Z" fill="#8a4b22" />
              <ellipse cx="101" cy="50" rx="13" ry="9" fill="#f2c184" />
              <circle cx="112" cy="47" r="4" fill="#2b211c" />
              <circle cx="91" cy="38" r="3.2" fill="#2b211c" />
              <path d="M96 56c4 3 9 3 13 0" fill="none" stroke="#8a4b22" strokeWidth="2.5" strokeLinecap="round" />
            </g>
            <path d="M72 55c6 5 13 6 20 2" fill="none" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}
