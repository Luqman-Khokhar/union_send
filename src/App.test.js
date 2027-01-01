import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from './App';
import { SAVED_RATES } from './data/rates';
import PhotoSwap from './components/PhotoSwap';
import { cleanAmount, convert, formatMoney, toAmount } from './utils/money';

const received = () => within(screen.getByRole('form', { name: 'Convert money' })).getByRole('status');

const respondWith = (rates) => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ result: 'success', time_last_update_unix: 1800000000, rates }),
  });
};

beforeEach(() => respondWith({ ...SAVED_RATES.rates, MXN: 20, PKR: 300 }));

test('cleans what people type into an amount', () => {
  expect(cleanAmount('1,250.505')).toBe('1250.50');
  expect(cleanAmount('abc')).toBe('');
  expect(cleanAmount('-007')).toBe('7');
  expect(cleanAmount('1.2.3')).toBe('1.23');
  expect(cleanAmount('123456789')).toBe('1234567');
});

test.each([
  ['1,250.50', 1250.5], ['12,50', 12.5], ['12,5', 12.5], ['1,250', 1250], ['1,250,000', 1250000],
  ['0,125', 0.12], ['1,2500', 12500], ['12.5,', 12.5], ['.', 0], ['', 0], ['1234567.89', 1234567.89],
])('reads %s as %d, pasted or typed key by key', (text, value) => {
  const typed = [...text].reduce((field, key) => cleanAmount(field + key), '');
  expect(toAmount(cleanAmount(text))).toBe(value);
  expect(toAmount(typed)).toBe(value);
});

test('reads a pasted European amount', () => {
  expect(toAmount(cleanAmount('1.250,50'))).toBe(1250.5);
  expect(toAmount(cleanAmount('1.250.000'))).toBe(1250000);
});

test('a photo that comes back while another is loading is the one that ends on top', () => {
  const { container, rerender } = render(<PhotoSwap src="india.webp" />);
  rerender(<PhotoSwap src="kenya.webp" />);
  rerender(<PhotoSwap src="india.webp" />);
  const photos = container.querySelectorAll('img');
  expect(photos).toHaveLength(3);
  fireEvent.load(photos[2]);
  const left = container.querySelectorAll('img');
  expect(left).toHaveLength(1);
  expect(left[0]).toHaveAttribute('src', 'india.webp');
});

test('a rates response without a date is refused instead of breaking the page', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ result: 'success', rates: SAVED_RATES.rates }) });
  render(<App />);
  expect(await screen.findByRole('button', { name: 'Try again' })).toBeInTheDocument();
});

test('converts through the base currency', () => {
  const rates = { USD: 1, GBP: 0.8, PKR: 280 };
  expect(convert(100, 'USD', 'PKR', rates)).toBe(28000);
  expect(convert(80, 'GBP', 'PKR', rates)).toBeCloseTo(28000);
  expect(formatMoney(1234.5, 'VND')).toBe('1,235');
});

test('the sentence, the converter and the last line follow one transfer', async () => {
  render(<App />);
  const converter = screen.getByRole('form', { name: 'Convert money' });
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Send money to Mexico');
  await waitFor(() => expect(received()).toHaveTextContent('10,000.00 MXN'));

  fireEvent.change(within(converter).getByLabelText('You send'), { target: { value: '200' } });
  fireEvent.change(within(converter).getByLabelText('To'), { target: { value: 'pakistan' } });

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Send money to Pakistan');
  expect(received()).toHaveTextContent('60,000 PKR');
  expect(screen.getByRole('heading', { name: /Send 200 USD\s*to Pakistan/ })).toBeInTheDocument();
});

test('keeps working on saved rates and offers a retry when the live rates fail', async () => {
  global.fetch = jest.fn().mockRejectedValue(new Error('offline'));
  render(<App />);
  const retry = await screen.findByRole('button', { name: 'Try again' });
  expect(screen.getByText('1 January 2027')).toBeInTheDocument();

  respondWith({ ...SAVED_RATES.rates, MXN: 20 });
  fireEvent.click(retry);
  await waitFor(() => expect(received()).toHaveTextContent('10,000.00 MXN'));
  expect(screen.queryByRole('button', { name: 'Try again' })).not.toBeInTheDocument();
});

test('asks for an amount when the field is empty', async () => {
  render(<App />);
  await waitFor(() => expect(received()).toHaveTextContent('10,000.00 MXN'));
  fireEvent.change(screen.getByLabelText('You send'), { target: { value: '' } });
  expect(screen.getByText(/Enter an amount above zero/)).toBeInTheDocument();
});

test('arrow keys move between the ways to pay', async () => {
  render(<App />);
  await waitFor(() => expect(received()).toHaveTextContent('10,000.00 MXN'));
  fireEvent.keyDown(screen.getByRole('tab', { name: 'Send' }), { key: 'ArrowLeft' });
  const last = screen.getByRole('tab', { name: 'Pay online' });
  expect(last).toHaveAttribute('aria-selected', 'true');
  expect(last).toHaveFocus();
});
