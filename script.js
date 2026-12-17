const burgerBtn = document.getElementById("burgerBtn");
const navMenu = document.getElementById("navMenu");

burgerBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

const orderForm = document.getElementById("orderForm");
const statusMsg = document.getElementById("statusMsg");

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  statusMsg.textContent =
    "Preview request noted — in a live build, this form can send inquiries directly to email or booking notes.";
  orderForm.reset();
});