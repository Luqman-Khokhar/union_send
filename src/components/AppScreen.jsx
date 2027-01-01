import React from 'react';
import { fit } from '../utils/fit';
import { formatAmount, formatMoney, formatRate } from '../utils/money';

const big = (text) => fit(text, '13.5rem', '1.6rem');

const PEOPLE = [['Mum', 'Bank account'], ['Sam', 'Mobile wallet'], ['Landlord', 'Bank account']];

function AmountScreen({ sent, got, transfer }) {
  return (
    <>
      <p className="font-semibold text-center">Send money</p>
      <div className="ui-card mt-5">
        <p className="text-small text-haze">You send</p>
        <p className="font-extrabold tracking-display leading-[2.2rem]" style={big(sent)}>{sent}</p>
      </div>
      <div className="ui-card mt-3">
        <p className="text-small text-haze">They get</p>
        <p className="font-extrabold tracking-display leading-[2.2rem]" style={big(got)}>{got}</p>
      </div>
      <div className="grid grid-cols-3 gap-y-1 mt-auto text-center text-[1.35rem] font-semibold">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map((key) => <span key={key} className="py-1.5">{key}</span>)}
      </div>
      <p className="ui-button mt-3">Continue to {transfer.country.name}</p>
    </>
  );
}

function PersonScreen({ transfer }) {
  return (
    <>
      <p className="font-semibold text-center">Who is it for?</p>
      <div className="mt-5 grid gap-3">
        {PEOPLE.map(([name, kind], index) => (
          <div key={name} className="ui-card flex items-center gap-4" style={index === 0 ? { background: '#6A0DAD' } : undefined}>
            <span className="w-11 h-11 rounded-full grid place-items-center font-extrabold bg-paper text-ink">{name[0]}</span>
            <span>
              <span className="block font-semibold">{name}</span>
              <span className="block text-small">{kind}, {transfer.country.name}</span>
            </span>
          </div>
        ))}
      </div>
      <p className="font-semibold mt-5 text-center">Add someone new</p>
      <p className="ui-button mt-auto">Send to Mum</p>
    </>
  );
}

function CheckScreen({ sent, got, transfer }) {
  return (
    <>
      <p className="font-semibold text-center">Check and send</p>
      <div className="ui-card mt-5">
        <p className="text-small text-haze">Mum gets</p>
        <p className="font-extrabold tracking-display leading-[2.2rem]" style={big(got)}>{got}</p>
      </div>
      <div className="ui-card mt-3">
        <p className="ui-row"><span className="text-haze">You send</span><span className="font-semibold">{sent}</span></p>
        <p className="ui-row"><span className="text-haze">Rate</span><span className="font-semibold">1 {transfer.from} = {formatRate(transfer.rate)}</span></p>
        <p className="ui-row"><span className="text-haze">To</span><span className="font-semibold">Mum, {transfer.country.name}</span></p>
      </div>
      <p className="ui-button mt-auto">Send {sent}</p>
    </>
  );
}

const SCREENS = [AmountScreen, PersonScreen, CheckScreen];

/** The app, showing the transfer the visitor set up at the top of the page. */
export default function AppScreen({ step, transfer }) {
  const sent = `${formatAmount(transfer.amount)} ${transfer.from}`;
  const got = `${formatMoney(transfer.received, transfer.country.currency)} ${transfer.country.currency}`;
  return (
    <div data-ui="" aria-hidden="true" className="app-ui relative w-[20rem] h-[36rem] rounded-[2.6rem] bg-[#33244F] p-2.5 text-left">
      <div className="relative w-full h-full rounded-[2rem] bg-ink overflow-hidden">
        {SCREENS.map((Screen, index) => (
          <div
            key={Screen.name}
            className="phone-screen absolute inset-0 flex flex-col px-5 pt-6 pb-5"
            style={{ opacity: index === step ? 1 : 0, visibility: index === step ? 'visible' : 'hidden', transform: `translateX(${Math.sign(index - step) * 2}rem)` }}
          >
            <Screen sent={sent} got={got} transfer={transfer} />
          </div>
        ))}
      </div>
    </div>
  );
}
