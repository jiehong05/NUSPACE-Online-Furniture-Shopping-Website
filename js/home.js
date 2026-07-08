document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".hero-slider img");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");

  let current = 0;
  let timer;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
      dots[i].classList.toggle("active", i === index);
    });
    current = index;
  }

  function nextSlide() {
    let newIndex = (current + 1) % slides.length;
    showSlide(newIndex);
  }

  function prevSlide() {
    let newIndex = (current - 1 + slides.length) % slides.length;
    showSlide(newIndex);
  }

  function startAutoSlide() {
    timer = setInterval(nextSlide, 4000);
  }

  function stopAutoSlide() {
    clearInterval(timer);
  }

  //for button
  nextBtn.addEventListener("click", () => {
    stopAutoSlide();
    nextSlide();
    startAutoSlide();
  });

  prevBtn.addEventListener("click", () => {
    stopAutoSlide();
    prevSlide();
    startAutoSlide();
  });

  //for left, right click button to change
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      stopAutoSlide();
      showSlide(i);
      startAutoSlide();
    });
  });

  startAutoSlide();
});

document.addEventListener("DOMContentLoaded", function () {
  const banner = document.getElementById("cookie-banner");
  const acceptAllBtn = document.getElementById("accept-all");
  const acceptNecessaryBtn = document.getElementById("accept-necessary");
  const readPolicyBtn = document.getElementById("read-policy");

  // Cookie Banner
  if (!localStorage.getItem("cookieConsent")) {
    banner.style.display = "block";
  }

  // Accept All
  acceptAllBtn.addEventListener("click", function () {
    localStorage.setItem("cookieConsent", "all");
    banner.style.display = "none";
  });

  // Only Necessary
  acceptNecessaryBtn.addEventListener("click", function () {
    localStorage.setItem("cookieConsent", "necessary");
    banner.style.display = "none";
  });

  // Read Our Policy
  readPolicyBtn.addEventListener("click", function () {
    window.location.href = "policy.html#cookie-policy";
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
