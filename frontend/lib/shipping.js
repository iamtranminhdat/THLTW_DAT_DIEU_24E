export function calculateShippingFee(subtotal) {
  const amount = Number(subtotal) || 0;
  if (amount <= 0) return 0;

  return 15000 + Math.ceil(amount / 20000) * 1000;
}
