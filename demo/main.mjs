import { totalPrice } from "./order.mjs";

const order = [
  { product: "tea", quantity: 2 },
  { product: "coffee", quantity: 1 },
];

console.log(totalPrice(order));
