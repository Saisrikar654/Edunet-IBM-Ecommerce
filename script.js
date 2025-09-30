function renderProducts() {
  const grid = document.querySelector("#product-grid");
  PRODUCTS.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.images[0]}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p class="price">₹${p.price}</p>
      <button onclick="openModal('${p.id}')">View</button>
    `;
    grid.appendChild(card);
  });
}

function openModal(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  document.querySelector("#modal-img").src = product.images[0];
  document.querySelector("#modal-title").textContent = product.title;
  document.querySelector("#modal-desc").textContent = product.desc;
  document.querySelector("#modal-price").textContent = "₹" + product.price;
  document.querySelector("#add-to-cart-btn").onclick = () => addToCart(product.id);
  document.querySelector("#product-modal").classList.remove("hidden");
}

document.querySelector("#modal-close").onclick = () => {
  document.querySelector("#product-modal").classList.add("hidden");
};

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.images[0],
      qty: 1
    });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(product.title + " added to cart!");
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartCount();
});
