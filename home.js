
document.addEventListener("DOMContentLoaded", () => {

  // FOOTER YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // MOBILE NAVIGATION
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && navLinks) {

    hamburger.addEventListener("click", () => {

      const isOpen = hamburger.classList.toggle("active");

      navLinks.classList.toggle("active", isOpen);

      hamburger.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });

    navLinks.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        hamburger.classList.remove("active");
        navLinks.classList.remove("active");

        hamburger.setAttribute("aria-expanded", "false");

      });

    });

    document.addEventListener("click", event => {

      if (
        !hamburger.contains(event.target) &&
        !navLinks.contains(event.target)
      ) {

        hamburger.classList.remove("active");
        navLinks.classList.remove("active");

        hamburger.setAttribute("aria-expanded", "false");

      }

    });

  }


  // SCROLL REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("revealed");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("revealed");
    });

  }


  // FEATURED VEHICLE IMAGE TILT ON POINTER DEVICES
  const carCards = document.querySelectorAll(".home-car-card");

  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (canHover) {

    carCards.forEach(card => {

      card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        card.style.setProperty("--mouse-x", `${x * 100}%`);
        card.style.setProperty("--mouse-y", `${y * 100}%`);

      });

      card.addEventListener("mouseleave", () => {

        card.style.setProperty("--mouse-x", "50%");
        card.style.setProperty("--mouse-y", "50%");

      });

    });

  }


  // SMOOTH SCROLL FOR INTERNAL LINKS
  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const target = document.querySelector(link.getAttribute("href"));

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });

});
