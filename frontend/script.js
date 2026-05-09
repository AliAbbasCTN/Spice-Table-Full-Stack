const apiURL = "http://localhost:5000/api/menu";
const menuContainer = document.getElementById("menu-container");
const cartCount = document.getElementById("cart-count");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();

// Fetch menu items
fetch(apiURL)
  .then(res => res.json())
  .then(data => {
    menuContainer.innerHTML = data.map(item => `
      <div class="menu-item">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <p class="price">$${item.price.toFixed(2)}</p>
        <button class="add-btn" onclick="addToCart('${item._id}', '${item.name}', ${item.price})">Add to Cart</button>
      </div>
    `).join("");
  })
  .catch(err => {
    console.error(err);
    menuContainer.innerHTML = "<p>⚠️ Failed to load menu items.</p>";
  });

// Add to Cart function
function addToCart(id, name, price) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Update cart icon count
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = count;
}

