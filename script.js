const TAX_RATE = 0.08;

const cart = new Map();
const menuGrid = document.querySelector("#menuGrid");
const cartList = document.querySelector("#cartList");
const subtotalEl = document.querySelector("#subtotal");
const taxEl = document.querySelector("#tax");
const totalEl = document.querySelector("#total");
const checkoutBtn = document.querySelector("#checkoutBtn");
const checkoutMessage = document.querySelector("#checkoutMessage");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("[data-nav]");
const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

const formatCurrency = (value) => `$${value.toFixed(2)}`;

const updateTotals = () => {
  let subtotal = 0;
  cart.forEach((item) => {
    subtotal += item.price * item.qty;
  });

  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  subtotalEl.textContent = formatCurrency(subtotal);
  taxEl.textContent = formatCurrency(tax);
  totalEl.textContent = formatCurrency(total);
};

const renderCart = () => {
  cartList.innerHTML = "";

  if (cart.size === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "muted";
    emptyMessage.textContent = "Your cart is empty. Add something tasty.";
    cartList.appendChild(emptyMessage);
    updateTotals();
    return;
  }

  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.dataset.id = item.id;

    const info = document.createElement("div");
    const title = document.createElement("h4");
    const price = document.createElement("p");
    title.textContent = item.name;
    price.textContent = `${formatCurrency(item.price)} each`;
    info.appendChild(title);
    info.appendChild(price);

    const qty = document.createElement("span");
    qty.textContent = `x${item.qty}`;

    const actions = document.createElement("div");
    actions.className = "cart-actions";

    const minus = document.createElement("button");
    minus.className = "qty";
    minus.type = "button";
    minus.textContent = "-";
    minus.setAttribute("aria-label", `Reduce ${item.name}`);

    const plus = document.createElement("button");
    plus.className = "qty";
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", `Increase ${item.name}`);

    actions.appendChild(minus);
    actions.appendChild(plus);

    row.appendChild(info);
    row.appendChild(qty);
    row.appendChild(actions);

    cartList.appendChild(row);
  });

  updateTotals();
};

const addItem = (item) => {
  const existing = cart.get(item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.set(item.id, { ...item, qty: 1 });
  }
  renderCart();
};

const adjustItem = (id, delta) => {
  const item = cart.get(id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart.delete(id);
  }
  renderCart();
};

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-to-cart");
  if (!button) return;

  const itemEl = button.closest(".menu-item");
  const item = {
    id: itemEl.dataset.id,
    name: itemEl.dataset.name,
    price: Number(itemEl.dataset.price),
  };

  addItem(item);
  checkoutMessage.textContent = "";
});

cartList.addEventListener("click", (event) => {
  const row = event.target.closest(".cart-item");
  if (!row) return;

  const id = row.dataset.id;

  if (event.target.textContent === "+") {
    adjustItem(id, 1);
  }

  if (event.target.textContent === "-") {
    adjustItem(id, -1);
  }
});

checkoutBtn.addEventListener("click", () => {
  if (cart.size === 0) {
    checkoutMessage.textContent = "Add at least one item before checkout.";
    return;
  }

  checkoutMessage.textContent = "Order confirmed! Tracking link sent.";
  cart.clear();
  renderCart();
});

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "Thanks! We'll reply within 24 hours.";
  contactForm.reset();
});

renderCart();
