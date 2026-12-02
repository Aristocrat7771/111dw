const prices = new Map([
  ["tea", 250],
  ["coffee", 350],
]);

export function priceFor(product) {
  const price = prices.get(product);
  if (price === undefined) {
    throw new Error(`Unknown product: ${product}`);
  }
  return price;
}
