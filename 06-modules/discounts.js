// discounts.js — a module written for someone else to use.

// A NAMED export: whoever imports it has to ask for `halfPrice` by name.
export function halfPrice(amount) {
  return amount / 2;
}

// The DEFAULT export: one per file, and the importer can name it anything.
const saleName = "Winter sale";
export default saleName;
