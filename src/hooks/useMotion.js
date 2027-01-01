import { useEffect, useRef, useState } from 'react';

export const prefersCalm = () =>
  typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Marks every [data-reveal] once, when it enters the screen. The CSS does the moving. */
export function useReveals(rootRef) {
  useEffect(() => {
    const targets = rootRef.current.querySelectorAll('[data-reveal]');
    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((target) => target.setAttribute('data-in', ''));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute('data-in', '');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -4% 0px', threshold: 0.05 });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [rootRef]);
}

/** Counts from the last shown number to the new one. A new unit jumps: an old currency must never show under a new name. */
export function useTween(target, unit, duration = 500) {
  const [shown, setShown] = useState(target);
  const current = useRef(target);
  const lastUnit = useRef(unit);
  const sameUnit = lastUnit.current === unit;

  useEffect(() => {
    const jump = lastUnit.current !== unit;
    lastUnit.current = unit;
    if (jump || prefersCalm() || !Number.isFinite(target)) {
      current.current = target;
      setShown(target);
      return undefined;
    }
    const from = current.current;
    const start = performance.now();
    let frame;
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 4;
      current.current = progress === 1 ? target : from + (target - from) * eased;
      setShown(current.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, unit, duration]);

  return sameUnit ? shown : target;
}

/** Calls onProgress(0..1) while the element scrolls past a stage that is held one screen tall. */
export function useScrollProgress(ref, onProgress) {
  const callback = useRef(onProgress);
  callback.current = onProgress;

  useEffect(() => {
    if (prefersCalm()) return undefined;
    let frame = null;
    const update = () => {
      frame = null;
      const box = ref.current.getBoundingClientRect();
      const travel = box.height - window.innerHeight;
      callback.current(Math.min(1, Math.max(0, -box.top / travel)));
    };
    const request = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [ref]);
}
