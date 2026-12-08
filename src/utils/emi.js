// Nothing is rounded here. Values are rounded only when formatted for display.
export function calculateEmi(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    return principal / months;
  }

  const growth = (1 + monthlyRate) ** months;
  return (principal * monthlyRate * growth) / (growth - 1);
}

export function calculateLoan(principal, annualRate, months) {
  const emi = calculateEmi(principal, annualRate, months);

  // At 0%, emi * months can land just below the principal (1 / 49 * 49 does),
  // which would show the interest as "-₹0.00".
  const totalPayment = annualRate === 0 ? principal : emi * months;
  const totalInterest = totalPayment - principal;

  return { emi, totalInterest, totalPayment };
}
