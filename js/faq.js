// ===== FAQ Search Filter =====
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector(".faq-search input");
  const allDetails = document.querySelectorAll("details");

  function highlight(text, keyword) {
    const regex = new RegExp(`(${keyword})`, "gi");
    return text.replace(regex, `<mark>$1</mark>`);
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const keyword = searchInput.value.toLowerCase();

      allDetails.forEach(details => {
        const summary = details.querySelector("summary");
        const content = details.innerText.toLowerCase();

        if (content.includes(keyword)) {
          details.style.display = "block";
          summary.innerHTML = summary.textContent;

          if (keyword.trim() !== "") {
            summary.innerHTML = highlight(summary.textContent, keyword);
          }
        } else {
          details.style.display = "none";
        }
      });
    });
  }

  // ===== Cart Count =====
  function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  }

  function updateCartCount() {
    const cartLink = document.getElementById("cart-link");
    if (cartLink) {
      cartLink.textContent = `Cart (${getCart().length})`;
    }
  }

  updateCartCount();
});
