
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const yearSpan = document.getElementById("year");
  const totalBackround = document.querySelector("html");

  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
    });
  }

  if (totalBackround) {
    totalBackround.addEventListener("click", () => {
      totalBackround.classList.toggle("active");
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const yearSpan = document.getElementById("year");
  const totalBackround = document.querySelector("html");

  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
    });
  }

  if (totalBackround) {
    totalBackround.addEventListener("click", () => {
      totalBackround.classList.toggle("active");
    });
  }
});
>>>>>>> f04695a69f6cc788655b6429aff0cc18a996d5eb
