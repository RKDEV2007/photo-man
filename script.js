
const burger = document.getElementById("burger");
const navMenu = document.getElementById("navMenu");
const bookingForm = document.getElementById("bookingForm");

burger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

const navLinks = document.querySelectorAll(".nav-menu a");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Форма пока декоративная. Позже можно подключить Formspree, Telegram Bot или EmailJS.");
});
