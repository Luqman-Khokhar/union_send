import React from 'react';
import { LINKS } from '../data/links';
import Title from './Title';

const QUESTIONS = [
  ['Where can I send money?', 'To over 180 countries, in 120 currencies. The converter at the top of this page lists twelve of them; the full list is in the app.'],
  ['Is the rate here the rate I get?', 'It is a reference rate, updated once a day, so you know what to expect. Your final rate and any fee show in the app before you confirm.'],
  ['Can I ask someone to pay me?', 'Yes. Create a request with the amount and a note, and send it to them. They check it and pay.'],
  ['Is UnionSend regulated?', 'Yes. UnionSend is regulated and authorized to conduct money transmission in multiple countries, and is regulated in each country it operates in.'],
  ['When can I reach someone?', 'Our team answers Monday to Friday.'],
];

export default function Questions() {
  return (
    <section id="questions" aria-labelledby="questions-title" className="relative px-margin py-section">
      <span data-orb="0.7 0.55 0.8" data-orb-small="0.8 0.45 0" className="absolute left-[12%] bottom-[18%] w-2 h-2" />
      <div className="grid md:grid-cols-12 gap-x-6 gap-y-12">
        <div className="md:col-span-5">
          <Title id="questions-title">Good questions</Title>
          <p data-reveal="" className="mt-6 max-w-[32ch] text-lead">
            Yours isn’t here? <a href={LINKS.message} className="link font-semibold">Message us</a>, Monday to Friday.
          </p>
        </div>
        <div className="md:col-start-7 md:col-span-6">
          {QUESTIONS.map(([question, answer], index) => (
            <details key={question} name="questions" open={index === 0} data-reveal="" style={{ '--i': index }} className="faq">
              <summary className="flex items-center justify-between gap-6 py-4 text-lead font-semibold">
                {question}
                <span className="faq-bead w-3.5 h-3.5 rounded-full bg-haze shrink-0 mr-2" />
              </summary>
              <p className="pb-5 max-w-[56ch]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
