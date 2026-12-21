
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

  // Smooth Accordion Logic
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-question");
    const answerDiv = item.querySelector(".faq-answer");

    questionBtn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      // Close all other open accordion items
      faqItems.forEach((otherItem) => {
        otherItem.classList.remove("open");
        otherItem.querySelector(".faq-answer").style.maxHeight = null;
      });

      // Toggle clicked item smoothly
      if (!isOpen) {
        item.classList.add("open");
        answerDiv.style.maxHeight = answerDiv.scrollHeight + "px";
      }
    });
  });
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

  // Smooth Accordion Logic
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-question");
    const answerDiv = item.querySelector(".faq-answer");

    questionBtn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      // Close all other open accordion items
      faqItems.forEach((otherItem) => {
        otherItem.classList.remove("open");
        otherItem.querySelector(".faq-answer").style.maxHeight = null;
      });

      // Toggle clicked item smoothly
      if (!isOpen) {
        item.classList.add("open");
        answerDiv.style.maxHeight = answerDiv.scrollHeight + "px";
      }
    });
  });
});