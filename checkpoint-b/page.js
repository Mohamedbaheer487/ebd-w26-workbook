// Checkpoint B — your behaviour. Build it to checkpoint-b/spec.md.
//
// The data is given to you:
import { items } from "./items.js";

// Draws an array of items into #list, replacing whatever was there.
export function renderItems(list) {
  const listElement = document.querySelector("#list");
  listElement.textContent = "";

  for (const item of list) {
    const li = document.createElement("li");
    li.classList.add("product");
    li.textContent = `${item.name} - ${item.price} EGP`;
    listElement.append(li);
  }
}

// Only the bags.
export function matching() {
  return items.filter((item) => item.category === "bags");
}

// Shows everything, then shows only the bags when the button is clicked.
export function start() {
  renderItems(items);

  document.querySelector("#select").addEventListener("click", () => {
    renderItems(matching());
  });
}
