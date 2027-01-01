import React, { useEffect, useRef } from 'react';
import earth from '../media/earth-night.mp4';
import poster from '../media/earth-night-poster.webp';
import { prefersCalm, useScrollProgress } from '../hooks/useMotion';

const LEAN = -14;
const START = 0.64;
const ease = (value) => 1 - (1 - value) ** 3;
const between = (value, start, end) => Math.min(1, Math.max(0, (value - start) / (end - start)));

/** A leaning bead that opens into the whole night side of the Earth as the page scrolls. */
export default function Reach() {
  const scene = useRef(null);
  const bead = useRef(null);
  const view = useRef(null);
  const video = useRef(null);
  const words = useRef(null);

  useScrollProgress(scene, (progress) => {
    const open = ease(between(progress, 0, 0.62));
    const scale = START + (1 - START) * open;
    const lean = LEAN * (1 - open);
    bead.current.style.transform = `scale(${scale}) skewX(${lean}deg)`;
    bead.current.style.borderRadius = `${(1 - open) * 50}vmin`;
    view.current.style.transform = `skewX(${-lean}deg) scale(${1 / scale ** 0.6 + 0.12 * (1 - open)})`;
    const spoken = ease(between(progress, 0.5, 0.78));
    words.current.style.opacity = spoken;
    words.current.style.transform = `translateY(${(1 - spoken) * 3}rem)`;
  });

  useEffect(() => {
    const clip = video.current;
    if (prefersCalm() || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) clip.play().catch(() => {});
      else clip.pause();
    }, { rootMargin: '20% 0px' });
    observer.observe(clip);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={scene} aria-labelledby="reach-title" className="stage relative">
      <div data-orb="1.45 1 1" className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={bead} className="absolute inset-0 overflow-hidden bg-ink">
          <div ref={view} className="absolute inset-0">
            <video ref={video} muted loop playsInline preload="none" poster={poster} width="1280" height="720" aria-hidden="true" className="w-full h-full object-cover">
              <source src={earth} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-ink/25" />
          </div>
        </div>
        <div ref={words} className="relative h-full flex flex-col justify-end px-margin pb-10 md:pb-14 text-paper">
          <h2 id="reach-title" className="display">
            180 countries <br />120 currencies
          </h2>
          <p className="text-lead font-semibold mt-6 max-w-[36ch]">Wherever the lights are on, there is probably someone you can send money to.</p>
        </div>
      </div>
    </section>
  );
}
