const USD_TO_INR = 90;

export function formatCurrency(usdAmount) {
  const inrAmount = usdAmount * USD_TO_INR;

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(inrAmount);
}
