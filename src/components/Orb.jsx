import React, { useEffect, useRef } from 'react';
import { prefersCalm } from '../hooks/useMotion';

const EASE_MS = 190;
const POINTER_REACH = 36;
const mix = (a, b, t) => a + (b - a) * t;
const blend = (from, to, t) => Object.fromEntries(Object.keys(from).map((key) => [key, mix(from[key], to[key], t)]));
const smooth = (t) => t * t * (3 - 2 * t);

/**
 * Every [data-orb="scale opacity rim"] on the page is a place the circle visits while it is near the middle of the screen.
 * The rim fades where it would cross small text; data-orb-small overrides the numbers on phones and tablets.
 */
function readStops() {
  const isSmall = window.innerWidth < 1024;
  return [...document.querySelectorAll('[data-orb]')].reduce((stops, place) => {
    const box = place.getBoundingClientRect();
    if (!box.width) return stops;
    const [scale, opacity, rim] = ((isSmall && place.dataset.orbSmall) || place.dataset.orb).split(' ').map(Number);
    return [...stops, { x: box.left + box.width / 2, y: box.top + box.height / 2, scale, opacity, rim }];
  }, []);
}

function whereNow() {
  const stops = readStops();
  const middle = window.innerHeight / 2;
  const next = stops.findIndex((stop) => stop.y > middle);
  if (next === 0) return stops[0];
  if (next < 0) return stops[stops.length - 1];
  const from = stops[next - 1];
  const to = stops[next];
  const t = smooth((middle - from.y) / (to.y - from.y));
  const place = blend(from, to, t);
  // The rim goes dark on the way and lights up on arrival.
  return { ...place, rim: place.rim * Math.abs(2 * t - 1) };
}

/** The client's purple circle: one layer behind the whole page that travels with the scroll and sends out a ring when `pulse` changes. */
export default function Orb({ pulse }) {
  const orb = useRef(null);
  const rim = useRef(null);
  const ring = useRef(null);
  const lastPulse = useRef(pulse);

  useEffect(() => {
    if (prefersCalm()) return undefined;
    const pointer = { x: 0, y: 0 };
    let now = null;
    let frame = null;
    let lastTime = 0;

    const draw = (time) => {
      const place = whereNow();
      const goal = { ...place, x: place.x + pointer.x, y: place.y + pointer.y };
      const t = now ? 1 - Math.exp(-Math.min(64, time - lastTime) / EASE_MS) : 1;
      now = blend(now || goal, goal, t);
      lastTime = time;
      orb.current.style.transform = `translate3d(${now.x}px, ${now.y}px, 0) translate(-50%, -50%) scale(${now.scale})`;
      orb.current.style.opacity = now.opacity;
      rim.current.style.opacity = now.rim;
      const still = Math.hypot(goal.x - now.x, goal.y - now.y) < 0.4 && Math.abs(goal.scale - now.scale) < 0.002;
      frame = still ? null : requestAnimationFrame(draw);
    };
    const wake = () => {
      if (frame !== null) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(draw);
    };
    const follow = (event) => {
      if (event.pointerType !== 'mouse') return;
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2 * POINTER_REACH;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2 * POINTER_REACH;
      wake();
    };

    wake();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    window.addEventListener('pointermove', follow, { passive: true });
    return () => {
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      window.removeEventListener('pointermove', follow);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (lastPulse.current === pulse) return;
    lastPulse.current = pulse;
    if (prefersCalm() || !ring.current.animate) return;
    ring.current.animate(
      [{ transform: 'scale(1)', opacity: 0.9 }, { transform: 'scale(1.75)', opacity: 0 }],
      { duration: 1300, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
    );
  }, [pulse]);

  return (
    <div className="orb-layer" aria-hidden="true">
      <div ref={orb} className="orb">
        <div className="orb-breath">
          <span className="orb-halo" />
          <span className="orb-disc" />
          <span ref={rim} className="orb-rim" />
        </div>
        <span ref={ring} className="orb-ring" />
      </div>
    </div>
  );
}
