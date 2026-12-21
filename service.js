
// ============================================
// LAGOON MOTORS — SERVICE PAGE JAVASCRIPT
// ============================================

document.addEventListener("DOMContentLoaded", () => {

  // 1. HAMBURGER MENU
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");

      hamburger.classList.toggle("active", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 2. AUTOMATIC FOOTER YEAR
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 3. MINIMUM APPOINTMENT DATE
  const dateInput = document.getElementById("date");

  function getLocalDate() {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    return new Date(now.getTime() - offset * 60000)
      .toISOString()
      .split("T")[0];
  }

  if (dateInput) {
    dateInput.min = getLocalDate();
  }

  // 4. SERVICE SELECTION BUTTONS
  const serviceSelect = document.getElementById("serviceType");
  const serviceButtons = document.querySelectorAll(".service-select-btn");

  serviceButtons.forEach(button => {
    button.addEventListener("click", () => {
      if (serviceSelect) {
        serviceSelect.value = button.dataset.service;

        document.getElementById("booking").scrollIntoView({
          behavior: "smooth"
        });

        serviceSelect.focus();
      }
    });
  });

  // 5. FORM VALIDATION AND LOCAL CONFIRMATION
  const form = document.getElementById("service-form");
  const status = document.getElementById("service-status");

  if (form && status) {
    form.addEventListener("submit", event => {
      event.preventDefault();

      status.className = "service-status";
      status.textContent = "";

      if (!form.reportValidity()) {
        return;
      }

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const vehicle = document.getElementById("vehicle").value.trim();
      const service = serviceSelect.value;
      const preferredDate = dateInput.value;

      if (!fullName || !email || !vehicle || !service || !preferredDate) {
        status.textContent = "Please complete all required fields.";
        status.classList.add("error");
        return;
      }

      if (preferredDate < getLocalDate()) {
        status.textContent = "Please select today or a future appointment date.";
        status.classList.add("error");
        return;
      }

      // This is a local demonstration only.
      // Connect a backend or form service to actually send requests.
      status.textContent =
        `Thank you, ${fullName}. Your ${service} request for ${vehicle} ` +
        `has been prepared for ${preferredDate}. This is a local confirmation only; ` +
        `your request has not been sent to Lagoon Motors.`;

      status.classList.add("success");

      form.reset();

      if (dateInput) {
        dateInput.min = getLocalDate();
      }
    });
  }

  // 6. SCROLL REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(
    ".service-intro-content, .service-intro-image, " +
    ".service-section-heading, .service-card, .process-item, " +
    ".booking-info, .service-form-box, .service-cta .container"
  );

  revealElements.forEach(element => {
    element.classList.add("service-reveal");
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, observerInstance) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observerInstance.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

});
