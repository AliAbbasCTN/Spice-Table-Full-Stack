const cartContainer = document.getElementById("cart-container");
const totalEl = document.getElementById("total");
const placeOrderBtn = document.getElementById("place-order");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {
  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty 🛒</p>";
    totalEl.textContent = "";
    placeOrderBtn.style.display = "none";
    return;
  }

  cartContainer.innerHTML = cart.map(item => `
    <div class="menu-item">
      <h3>${item.name}</h3>
      <small>Qty: ${item.qty}</small>
      <p class="price">$${(item.price * item.qty).toFixed(2)}</p>
      <button class="remove-btn" onclick="removeItem('${item.id}')">Remove</button>
    </div>
  `).join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  totalEl.textContent = `Total: $${total.toFixed(2)}`;
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

placeOrderBtn.addEventListener("click", async () => {
  if (cart.length === 0) return alert("Your cart is empty!");

  const orderData = {
    items: cart,
    total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    date: new Date()
  };

  try {
    const res = await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData)
    });

    if (res.ok) {
      alert("🎉 Order placed successfully!");
      localStorage.removeItem("cart");
      window.location.href = "index.html";
    } else {
      alert("❌ Failed to place order. Please try again.");
    }
  } catch (err) {
    console.error(err);
    alert("Server error. Check if backend is running.");
  }
});

displayCart();
