import React, { useEffect } from 'react';
import { LINKS } from '../data/links';
import { prefersCalm } from '../hooks/useMotion';
import Converter from './Converter';
import PhotoSwap from './PhotoSwap';

// On arrival the sentence finishes itself twice, then waits for the visitor.
const DEMO = [[1900, 'philippines'], [3700, 'india']];

const openCountries = () => {
  const list = document.getElementById('country');
  list.focus({ preventScroll: true });
  if (list.showPicker) list.showPicker();
};

export default function Hero({ transfer, rates }) {
  const { country, setCountry } = transfer;

  useEffect(() => {
    if (prefersCalm()) return undefined;
    const timers = DEMO.map(([delay, id]) => setTimeout(() => setCountry(id), delay));
    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'input'];
    const stop = () => {
      timers.forEach(clearTimeout);
      events.forEach((name) => window.removeEventListener(name, stop));
    };
    events.forEach((name) => window.addEventListener(name, stop, { passive: true }));
    return stop;
  }, [setCountry]);

  return (
    <section id="top" className="relative -mt-16 md:-mt-20 pt-16 md:pt-20 flex flex-col min-h-[100svh]">
      <span data-orb="1 1 1" className="absolute left-[56%] top-[46%] w-2 h-2" />
      <div className="px-margin flex-1 flex flex-col justify-center py-8 md:py-10">
        <h1 className="display">
          <span className="line"><span className="line-in inline-block" style={{ '--delay': '80ms' }}>Send money to </span></span>
          <span className="flex flex-col lg:flex-row lg:items-center lg:gap-[0.22em] lg:mt-[0.05em]">
            <span className="load-open block lg:flex-1 px-[0.14em] lg:px-[0.1em] my-4 md:my-6 lg:my-0">
              <span className="frame frame-strip rounded-full h-[34vw] lg:h-[0.76em]">
                <PhotoSwap src={country.photo} focus={country.focus} />
              </span>
            </span>
            <span className="line self-start lg:self-auto">
              <button type="button" title="Change country" onClick={openCountries} className="block font-[inherit] tracking-[inherit] text-left">
                <span key={country.id} className="line-in inline-flex items-center gap-[0.14em]">
                  {country.name}
                  <svg viewBox="0 0 12 8" aria-hidden="true" className="w-[0.24em] shrink-0 mt-[0.12em]">
                    <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
                  </svg>
                </span>
              </button>
            </span>
          </span>
        </h1>

        <div className="load-rise flex flex-col md:flex-row md:items-center md:justify-between gap-6 mt-7 md:mt-10" style={{ '--delay': '360ms' }}>
          <p className="text-lead font-semibold max-w-[38ch]">
            Convert and send, receive or request money online, in over 180 countries and 120 currencies.
          </p>
          <a href={LINKS.download} className="btn btn-blue self-start md:self-auto mx-2"><span>Download UnionSend</span></a>
        </div>
      </div>
      <Converter transfer={transfer} rates={rates} />
    </section>
  );
}
