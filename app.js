"use strict";

const STORAGE_KEY = "family-grocery-list-v1";
const NAME_KEY = "family-grocery-list-name";

const form = document.getElementById("add-form");
const nameInput = document.getElementById("item-name");
const qtyInput = document.getElementById("item-qty");
const categorySelect = document.getElementById("item-category");
const addedByInput = document.getElementById("item-added-by");
const listEl = document.getElementById("list");
const emptyEl = document.getElementById("empty");
const summaryEl = document.getElementById("summary");
const clearDoneBtn = document.getElementById("clear-done");
const filterBtns = document.querySelectorAll(".filter-btn");

let filter = "all";
let items = loadItems();

addedByInput.value = localStorage.getItem(NAME_KEY) || "";

function loadItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    // Corrupted storage: start fresh rather than crash.
  }
  return [
    { id: makeId(), name: "Rice", qty: 1, category: "Rice & Dry Goods", addedBy: "", done: false },
    { id: makeId(), name: "Eggs", qty: 12, category: "Dairy & Eggs", addedBy: "", done: false },
    { id: makeId(), name: "Cooking oil", qty: 1, category: "Rice & Dry Goods", addedBy: "", done: false },
  ];
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function visibleItems() {
  if (filter === "needed") return items.filter((item) => !item.done);
  if (filter === "done") return items.filter((item) => item.done);
  return items;
}

function render() {
  const needed = items.filter((item) => !item.done).length;
  summaryEl.textContent =
    items.length === 0
      ? "Your list is empty."
      : needed === 0
        ? "Everything is bought. 🎉"
        : `${needed} item${needed === 1 ? "" : "s"} still to buy · ${items.length - needed} bought`;

  listEl.innerHTML = "";
  const shown = visibleItems();
  emptyEl.hidden = shown.length > 0;

  const categories = [...new Set(shown.map((item) => item.category))];
  for (const category of categories) {
    const heading = document.createElement("h2");
    heading.className = "category-title";
    heading.textContent = category;
    listEl.appendChild(heading);

    for (const item of shown.filter((i) => i.category === category)) {
      listEl.appendChild(renderItem(item));
    }
  }
}

function renderItem(item) {
  const row = document.createElement("div");
  row.className = "item" + (item.done ? " done" : "");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = item.done;
  checkbox.setAttribute("aria-label", `Mark ${item.name} as bought`);
  checkbox.addEventListener("change", () => {
    item.done = checkbox.checked;
    saveItems();
    render();
  });

  const main = document.createElement("div");
  main.className = "item-main";

  const name = document.createElement("div");
  name.className = "item-name";
  name.textContent = item.name;
  main.appendChild(name);

  if (item.addedBy) {
    const meta = document.createElement("div");
    meta.className = "item-meta";
    meta.textContent = `Added by ${item.addedBy}`;
    main.appendChild(meta);
  }

  const qtyControls = document.createElement("div");
  qtyControls.className = "qty-controls";

  const minus = document.createElement("button");
  minus.type = "button";
  minus.textContent = "−";
  minus.setAttribute("aria-label", `One less ${item.name}`);
  minus.addEventListener("click", () => {
    item.qty = Math.max(1, item.qty - 1);
    saveItems();
    render();
  });

  const qtyValue = document.createElement("span");
  qtyValue.className = "qty-value";
  qtyValue.textContent = item.qty;

  const plus = document.createElement("button");
  plus.type = "button";
  plus.textContent = "+";
  plus.setAttribute("aria-label", `One more ${item.name}`);
  plus.addEventListener("click", () => {
    item.qty += 1;
    saveItems();
    render();
  });

  qtyControls.append(minus, qtyValue, plus);

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "🗑";
  deleteBtn.setAttribute("aria-label", `Delete ${item.name}`);
  deleteBtn.addEventListener("click", () => {
    items = items.filter((i) => i.id !== item.id);
    saveItems();
    render();
  });

  row.append(checkbox, main, qtyControls, deleteBtn);
  return row;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) return;

  const addedBy = addedByInput.value.trim();
  if (addedBy) localStorage.setItem(NAME_KEY, addedBy);

  items.unshift({
    id: makeId(),
    name,
    qty: Math.max(1, parseInt(qtyInput.value, 10) || 1),
    category: categorySelect.value,
    addedBy,
    done: false,
  });

  saveItems();
  render();

  nameInput.value = "";
  qtyInput.value = "1";
  nameInput.focus();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    render();
  });
});

clearDoneBtn.addEventListener("click", () => {
  items = items.filter((item) => !item.done);
  saveItems();
  render();
});

render();
