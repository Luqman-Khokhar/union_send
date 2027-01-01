const LOCALE = 'en-US';

const GROUPED = { ',': /^[1-9]\d{0,2}(,\d{3})*$/, '.': /^[1-9]\d{0,2}(\.\d{3})*$/ };
const MAX_DIGITS = 7;

const digitsOf = (text) => text.replace(/\D/g, '').replace(/^0+(?=\d)/, '').slice(0, MAX_DIGITS);

/** Splits an amount into whole and cents. Both habits work: 1,250.50 and 1.250,50; 1,250 is a thousand, 12,50 is twelve and a half. */
function readAmount(text) {
  const typed = text.replace(/[^\d.,]/g, '');
  const at = Math.max(typed.lastIndexOf('.'), typed.lastIndexOf(','));
  if (at < 0) return { whole: typed, mark: '', cents: '' };

  const mark = typed[at];
  const other = mark === ',' ? '.' : ',';
  const head = typed.slice(0, at);
  const tail = typed.slice(at + 1);

  if (head.includes(other)) {
    return GROUPED[other].test(head) ? { whole: head, mark, cents: tail } : readAmount(head + tail);
  }
  const isThousands = GROUPED[mark].test(head) && (head.includes(mark) || (mark === ',' && tail.length >= 3));
  if (isThousands) return { whole: typed, mark: '', cents: '' };

  const first = typed.indexOf(mark);
  return { whole: typed.slice(0, first), mark, cents: typed.slice(first + 1).replace(/\D/g, '') };
}

/** What the amount field shows: at most 7 whole digits and 2 decimals, thousands marks kept while they make sense. */
export function cleanAmount(text) {
  const { whole, mark, cents } = readAmount(text);
  const digits = digitsOf(whole);
  if (mark) return `${digits || '0'}${mark}${cents.slice(0, 2)}`;
  const keepsMarks = /^[1-9]\d{0,2}([.,]\d{3})*([.,]\d{0,2})?$/.test(whole) && whole.replace(/\D/g, '').length <= MAX_DIGITS;
  return keepsMarks ? whole : digits;
}

export function toAmount(text) {
  const { whole, cents } = readAmount(text);
  return Number(`${digitsOf(whole) || 0}.${cents.slice(0, 2) || 0}`);
}

export function convert(amount, from, to, rates) {
  return (amount / rates[from]) * rates[to];
}

export function formatMoney(value, currency) {
  const digits = new Intl.NumberFormat(LOCALE, { style: 'currency', currency }).resolvedOptions().maximumFractionDigits;
  return new Intl.NumberFormat(LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}

/** What the visitor typed, grouped, without forcing decimals: 500, 1,250.50 */
export function formatAmount(value) {
  return new Intl.NumberFormat(LOCALE, { minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 }).format(value);
}

export function formatRate(value) {
  return new Intl.NumberFormat(LOCALE, { maximumSignificantDigits: 6 }).format(value);
}

export function formatDate(time) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(time);
}
