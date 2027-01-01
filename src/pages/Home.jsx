import React, { useEffect, useMemo, useRef, useState } from 'react';
import Orb from '../components/Orb';
import Header from '../components/Header';
import Hero from '../components/Hero';
import RateBoard from '../components/RateBoard';
import Reasons from '../components/Reasons';
import Reach from '../components/Reach';
import Steps from '../components/Steps';
import Ways from '../components/Ways';
import Questions from '../components/Questions';
import Download from '../components/Download';
import Footer from '../components/Footer';
import { findCountry } from '../data/countries';
import { convert, toAmount } from '../utils/money';
import { useReveals } from '../hooks/useMotion';
import useRates from '../hooks/useRates';
const HomePage = () => {

  // const [loading, setLoading] = useState(true);

  // useEffect(() => {

  //   const timer = setTimeout(() => {
  //     setLoading(false);
  //   }, 1000); 

  //   return () => clearTimeout(timer);
  // }, []);

  // if (loading) {
  //   return <Loader />;
  // }

  const root = useRef(null);
  const rates = useRates();
  const [amountText, setAmountText] = useState('500');
  const [from, setFrom] = useState('USD');
  const [countryId, setCountry] = useState('mexico');
  useReveals(root);

  // The browser looks for #questions before React has drawn it, so shared section links are followed here.
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView({ behavior: 'instant' });
  }, []);

  // One transfer runs through the whole page: what is typed at the top is what the app, the rates and the last line show.
  const transfer = useMemo(() => {
    const amount = toAmount(amountText);
    const country = findCountry(countryId);
    return {
      amountText, setAmountText, amount, from, setFrom, country, setCountry,
      rate: convert(1, from, country.currency, rates.rates),
      received: convert(amount, from, country.currency, rates.rates),
    };
  }, [amountText, from, countryId, rates.rates]);

  return (
    <div ref={root} className="page">
      <Orb pulse={countryId} />
      <Header />
      <main>
        <Hero transfer={transfer} rates={rates} />
        <RateBoard transfer={transfer} rates={rates} />
        <Reasons />
        <Reach />
        <Steps transfer={transfer} />
        <Ways transfer={transfer} />
        <Questions />
        <Download transfer={transfer} />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
