import { priceFor } from "./catalog.mjs";

export function totalPrice(items) {
  return items.reduce((total, { product, quantity }) => {
    return total + priceFor(product) * quantity;
  }, 0);
}
