// The en-IN locale gives lakh/crore grouping, e.g. ₹12,34,567.89
const rupeeFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
});

export function formatRupees(amount) {
  return rupeeFormatter.format(amount);
}
