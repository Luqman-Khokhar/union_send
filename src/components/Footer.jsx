import React from 'react';
import { FaXTwitter } from 'react-icons/fa6';
import { RiInstagramFill } from 'react-icons/ri';
import { MdMessage } from 'react-icons/md';
import { CREDITS } from '../data/credits';
import { LINKS } from '../data/links';
import Logo from './Logo';
import Title from './Title';

const CONTACT = [
  { href: LINKS.message, label: 'Message us', Icon: MdMessage },
  { href: LINKS.instagram, label: 'Instagram', Icon: RiInstagramFill },
  { href: LINKS.x, label: 'X', Icon: FaXTwitter },
];

export default function Footer() {
  return (
    <footer className="relative px-margin pt-section pb-8">
      <div className="grid md:grid-cols-12 gap-x-6 gap-y-14">
        <div className="md:col-span-6">
          <Title>Stay in touch</Title>
          <ul className="mt-8 grid gap-2">
            {CONTACT.map(({ href, label, Icon }, index) => (
              <li key={label} data-reveal="" style={{ '--i': index }}>
                <a href={href} className="link inline-flex items-center gap-4 py-2 text-lead font-semibold"><Icon aria-hidden="true" />{label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-start-7 md:col-span-6 grid gap-4 max-w-[60ch] content-end">
          <p>UnionSend is regulated and authorized to conduct money transmission in multiple countries around the world, and is regulated in each country that it operates in.</p>
          <p>Banking services provided by UnionSend Bank.</p>
          <details>
            <summary className="cursor-pointer py-2 font-semibold">Picture credits</summary>
            <ul className="mt-2 grid gap-2 text-haze">
              {CREDITS.map((credit) => (
                <li key={credit.page}>
                  <a href={credit.page} className="link">{credit.title}</a> by {credit.by}, <a href={credit.licenceUrl} className="link">{credit.licence}</a>, {credit.changes || 'cropped'}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
      <span data-orb="1 0.7 0" className="absolute left-1/2 bottom-0 w-2 h-2" />
      <div data-reveal="logo" className="mt-20 md:mt-28"><Logo className="w-full h-auto" title="UnionSend" /></div>
      <p className="mt-8 text-haze">© {new Date().getFullYear()} UnionSend Inc.</p>
    </footer>
  );
}
