// ===== Highlight active nav link =====
document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll("header nav a");
  const currentPage = window.location.pathname.split("/").pop();

  navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
});

// ===== Cart count =====
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function updateCartCount() {
  const cartLink = document.getElementById("cart-link");
  if (cartLink) {
    cartLink.textContent = `Cart (${getCart().length})`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
});
