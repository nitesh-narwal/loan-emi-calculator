import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateEmi, calculateLoan } from '../src/utils/emi.js';
import { formatRupees } from '../src/utils/format.js';

function assertLoan([principal, annualRate, months], [emi, totalInterest, totalPayment]) {
  const loan = calculateLoan(principal, annualRate, months);

  assert.equal(formatRupees(loan.emi), emi);
  assert.equal(formatRupees(loan.totalInterest), totalInterest);
  assert.equal(formatRupees(loan.totalPayment), totalPayment);
}

test('₹1,00,000 at 12% for 12 months', () => {
  assertLoan([100000, 12, 12], ['₹8,884.88', '₹6,618.55', '₹1,06,618.55']);
});

test('₹5,00,000 at 10% for 5 years', () => {
  assertLoan([500000, 10, 60], ['₹10,623.52', '₹1,37,411.34', '₹6,37,411.34']);
});

test('₹10,00,000 at 8.5% for 20 years', () => {
  assertLoan([1000000, 8.5, 240], ['₹8,678.23', '₹10,82,775.76', '₹20,82,775.76']);
});

test('₹25,00,000 at 9% for 15 years', () => {
  assertLoan([2500000, 9, 180], ['₹25,356.66', '₹20,64,199.63', '₹45,64,199.63']);
});

test('a single instalment is the principal plus one month of interest', () => {
  assertLoan([50000, 12, 1], ['₹50,500.00', '₹500.00', '₹50,500.00']);
});

test('0% interest splits the principal equally', () => {
  assertLoan([60000, 0, 12], ['₹5,000.00', '₹0.00', '₹60,000.00']);
});

test('0% interest with a recurring decimal keeps the total equal to the principal', () => {
  assertLoan([100000, 0, 3], ['₹33,333.33', '₹0.00', '₹1,00,000.00']);
});

test('0% interest never shows negative zero', () => {
  assertLoan([1, 0, 49], ['₹0.02', '₹0.00', '₹1.00']);
});

test('handles the largest allowed loan', () => {
  assertLoan(
    [1_000_000_000, 100, 480],
    ['₹8,33,33,333.33', '₹39,00,00,00,000.00', '₹40,00,00,00,000.00'],
  );
});

test('paying the EMI every month brings the balance to zero', () => {
  const principal = 2500000;
  const monthlyRate = 9 / 12 / 100;
  const emi = calculateEmi(principal, 9, 180);

  let balance = principal;
  for (let month = 1; month <= 180; month++) {
    balance = balance * (1 + monthlyRate) - emi;
  }

  assert.ok(Math.abs(balance) < 0.01, `balance left over: ${balance}`);
});
