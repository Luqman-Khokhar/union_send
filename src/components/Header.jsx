import React, { useEffect, useRef, useState } from 'react';
import { LINKS } from '../data/links';
import Logo from './Logo';

const NAV = [
  { href: '#rates', label: 'Rates' },
  { href: '#why', label: 'Why us' },
  { href: '#how', label: 'How it works' },
  { href: '#questions', label: 'Questions' },
];

export default function Header() {
  const menu = useRef(null);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let frame = null;
    let lastY = window.scrollY;
    const update = () => {
      frame = null;
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 120);
        lastY = y;
      }
      setSolid(y > 24);
    };
    const request = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', request, { passive: true });
    return () => {
      window.removeEventListener('scroll', request);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  const closeMenu = () => menu.current.close();

  // The menu belongs to small screens: turning a tablet or widening the window closes it.
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const wide = window.matchMedia('(min-width: 768px)');
    const onChange = () => wide.matches && menu.current.open && menu.current.close();
    wide.addEventListener('change', onChange);
    return () => wide.removeEventListener('change', onChange);
  }, []);

  return (
    <header
      data-solid={solid}
      data-hidden={hidden}
      onFocus={() => setHidden(false)}
      className="site-header sticky top-0 z-30"
    >
      <div className="flex items-center justify-between px-margin h-16 md:h-20">
        <a href="#top" aria-label="UnionSend, back to top" className="block py-3">
          <Logo className="h-5 md:h-7 w-auto" />
        </a>
        <nav aria-label="Main" className="hidden md:flex items-center gap-8 font-semibold">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="py-3 decoration-transparent hover:decoration-current link">{item.label}</a>
          ))}
          <a href={LINKS.download} className="link py-3">Download</a>
        </nav>
        <button type="button" onClick={() => menu.current.showModal()} className="md:hidden font-semibold min-h-[44px] px-2 -mr-2">
          Menu
        </button>
      </div>

      <dialog ref={menu} aria-label="Menu" className="menu bg-ink text-paper">
        <div className="flex flex-col h-full px-margin pb-8">
          <div className="flex items-center justify-between h-16">
            <Logo className="h-5 w-auto" title="UnionSend" />
            <button type="button" onClick={closeMenu} className="font-semibold min-h-[44px] px-2 -mr-2">Close</button>
          </div>
          <nav aria-label="Menu" className="flex flex-col gap-5 mt-auto mb-auto">
            {NAV.map((item, index) => (
              <a key={item.href} href={item.href} onClick={closeMenu} className="menu-item head py-1" style={{ '--i': index }}>{item.label}</a>
            ))}
          </nav>
          <a href={LINKS.download} onClick={closeMenu} className="menu-item btn btn-blue mx-2" style={{ '--i': NAV.length }}><span>Download UnionSend</span></a>
        </div>
      </dialog>
    </header>
  );
}
