const USD_TO_INR_RATE = 86;

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatINR(usdAmount) {
  return inrFormatter.format(usdAmount * USD_TO_INR_RATE);
}
