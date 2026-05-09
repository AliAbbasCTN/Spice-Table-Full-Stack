async function loadFeatured() {
  try {
    const res = await fetch("http://localhost:5000/api/menu?featured=true");
    const dishes = await res.json();
    const container = document.getElementById("featured-container");

    if (dishes.length === 0) {
      container.innerHTML = "<p>No featured dishes yet.</p>";
      return;
    }

    container.innerHTML = dishes
      .map(
        (dish) => `
      <div class="dish-card">
        <img src="${dish.image_url || 'https://via.placeholder.com/300'}" alt="${dish.name}" />
        <div class="dish-info">
          <h3>${dish.name}</h3>
          <p>${dish.description}</p>
          <strong>$${dish.price.toFixed(2)}</strong>
        </div>
      </div>
    `
      )
      .join("");
  } catch (err) {
    console.error("Error loading featured dishes:", err);
  }
}

document.addEventListener("DOMContentLoaded", loadFeatured);
