import { useCallback, useEffect, useState } from 'react';
import { SAVED_RATES } from '../data/rates';

const RATES_URL = 'https://open.er-api.com/v6/latest/USD';
const TIMEOUT = 8000;
const CODES = Object.keys(SAVED_RATES.rates);

/** Daily reference rates. Starts on the saved set, so the converter works on the first paint. */
export default function useRates() {
  const [state, setState] = useState({ ...SAVED_RATES, status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const fail = () => setState((current) => ({ ...current, status: 'error' }));
    const timer = setTimeout(() => {
      controller.abort();
      fail();
    }, TIMEOUT);
    const load = async () => {
      try {
        const response = await fetch(RATES_URL, { signal: controller.signal });
        if (!response.ok) throw new Error(`Rates request failed: ${response.status}`);
        const body = await response.json();
        const valid = body?.result === 'success' && body.time_last_update_unix > 0 && CODES.every((code) => body.rates?.[code] > 0);
        if (!valid) throw new Error('Rates response is incomplete');
        setState({ rates: body.rates, date: body.time_last_update_unix * 1000, status: 'ready' });
      } catch (error) {
        if (!controller.signal.aborted) fail();
      } finally {
        clearTimeout(timer);
      }
    };
    load();
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setState((current) => ({ ...current, status: 'loading' }));
    setAttempt((count) => count + 1);
  }, []);

  return { ...state, retry };
}
