import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseAmount, toMonths, validateLoan } from '../src/utils/validation.js';

const validForm = { amount: '500000', rate: '10', tenure: '5', tenureUnit: 'years' };

function errorsFor(changes) {
  return validateLoan({ ...validForm, ...changes });
}

test('accepts a normal loan', () => {
  assert.deepEqual(errorsFor({}), {});
});

test('reports every empty field at once', () => {
  assert.deepEqual(errorsFor({ amount: '', rate: '   ', tenure: '' }), {
    amount: 'Enter the loan amount.',
    rate: 'Enter the interest rate.',
    tenure: 'Enter the loan tenure.',
  });
});

test('rejects invalid loan amounts', () => {
  assert.equal(errorsFor({ amount: '-5000' }).amount, 'Loan amount cannot be negative.');
  assert.equal(errorsFor({ amount: '0' }).amount, 'Loan amount must be at least ₹1.');
  assert.equal(errorsFor({ amount: 'abc' }).amount, 'Loan amount must be a number.');
  assert.equal(errorsFor({ amount: '1e5' }).amount, 'Loan amount must be a number.');
  assert.equal(errorsFor({ amount: ',' }).amount, 'Loan amount must be a number.');
  assert.equal(
    errorsFor({ amount: '1000000001' }).amount,
    'Loan amount cannot be more than ₹100 crore.',
  );
});

test('accepts amounts with commas, paise and the exact upper limit', () => {
  assert.equal(parseAmount('5,00,000.50'), 500000.5);
  assert.deepEqual(errorsFor({ amount: '5,00,000.50' }), {});
  assert.deepEqual(errorsFor({ amount: '1000000000' }), {});
});

test('checks the interest rate', () => {
  assert.deepEqual(errorsFor({ rate: '0' }), {});
  assert.deepEqual(errorsFor({ rate: '100' }), {});
  assert.equal(errorsFor({ rate: '-1' }).rate, 'Interest rate cannot be negative.');
  assert.equal(errorsFor({ rate: '100.5' }).rate, 'Interest rate cannot be more than 100%.');
  assert.equal(errorsFor({ rate: '8,5' }).rate, 'Interest rate must be a number.');
  assert.equal(errorsFor({ rate: '10%' }).rate, 'Interest rate must be a number.');
});

test('limits the interest rate to 2 decimal places', () => {
  const tooPrecise = 'Use at most 2 decimal places for the rate.';

  assert.deepEqual(errorsFor({ rate: '8.35' }), {});
  assert.deepEqual(errorsFor({ rate: '8.500' }), {});
  assert.deepEqual(errorsFor({ rate: '0.01' }), {});
  assert.equal(errorsFor({ rate: '8.125' }).rate, tooPrecise);
  assert.equal(errorsFor({ rate: '0.00000000000001' }).rate, tooPrecise);
});

test('checks the tenure', () => {
  assert.equal(errorsFor({ tenure: '0' }).tenure, 'Tenure must be greater than 0.');
  assert.equal(errorsFor({ tenure: '-2' }).tenure, 'Tenure cannot be negative.');
  assert.equal(errorsFor({ tenure: 'two' }).tenure, 'Tenure must be a number.');
  assert.equal(
    errorsFor({ tenure: '2.5', tenureUnit: 'months' }).tenure,
    'Enter a whole number of months.',
  );
  assert.equal(
    errorsFor({ tenure: '1.3' }).tenure,
    'Years must add up to whole months, such as 1.5 or 2.25.',
  );
});

test('allows part years that make whole months', () => {
  assert.deepEqual(errorsFor({ tenure: '1.5' }), {});
  assert.equal(toMonths(1.5, 'years'), 18);
  assert.equal(toMonths(18, 'months'), 18);
});

test('limits the tenure to 40 years in either unit', () => {
  const tooLong = 'Tenure cannot be more than 40 years (480 months).';

  assert.deepEqual(errorsFor({ tenure: '40' }), {});
  assert.deepEqual(errorsFor({ tenure: '480', tenureUnit: 'months' }), {});
  assert.equal(errorsFor({ tenure: '41' }).tenure, tooLong);
  assert.equal(errorsFor({ tenure: '481', tenureUnit: 'months' }).tenure, tooLong);
});
