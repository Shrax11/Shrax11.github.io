
// =====================================================
// LAGOON MOTORS — TERMS PAGE JAVASCRIPT
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const year = document.getElementById("year");

  // AUTOMATIC FOOTER YEAR
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // HAMBURGER MENU
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");

      hamburger.classList.toggle("active", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    // CLOSE MENU AFTER CLICKING A LINK
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });

    // CLOSE MENU WITH ESCAPE
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
      }
    });

    // CLOSE MENU WHEN CLICKING OUTSIDE
    document.addEventListener("click", event => {
      const clickedInsideMenu =
        navLinks.contains(event.target) ||
        hamburger.contains(event.target);

      if (!clickedInsideMenu) {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // SIDEBAR ACTIVE SECTION
  const sections = document.querySelectorAll(".terms-block, .terms-notice");
  const sidebarLinks = document.querySelectorAll(".terms-sidebar-card a");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const activeId = entry.target.id;

        sidebarLinks.forEach(link => {
          const isActive = link.getAttribute("href") === `#${activeId}`;

          link.classList.toggle("active", isActive);
        });
      });
    }, {
      rootMargin: "-20% 0px -65% 0px",
      threshold: 0
    });

    sections.forEach(section => observer.observe(section));
  }

  // SMOOTH SIDEBAR NAVIGATION
  sidebarLinks.forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
          block: "start"
        });

        history.replaceState(null, "", link.getAttribute("href"));
      }
    });
  });
});
