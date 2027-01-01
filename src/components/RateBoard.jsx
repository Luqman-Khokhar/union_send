import React, { useState } from 'react';
import { COUNTRIES } from '../data/countries';
import { convert, formatAmount, formatMoney } from '../utils/money';
import { fit } from '../utils/fit';
import PhotoSwap from './PhotoSwap';
import Title from './Title';

export default function RateBoard({ transfer, rates }) {
  const { amount, from, country, setCountry } = transfer;
  const [pointedAt, setPointedAt] = useState(null);
  const shown = pointedAt || country;
  const base = amount > 0 ? amount : 1;
  const rows = COUNTRIES.map((item) => ({ item, value: formatMoney(convert(base, from, item.currency, rates.rates), item.currency) }));
  const longest = rows.map(({ item, value }) => `${item.name} ${value} ${item.currency}`).sort((a, b) => b.length - a.length)[0];

  return (
    <section id="rates" aria-labelledby="rates-title" className="px-margin pt-16 md:pt-24 pb-section">
      <Title id="rates-title">What {formatAmount(base)} {from} buys today</Title>

      <div className="grid md:grid-cols-12 gap-x-6 gap-y-10 mt-10 md:mt-16">
        <figure className="md:col-span-5 md:sticky md:top-24 self-start" data-reveal="">
          <div data-orb="0.95 0.9 1" data-orb-small="0.95 0.9 0.5" className="px-[7%] md:px-[12%]">
            <div className="frame rounded-[2rem] aspect-[16/10] md:aspect-[4/5] md:max-h-[74vh] w-full" style={{ '--swap': '420ms' }}>
              <PhotoSwap src={shown.photo} focus="50% 50%" alt={shown.place} />
            </div>
          </div>
          <figcaption className="mt-5 text-haze px-1">{shown.place}</figcaption>
        </figure>

        <ul className="tile rate-list text-lead md:col-start-7 md:col-span-6" onMouseLeave={() => setPointedAt(null)}>
          {rows.map(({ item, value }, index) => (
            <li key={item.id} data-reveal="row" style={{ '--i': index % 6 }}>
              <button
                type="button"
                aria-pressed={item.id === country.id}
                onClick={() => setCountry(item.id)}
                onMouseEnter={() => setPointedAt(item)}
                onFocus={() => setPointedAt(item)}
                onBlur={() => setPointedAt(null)}
                style={fit(longest, '100cqw - 1.5rem')}
                className="rate-row relative w-full min-h-[3.4rem] flex items-center justify-between gap-4 text-left whitespace-nowrap font-semibold"
              >
                <span className="flex items-center">
                  <span className="rate-bead absolute left-0 w-3.5 h-3.5 rounded-full bg-lilac" />
                  <span className="rate-name">{item.name}</span>
                </span>
                <span>
                  {value}
                  <span className="text-haze inline-block w-[3.2em] text-right">{item.currency}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <span data-orb="0.9 0.8 1" data-orb-small="0.85 0.45 0" className="block w-2 h-2 mx-auto md:hidden -translate-y-72" />

      <p className="text-haze mt-12 md:mt-16 max-w-[62ch] md:ml-[50%]">
        These are reference rates, updated once a day. Your final rate and any fee show in the app before you confirm.{' '}
        <a href="https://www.exchangerate-api.com" className="link text-paper">Rates by Exchange Rate API</a>
      </p>
    </section>
  );
}
