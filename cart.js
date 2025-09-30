function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  document.querySelectorAll("#cart-count").forEach(el => {
    el.textContent = cart.reduce((a, b) => a + b.qty, 0);
  });
}

function renderCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const tbody = document.querySelector("#cart-table-body");
  if (!tbody) return;
  tbody.innerHTML = "";

  let itemsTotal = 0;
  cart.forEach((item, i) => {
    const subtotal = item.price * item.qty;
    itemsTotal += subtotal;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><img src="${item.image}" style="width:50px;height:50px;object-fit:cover;border-radius:6px;"/> ${item.title}</td>
      <td>₹${item.price}</td>
      <td><input type="number" min="1" value="${item.qty}" data-index="${i}" class="qty-input"/></td>
      <td>₹${subtotal}</td>
      <td><button class="remove-btn" data-index="${i}">Remove</button></td>
    `;
    tbody.appendChild(tr);
  });

  const shipping = cart.length > 0 ? 49 : 0;
  document.querySelector("#items-total").textContent = "₹" + itemsTotal;
  document.querySelector("#shipping").textContent = "₹" + shipping;
  document.querySelector("#grand-total").textContent = "₹" + (itemsTotal + shipping);

  // update events
  document.querySelectorAll(".qty-input").forEach(input => {
    input.addEventListener("change", e => {
      const idx = e.target.dataset.index;
      cart[idx].qty = parseInt(e.target.value) || 1;
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
      updateCartCount();
    });
  });
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const idx = e.target.dataset.index;
      cart.splice(idx, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
      updateCartCount();
    });
  });

  const clearBtn = document.querySelector("#clear-cart");
  if (clearBtn) {
    clearBtn.onclick = () => {
      localStorage.removeItem("cart");
      renderCart();
      updateCartCount();
    };
  }
}

function loadSummary() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = 0;
  cart.forEach(item => total += item.price * item.qty);
  const shipping = cart.length > 0 ? 49 : 0;
  document.querySelector("#order-total").textContent = "₹" + (total + shipping);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  updateCartCount();
});
