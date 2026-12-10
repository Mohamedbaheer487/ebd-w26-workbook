// Checkpoint A — your work goes in this file.
//
// Read checkpoint-a/spec.md. It was written for your GitHub account and it is
// the only description of the task that matters.
//
// Check your work with:  npm test a

import { findAllOrders, findOrderById } from "./orders-db.js";

// 1. Every order from the database.
export async function loadOrders() {
  const orders = await findAllOrders();
  return orders;
}

// 2. Only the orders from Giza that were cancelled.
export function myOrders(orders) {
  return orders.filter((order) => order.city === "Giza" && order.status === "cancelled");
}

// 3. The highest single price in the list (quantity ignored), 0 when empty.
export function summarize(orders) {
  return orders.reduce((highest, order) => (order.price > highest ? order.price : highest), 0);
}

// 4. A label for one order, or "Order {id} not found". Never throws.
export async function describeOrder(id) {
  try {
    const order = await findOrderById(id);
    const { item, quantity, student } = order;
    return `${item} x${quantity} ordered by ${student}`;
  } catch (error) {
    return `Order ${id} not found`;
  }
}

// 5. JSON text keeping only item and price from each order.
export function toJsonLines(orders) {
  const slim = orders.map((order) => ({ item: order.item, price: order.price }));
  return JSON.stringify(slim);
}
