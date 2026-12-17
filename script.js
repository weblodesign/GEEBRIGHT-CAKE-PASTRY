const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

mainNav.querySelectorAll("a").forEach((item) => {
  item.addEventListener("click", () => {
    mainNav.classList.remove("open");
  });
});

const inquiryForm = document.getElementById("inquiryForm");
const inquiryFeedback = document.getElementById("inquiryFeedback");

inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  inquiryFeedback.textContent =
    "Preview submitted — in a live build, this inquiry can be routed directly to email or order notes.";
  inquiryForm.reset();
});