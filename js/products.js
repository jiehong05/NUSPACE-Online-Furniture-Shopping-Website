// --- Cart Storage Helpers ---
function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

function setCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  document.getElementById("cart-count").textContent = cart.length;
}

// --- Add to Cart ---
$(document).on("click", ".add-btn", function () {
  const card = $(this).closest(".product-card")[0]; // vanilla node

  const product = {
    id: "prod-" + Date.now(),
    title: card.dataset.title,
    price: parseFloat(card.dataset.price),
    qty: 1,
    image: card.querySelector("img").src,
    category: card.dataset.category
  };

  const cart = getCart();
  cart.push(product);
  setCart(cart); // updates badge
  alert(product.title + " added to cart!");
});

// --- Price Range Filter ---
document.getElementById("price").addEventListener("input", function () {
  document.getElementById("price-value").textContent = "RM 0 — RM " + this.value;
  applyFilters();
});

// --- Search & Category Filter ---
$("#search, #category").on("input change", applyFilters);

// --- Filter Logic ---
function applyFilters() {
  const search = ($("#search").val() || "").toLowerCase();
  const category = $("#category").val();
  const maxPrice = parseInt(document.getElementById("price").value, 10);

  document.querySelectorAll(".product-card").forEach(card => {
    const title = (card.dataset.title || "").toLowerCase();
    const cat = card.dataset.category;
    const price = parseInt(card.dataset.price, 10);

    let match = true;
    if (search && !title.includes(search)) match = false;
    if (category !== "all" && cat !== category) match = false;
    if (price > maxPrice) match = false;

    card.closest(".col-sm-6, .col-lg-4")
      .classList.toggle("d-none", !match);
  });

  // --- Hide sempty section titles ---
  $(".section-title").each(function () {
    const section = $(this).data("section");
    const visible = $(`.product-card[data-category='${section}']`)
      .closest(".col-sm-6, .col-lg-4")
      .not(".d-none");

    $(this).toggleClass("d-none", visible.length === 0);
  });
}

// --- Page Initialization ---
$(function () {
  setCart(getCart());  // update cart badge on load
  applyFilters();      // apply filters on page load
});
