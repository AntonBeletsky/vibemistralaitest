export const formatPrice = value => new Intl.NumberFormat('en-IE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0
}).format(value);

export const productLabel = count => count === 1 ? 'product' : 'products';
