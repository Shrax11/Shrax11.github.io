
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

  // Service Booking Form Submission
  const serviceForm = document.getElementById("service-form");
  const statusMsg = document.getElementById("service-status");

  if (serviceForm && statusMsg) {
    serviceForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fullName").value;
      const vehicle = document.getElementById("vehicle").value;
      const date = document.getElementById("date").value;

      statusMsg.textContent = `Appointment confirmed for ${name} (${vehicle}) on ${date}.`;
      statusMsg.style.display = "block";
      serviceForm.reset();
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

  // Service Booking Form Submission
  const serviceForm = document.getElementById("service-form");
  const statusMsg = document.getElementById("service-status");

  if (serviceForm && statusMsg) {
    serviceForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fullName").value;
      const vehicle = document.getElementById("vehicle").value;
      const date = document.getElementById("date").value;

      statusMsg.textContent = `Appointment confirmed for ${name} (${vehicle}) on ${date}.`;
      statusMsg.style.display = "block";
      serviceForm.reset();
    });
  }
});
>>>>>>> f04695a69f6cc788655b6429aff0cc18a996d5eb
