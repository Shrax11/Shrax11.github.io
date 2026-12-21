
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const inquireButtons = document.querySelectorAll(".view-btn");
  const totalBackround = document.querySelector("html");

  // Toggle mobile hamburger menu
  hamburger.addEventListener("click", () => {
    const isExpanded = hamburger.getAttribute("aria-expanded") === "true";
    hamburger.setAttribute("aria-expanded", !isExpanded);
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  if (totalBackround) {
    totalBackround.addEventListener("click", () => {
      totalBackround.classList.toggle("active");
    });
  }

  // Close mobile menu when a navigation link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  // Simple feedback when clicking "Inquire" on a car card
  inquireButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const carName = button.getAttribute("data-car");
      alert(`Thank you for your interest in the ${carName}! Our Lagoon Motors sales team will reach out shortly.`);
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const inquireButtons = document.querySelectorAll(".view-btn");
  const totalBackround = document.querySelector("html");

  // Toggle mobile hamburger menu
  hamburger.addEventListener("click", () => {
    const isExpanded = hamburger.getAttribute("aria-expanded") === "true";
    hamburger.setAttribute("aria-expanded", !isExpanded);
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  if (totalBackround) {
    totalBackround.addEventListener("click", () => {
      totalBackround.classList.toggle("active");
    });
  }

  // Close mobile menu when a navigation link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  // Simple feedback when clicking "Inquire" on a car card
  inquireButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const carName = button.getAttribute("data-car");
      alert(`Thank you for your interest in the ${carName}! Our Lagoon Motors sales team will reach out shortly.`);
    });
  });
});