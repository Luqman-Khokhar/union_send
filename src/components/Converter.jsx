import React, { useRef } from 'react';
import { COUNTRIES, SEND_CURRENCIES } from '../data/countries';
import { cleanAmount, formatDate, formatMoney, formatRate } from '../utils/money';
import { fit } from '../utils/fit';
import { useTween } from '../hooks/useMotion';

const Chevron = () => (
  <svg viewBox="0 0 12 8" aria-hidden="true" className="w-3 shrink-0 pointer-events-none">
    <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
  </svg>
);

export default function Converter({ transfer, rates }) {
  const { amountText, setAmountText, amount, from, setFrom, country, setCountry, received, rate } = transfer;
  const result = formatMoney(received, country.currency);
  const shown = formatMoney(useTween(received, country.currency), country.currency);
  const empty = amount <= 0;
  const note = useRef(null);

  // The button goes away while the rates load, so focus moves to the sentence it sits in.
  const retry = () => {
    note.current.focus();
    rates.retry();
  };

  return (
    <form aria-label="Convert money" onSubmit={(event) => event.preventDefault()} className="px-margin pt-8 pb-9 md:pt-10">
      <div data-ui="" className="grid gap-4 md:gap-x-10 md:grid-cols-2 lg:grid-cols-[3.9fr_3.9fr_5fr] px-2 md:px-3">
        <div className="field load-rise" style={{ '--delay': '420ms' }}>
          <div className="tile">
            <label htmlFor="amount" className="block text-haze text-small">You send</label>
            <div className="tile-line">
              <input
                id="amount"
                inputMode="decimal"
                autoComplete="off"
                value={amountText}
                onChange={(event) => setAmountText(cleanAmount(event.target.value))}
                aria-invalid={empty}
                aria-describedby="rate-note"
                style={fit(amountText, '100cqw - 6rem')}
              />
              <span className="tile-code flex items-center gap-2">
                <select aria-label="Currency you send" className="field-code" value={from} onChange={(event) => setFrom(event.target.value)}>
                  {SEND_CURRENCIES.map((code) => <option key={code} value={code}>{code}</option>)}
                </select>
                <Chevron />
              </span>
            </div>
          </div>
        </div>

        <div className="field load-rise" style={{ '--delay': '490ms' }}>
          <div className="tile">
            <label htmlFor="country" className="block text-haze text-small">To</label>
            <div className="tile-line">
              <select id="country" value={country.id} onChange={(event) => setCountry(event.target.value)} style={fit(country.name, '100cqw - 1.75rem')}>
                {COUNTRIES.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
              <Chevron />
            </div>
          </div>
        </div>

        <div className="lean bg-violet load-rise md:col-span-2 lg:col-span-1 pt-[0.9rem] pb-4 px-6" style={{ '--delay': '560ms' }}>
          <div className="tile">
            <p className="text-small">They get</p>
            <p className="tile-line justify-between">
              <span key={country.currency} aria-hidden="true" className="pane-in whitespace-nowrap" style={{ '--delay': '0ms', ...fit(result, '100cqw - 4.5rem') }}>{shown}</span>
              <span aria-hidden="true" className="tile-code">{country.currency}</span>
              <output htmlFor="amount country" className="sr-only">{result} {country.currency}</output>
            </p>
          </div>
        </div>
      </div>

      <p id="rate-note" ref={note} tabIndex={-1} className="text-haze mt-6 md:mt-7">
        {empty && <span className="text-paper">Enter an amount above zero. </span>}
        <span className="text-paper">1 {from} = {formatRate(rate)} {country.currency}.</span>{' '}
        Reference rate, <span className="whitespace-nowrap">{formatDate(rates.date)}</span>.{' '}
        {rates.status === 'error' && (
          <>Today’s rates didn’t load. <button type="button" onClick={retry} className="link text-paper py-2 -my-2">Try again</button></>
        )}
      </p>
    </form>
  );
}
