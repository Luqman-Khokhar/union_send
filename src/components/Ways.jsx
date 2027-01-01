import React, { useRef, useState } from 'react';
import { formatAmount, formatMoney } from '../utils/money';
import { fit } from '../utils/fit';
import Title from './Title';

const Card = ({ title, big, rows, action }) => (
  <div data-ui="" aria-hidden="true" className="app-ui bg-ink rounded-[1.75rem] p-6 w-full max-w-[27rem]">
    <p className="font-semibold">{title}</p>
    <p className="leading-[2.6rem] font-extrabold tracking-display mt-1" style={fit(big, '100vw - 6rem', '2.1rem')}>{big}</p>
    <div className="ui-card mt-5">
      {rows.map(([label, value]) => (
        <p key={label} className="ui-row"><span className="text-haze">{label}</span><span className="font-semibold text-right">{value}</span></p>
      ))}
    </div>
    <p className="ui-button mt-4">{action}</p>
  </div>
);

const WAYS = [
  {
    id: 'send', label: 'Send', text: 'Send money to a person abroad, and see what they get in their own currency before it goes.',
    card: ({ amount, from, received, country }) => ({ title: 'Sent to Mum', big: `${formatAmount(amount)} ${from}`, rows: [['Mum gets', `${formatMoney(received, country.currency)} ${country.currency}`], ['Going to', country.name]], action: 'Send again' }),
  },
  {
    id: 'receive', label: 'Receive', text: 'Share your UnionSend details and get paid from abroad, without spelling out account numbers.',
    card: () => ({ title: 'Sam sent you', big: '120.00 EUR', rows: [['From', 'Sam, Germany'], ['Note', 'Concert tickets']], action: 'Say thanks' }),
  },
  {
    id: 'request', label: 'Request', text: 'Ask for the exact amount you are owed. They open your request, check it and pay.',
    card: () => ({ title: 'Request from Ali', big: '45.00 USD', rows: [['For', 'Dinner on Friday'], ['Status', 'Waiting for Ali']], action: 'Send a reminder' }),
  },
  {
    id: 'pay', label: 'Pay online', text: 'Choose UnionSend at the checkout and approve the payment from your phone.',
    card: () => ({ title: 'Pay the bookshop', big: '64.90 USD', rows: [['Order', '3 books'], ['Paying with', 'UnionSend']], action: 'Approve payment' }),
  },
];

export default function Ways({ transfer }) {
  const tabs = useRef([]);
  const [active, setActive] = useState(0);
  const way = WAYS[active];

  const onKeyDown = (event) => {
    const moves = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: WAYS.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = (moves[event.key] + WAYS.length) % WAYS.length;
    setActive(next);
    tabs.current[next].focus();
  };

  return (
    <section id="ways" aria-labelledby="ways-title" className="px-margin py-section">
      <Title id="ways-title" className="text-lead font-extrabold tracking-[-0.03em]">What you can do with UnionSend</Title>

      <div role="tablist" aria-labelledby="ways-title" onKeyDown={onKeyDown} data-reveal="" className="grid grid-cols-2 md:flex md:justify-between gap-x-6 gap-y-4 mt-6 md:mt-8">
        {WAYS.map((item, index) => (
          <button
            key={item.id}
            ref={(node) => { tabs.current[index] = node; }}
            type="button"
            role="tab"
            id={`way-${item.id}`}
            aria-selected={index === active}
            aria-controls="way-panel"
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className="way-tab text-left font-extrabold tracking-[-0.05em] leading-none whitespace-nowrap text-[clamp(1.5rem,8.4vw,2.1rem)] md:text-[clamp(2.1rem,5.7vw,7rem)] pb-2"
          >
            {item.label}
            <span className="way-mark block h-2 md:h-3 rounded-full bg-lilac mt-3 md:mt-5" />
          </button>
        ))}
      </div>

      <div id="way-panel" role="tabpanel" tabIndex={0} aria-labelledby={`way-${way.id}`} className="grid md:grid-cols-2 gap-10 items-center mt-12 md:mt-20 md:min-h-[24rem]">
        <p key={`${way.id}-text`} className="pane-in text-[clamp(1.4rem,2.5vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.03em] max-w-[30ch]">{way.text}</p>
        <div key={way.id} className="pane-in flex md:justify-end" style={{ '--delay': '70ms' }} data-orb="0.85 0.95 1" data-orb-small="0.9 0.95 0.5">
          <Card {...way.card(transfer)} />
        </div>
      </div>
    </section>
  );
}
