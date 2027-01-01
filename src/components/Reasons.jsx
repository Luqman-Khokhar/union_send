import React from 'react';
import phoneInHand from '../images/reason-phone-in-hand.webp';
import phoneOnDesk from '../images/reason-phone-on-desk.webp';
import laughing from '../images/reason-laughing.webp';
import paying from '../images/reason-paying.webp';
import Title from './Title';

// Four beads in the logo's order, two purples crossed. fx and fy point back to the centre of the circle they come out of.
const REASONS = [
  { title: 'The rate comes first', text: 'Today’s reference rate is on this page, before you download anything.', photo: phoneOnDesk, alt: 'A phone on a white desk beside a plant and a coffee', bead: '#6A0DAD', fx: 1, fy: 1 },
  { title: 'One app for all of it', text: 'Send, receive, request and pay online without switching apps.', photo: phoneInHand, alt: 'A hand holding up a phone in a café', bead: '#B98AF0', fx: -1, fy: 1 },
  { title: 'People who answer', text: 'Our team is here to help you Monday to Friday.', photo: laughing, alt: 'A person with curly hair laughing against a blue wall', bead: '#B98AF0', fx: 1, fy: -1 },
  { title: 'Regulated where it works', text: 'UnionSend is authorized to transmit money and regulated in each country it operates in.', photo: paying, alt: 'A hand paying with a phone at a card reader', bead: '#6A0DAD', fx: -1, fy: -1 },
];

export default function Reasons() {
  return (
    <section id="why" aria-labelledby="why-title" className="px-margin pt-section pb-12 md:pb-16">
      <Title id="why-title">Why choose UnionSend</Title>
      <ul data-orb="0.92 1 1" data-orb-small="0.92 0.6 0" className="beads mt-12 md:mt-16">
        {REASONS.map((reason, index) => (
          <li key={reason.title} className="bead-item">
            <div
              data-reveal=""
              className="bead frame"
              style={{ '--bead': reason.bead, '--fx': reason.fx, '--fy': reason.fy, '--i': index }}
            >
              <img src={reason.photo} alt={reason.alt} width="640" height="640" loading="lazy" decoding="async" />
            </div>
            <div data-reveal="" className="bead-text" style={{ '--i': index + 3 }}>
              <h3 className="text-lead font-extrabold tracking-[-0.03em]">{reason.title}</h3>
              <p className="mt-2 text-haze max-w-[30ch]">{reason.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
