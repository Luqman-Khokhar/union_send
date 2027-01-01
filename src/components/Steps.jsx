import React, { useEffect, useRef, useState } from 'react';
import AppScreen from './AppScreen';
import Title from './Title';

const STEPS = [
  { title: 'Enter an amount', text: 'Type what you want to send. What they get updates as you type, in their own currency.' },
  { title: 'Choose who gets it', text: 'Pick someone you have sent to before, or add a new person and where they want the money.' },
  { title: 'Check it, then send', text: 'The amount, the rate and any fee sit on one screen. Nothing leaves until you press send.' },
];

export default function Steps({ transfer }) {
  const list = useRef(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const items = [...list.current.children];
    // The current step is the last one whose top has passed the middle of the screen, however fast the scroll was.
    const observer = new IntersectionObserver(() => {
      const passed = items.filter((item) => item.getBoundingClientRect().top <= window.innerHeight / 2).length;
      setStep(Math.max(0, passed - 1));
    }, { rootMargin: '9999px 0px -50% 0px' });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how" aria-labelledby="how-title" className="md:grid md:grid-cols-2">
      <div className="px-margin pt-section md:pb-[18vh]">
        <Title id="how-title" className="display">How it <br />works</Title>
        <ol ref={list}>
          {STEPS.map((item, index) => (
            <li key={item.title} className="md:min-h-[72vh] flex flex-col md:justify-center pt-12 md:pt-0">
              <h3 data-reveal="" className="head max-w-[11ch]">{item.title}</h3>
              <p data-reveal="" style={{ '--i': 1 }} className="text-lead mt-5 max-w-[34ch]">{item.text}</p>
              <div data-orb="1.05 1 1" data-orb-small="1.05 1 0.5" className="phone-crop md:hidden -mx-margin mt-8 pt-10 h-[27rem] overflow-hidden flex justify-center">
                <AppScreen step={index} transfer={transfer} />
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="hidden md:block">
        <div data-orb="1.05 1 1" data-orb-small="1.05 1 0.5" className="sticky top-0 h-[100svh] grid place-items-center">
          <AppScreen step={step} transfer={transfer} />
        </div>
      </div>
    </section>
  );
}
