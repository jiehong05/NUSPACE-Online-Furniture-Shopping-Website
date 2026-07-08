document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (event) => {
    event.preventDefault(); 

    //get users input
    const firstName = form.querySelector("#firstName").value.trim();
    const lastName = form.querySelector("#lastName").value.trim();
    const phone = form.querySelector("#phone").value.trim();
    const email = form.querySelector("#email").value.trim();
    const subject = form.querySelector("#subject").value.trim();
    const message = form.querySelector("#message").value.trim();

    const phonePattern = /^\d{3}-\d{3}\s\d{4}$/;

    //verification the user's input
    if (!firstName || !lastName || !phone || !email || !subject || !message) {
      alert("⚠️ Please fill in all fields.");
      return;
    }
    
    if (!phonePattern.test(phone)) {
      alert("⚠️ Phone number format must be: 012-345 6789");
      return;
    }

    if (!email.includes("@")) {
      alert("⚠️ Please enter a valid email address.");
      return;
    }

    alert(`✅ Thank you, ${firstName}! Your message has been submitted.`);

    form.reset();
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

