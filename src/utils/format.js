export function formatPrice(value) {
  return `$${Number(value).toLocaleString('en-US')}`;
}

export function discountPercent(product) {
  if (!product.oldPrice || product.oldPrice <= product.price) return 0;
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
}
