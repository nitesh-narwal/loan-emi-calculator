const MAX_AMOUNT = 1_000_000_000; // ₹100 crore
const MAX_RATE = 100;
const MAX_MONTHS = 40 * 12;

// Plain decimals only. Number() alone would also accept "1e5" and "0x10".
const NUMBER_PATTERN = /^-?(\d+(\.\d*)?|\.\d+)$/;

export function parseNumber(text) {
  const trimmed = text.trim();
  return NUMBER_PATTERN.test(trimmed) ? Number(trimmed) : NaN;
}

export function parseAmount(text) {
  return parseNumber(text.replaceAll(',', ''));
}

export function toMonths(tenure, unit) {
  return unit === 'years' ? tenure * 12 : tenure;
}

function getAmountError(text) {
  if (text.trim() === '') return 'Enter the loan amount.';

  const amount = parseAmount(text);
  if (Number.isNaN(amount)) return 'Loan amount must be a number.';
  if (amount < 0) return 'Loan amount cannot be negative.';
  if (amount < 1) return 'Loan amount must be at least ₹1.';
  if (amount > MAX_AMOUNT) return 'Loan amount cannot be more than ₹100 crore.';
  return '';
}

function getRateError(text) {
  if (text.trim() === '') return 'Enter the interest rate.';

  const rate = parseNumber(text);
  if (Number.isNaN(rate)) return 'Interest rate must be a number.';
  if (rate < 0) return 'Interest rate cannot be negative.';
  if (rate > MAX_RATE) return `Interest rate cannot be more than ${MAX_RATE}%.`;
  // Also protects the formula: for a tiny rate, 1 + r equals 1 and the EMI becomes Infinity.
  if (Number(rate.toFixed(2)) !== rate) return 'Use at most 2 decimal places for the rate.';
  return '';
}

function getTenureError(text, unit) {
  if (text.trim() === '') return 'Enter the loan tenure.';

  const tenure = parseNumber(text);
  if (Number.isNaN(tenure)) return 'Tenure must be a number.';
  if (tenure < 0) return 'Tenure cannot be negative.';
  if (tenure === 0) return 'Tenure must be greater than 0.';

  const months = toMonths(tenure, unit);
  if (months > MAX_MONTHS) return 'Tenure cannot be more than 40 years (480 months).';
  if (!Number.isInteger(months)) {
    return unit === 'years'
      ? 'Years must add up to whole months, such as 1.5 or 2.25.'
      : 'Enter a whole number of months.';
  }
  return '';
}

export function validateLoan({ amount, rate, tenure, tenureUnit }) {
  const errors = {};
  const amountError = getAmountError(amount);
  const rateError = getRateError(rate);
  const tenureError = getTenureError(tenure, tenureUnit);

  if (amountError) errors.amount = amountError;
  if (rateError) errors.rate = rateError;
  if (tenureError) errors.tenure = tenureError;

  return errors;
}
