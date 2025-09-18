// Navbar background change on scroll
window.addEventListener("scroll", function () {
  let navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector("nav ul");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("showing");
});

// Popup order form
const orderBtn = document.getElementById("orderBtn");
const popupForm = document.getElementById("popupForm");
const closeBtn = document.getElementById("closeBtn");

orderBtn.addEventListener("click", () => {
  popupForm.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  popupForm.style.display = "none";
});

// Close popup if clicked outside form
window.addEventListener("click", (e) => {
  if (e.target === popupForm) {
    popupForm.style.display = "none";
  }
});