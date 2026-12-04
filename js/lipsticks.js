// Lipsticks page: lists lips products with filters, shade swatches and images.

(function () {
  const grid = document.getElementById("lipGrid");
  const finishFilter = document.getElementById("finishFilter");
  const sortSelect = document.getElementById("sortSelect");
  const countLabel = document.getElementById("resultCount");

  const lipProducts = PRODUCTS.filter((p) => p.category === "lips");

  // Populate finish filter options from the data.
  const finishes = [...new Set(lipProducts.map((p) => p.finish))];
  finishes.forEach((f) => {
    const opt = document.createElement("option");
    opt.value = f;
    opt.textContent = f;
    finishFilter.appendChild(opt);
  });

  function formatPrice(n) {
    return "PKR " + n.toLocaleString("en-PK");
  }

  // Build one card: image (with gradient fallback), shade swatches, price and add-to-cart.
  function cardHTML(product) {
    const outOfStock = product.stock <= 0;
    const swatches = product.shades
      .map(
        (s, i) =>
          `<button class="swatch ${i === 0 ? "active" : ""}" style="background:${s.color}"
            title="${s.name}" data-index="${i}" aria-label="${s.name}"></button>`
      )
      .join("");

    return `
      <article class="lip-card" data-id="${product.id}">
        <div class="lip-img">
          <img src="${product.shades[0].image || product.image}" alt="${product.name}"
               onerror="this.style.display='none'">
          ${outOfStock ? '<span class="badge out">Out of stock</span>' : ""}
        </div>
        <div class="lip-body">
          <p class="brand">${product.brand} · ${product.finish}</p>
          <h3>${product.name}</h3>
          <div class="swatches">${swatches}</div>
          <p class="price">
            <strong>${formatPrice(product.price)}</strong>
            <s>${formatPrice(product.oldPrice)}</s>
          </p>
          <button class="btn-add" ${outOfStock ? "disabled" : ""} data-id="${product.id}">
            ${outOfStock ? "Notify me" : "Add to cart"}
          </button>
        </div>
      </article>`;
  }

  function render() {
    const finish = finishFilter.value;
    let list = lipProducts.filter((p) => finish === "all" || p.finish === finish);

    const sort = sortSelect.value;
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);

    countLabel.textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
    grid.innerHTML = list.length
      ? list.map(cardHTML).join("")
      : '<p class="empty">No lipsticks match this filter.</p>';
  }

  // Swatch click swaps the image to that shade.
  grid.addEventListener("click", (e) => {
    const swatch = e.target.closest(".swatch");
    if (swatch) {
      const card = swatch.closest(".lip-card");
      const product = PRODUCTS.find((p) => p.id === card.dataset.id);
      const shade = product.shades[Number(swatch.dataset.index)];
      card.querySelector(".lip-img img").src = shade.image || product.image;
      card.querySelectorAll(".swatch").forEach((s) => s.classList.remove("active"));
      swatch.classList.add("active");
      return;
    }

    const addBtn = e.target.closest(".btn-add");
    if (addBtn && !addBtn.disabled && typeof addToCart === "function") {
      addToCart(addBtn.dataset.id);
      addBtn.textContent = "Added ✓";
      setTimeout(() => (addBtn.textContent = "Add to cart"), 1200);
    }
  });

  finishFilter.addEventListener("change", render);
  sortSelect.addEventListener("change", render);

  render();
})();