import { useEffect, useRef } from 'react';

/**
 * A lightweight companion that walks the whole page.
 *
 * - Fixed to the viewport, so it is present in every section.
 * - Horizontal position follows scroll progress: scrolling down walks it
 *   right, scrolling up walks it back left (and flips it round).
 * - Each section gives it a different height, so it steps up and down as
 *   sections change.
 * - It pauses and looks up ("focuses") while a main heading or primary
 *   button crosses the middle of the screen, or while a link/button has
 *   keyboard focus.
 *
 * No animation loop and no React re-renders: a passive, rAF-throttled
 * scroll listener plus two IntersectionObservers mutate the DOM node
 * directly, and the leg/bob CSS animations only run while it is walking.
 */
const LEVELS = [0, -52, -14, -76, -28, -60, -8, -44];

export default function SiteDog() {
  const dogRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dog = dogRef.current;
    const flip = flipRef.current;
    if (!dog || !flip) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let level = 0;
    let lastY = window.scrollY;
    let frame = 0;
    let idleTimer = 0;
    let keyboardFocus = false;
    const focusedTargets = new Set<Element>();
    const isPaused = () => keyboardFocus || focusedTargets.size > 0;

    const place = () => {
      if (isPaused()) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      // Leave room on the right for the floating WhatsApp button.
      const room = window.innerWidth < 640 ? 104 : 168;
      const x = progress * Math.max(0, window.innerWidth - room);
      dog.style.transform = `translate3d(${x.toFixed(1)}px, ${LEVELS[level % LEVELS.length]}px, 0)`;
    };

    const refreshFocus = () => {
      dog.classList.toggle('is-focused', isPaused());
      if (isPaused()) dog.classList.remove('is-walking');
      else place();
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        if (Math.abs(y - lastY) > 2) flip.style.transform = y < lastY ? 'scaleX(-1)' : 'scaleX(1)';
        lastY = y;
        if (!isPaused()) {
          dog.classList.add('is-walking');
          window.clearTimeout(idleTimer);
          idleTimer = window.setTimeout(() => dog.classList.remove('is-walking'), 650);
          place();
        }
      });
    };

    const sections = Array.from(document.querySelectorAll('main section, main footer, footer'));
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) level = sections.indexOf(entry.target);
        }
        place();
      },
      { rootMargin: '-38% 0px -52% 0px' },
    );
    sections.forEach((section) => sectionObserver.observe(section));

    const targets = document.querySelectorAll('h1, h2, .btn-gold, .btn-gold-outline');
    const targetObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) focusedTargets.add(entry.target);
          else focusedTargets.delete(entry.target);
        }
        refreshFocus();
      },
      // A narrow band across the middle: a brief pause as each main
      // heading / primary button passes through it.
      { rootMargin: '-46% 0px -50% 0px' },
    );
    targets.forEach((target) => targetObserver.observe(target));

    const onFocusIn = (event: FocusEvent) => {
      keyboardFocus = !!(event.target as Element | null)?.closest?.('a, button');
      refreshFocus();
    };
    const onFocusOut = () => {
      keyboardFocus = false;
      refreshFocus();
    };

    place();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', place);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      sectionObserver.disconnect();
      targetObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', place);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(idleTimer);
    };
  }, []);

  return (
    <div ref={dogRef} className="site-dog" aria-hidden="true">
      <span className="site-dog-bubble">🐾</span>
      <div ref={flipRef} className="site-dog-flip">
        <svg viewBox="0 0 120 72" focusable="false">
          <g className="dog-bob">
            <path className="dog-tail" d="M26 36 Q9 30 10 15" fill="none" stroke="#8a4f2a" strokeWidth="6" strokeLinecap="round" />
            <rect className="dog-leg dog-leg-a" x="34" y="48" width="8" height="18" rx="4" fill="#8a4f2a" />
            <rect className="dog-leg dog-leg-b" x="48" y="48" width="8" height="18" rx="4" fill="#a96a35" />
            <rect className="dog-leg dog-leg-b" x="70" y="48" width="8" height="18" rx="4" fill="#8a4f2a" />
            <rect className="dog-leg dog-leg-a" x="84" y="48" width="8" height="18" rx="4" fill="#a96a35" />
            <ellipse cx="58" cy="40" rx="34" ry="18" fill="#c98a4b" />
            <ellipse cx="52" cy="35" rx="13" ry="8" fill="#a96a35" opacity="0.55" />
            <ellipse cx="62" cy="48" rx="22" ry="9" fill="#f3d2a7" opacity="0.8" />
            <g className="dog-head">
              <circle cx="92" cy="28" r="16" fill="#d69a5b" />
              <path className="dog-ear" d="M84 15 Q71 29 79 45 Q92 41 90 21 Z" fill="#8a4f2a" />
              <ellipse cx="105" cy="34" rx="10" ry="7" fill="#f3d2a7" />
              <circle cx="113" cy="32" r="3.5" fill="#2b2118" />
              <circle cx="97" cy="25" r="2.6" fill="#2b2118" />
              <path d="M82 40 Q92 46 101 41" fill="none" stroke="#c9a227" strokeWidth="4" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
