import React from 'react';
import { LINKS } from '../data/links';
import { formatAmount } from '../utils/money';
import PhotoSwap from './PhotoSwap';
import Title from './Title';

export default function Download({ transfer }) {
  const { amount, from, country } = transfer;
  const first = amount > 0 ? `Send ${formatAmount(amount)} ${from}` : 'Send money';
  const longest = Math.max(first.length, country.name.length + 3, 13);

  return (
    <section id="download" data-orb="2.1 1 1" aria-labelledby="download-title" className="px-margin py-section md:py-[16vw]">
      <Title
        id="download-title"
        className="display"
        style={{ fontSize: `min(var(--display), calc((100vw - 2 * var(--margin)) / ${(longest * 0.56).toFixed(2)}))` }}
      >
        {first} <br />to {country.name}
      </Title>
      <div className="grid md:grid-cols-12 gap-x-6 gap-y-8 mt-10 md:mt-16 items-center">
        <a href={LINKS.download} data-reveal="" className="btn btn-blue md:col-span-7 mx-5 md:mx-8 py-8 md:py-14 text-head tracking-display !font-extrabold !whitespace-normal text-center">
          <span>Download UnionSend</span>
        </a>
        <div data-reveal="" style={{ '--i': 1 }} className="md:col-span-5 px-5 md:px-8">
          <div className="frame rounded-[2rem] h-44 md:h-60">
            <PhotoSwap src={country.photo} focus={country.focus} alt={country.place} />
          </div>
        </div>
      </div>
    </section>
  );
}
