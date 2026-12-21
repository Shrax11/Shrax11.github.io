

document.addEventListener("DOMContentLoaded", () => {

  const faqItems = [...document.querySelectorAll(".faq-item")];
  const searchInput = document.getElementById("faq-search");
  const toggleAll = document.getElementById("faq-toggle-all");
  const noResults = document.getElementById("faq-no-results");

  // Footer year
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // OPEN AND CLOSE FAQ ITEMS
  function setFAQState(item, open) {

    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    item.classList.toggle("active", open);

    button.setAttribute("aria-expanded", String(open));

    answer.hidden = !open;

    if (open) {
      answer.style.maxHeight = answer.scrollHeight + "px";
    } else {
      answer.style.maxHeight = "0px";
    }

  }


  // Individual accordion buttons
  faqItems.forEach(item => {

    const button = item.querySelector(".faq-question");

    button.addEventListener("click", () => {

      const shouldOpen = !item.classList.contains("active");

      // Close other items first
      faqItems.forEach(other => {
        if (other !== item) {
          setFAQState(other, false);
        }
      });

      setFAQState(item, shouldOpen);

    });

  });


  // EXPAND / COLLAPSE ALL
  toggleAll.addEventListener("click", () => {

    const visibleItems = faqItems.filter(
      item => !item.hidden
    );

    const allOpen = visibleItems.every(
      item => item.classList.contains("active")
    );

    visibleItems.forEach(item => {
      setFAQState(item, !allOpen);
    });

    toggleAll.textContent = allOpen
      ? "Expand All +"
      : "Collapse All −";

  });


  // SEARCH QUESTIONS AND ANSWERS
  searchInput.addEventListener("input", () => {

    const searchTerm = searchInput.value
      .trim()
      .toLowerCase();

    let visibleCount = 0;

    faqItems.forEach(item => {

      const content = item.textContent.toLowerCase();

      const matches = content.includes(searchTerm);

      item.hidden = !matches;

      if (matches) {
        visibleCount++;
      } else {
        setFAQState(item, false);
      }

    });

    noResults.hidden = visibleCount !== 0;

    toggleAll.disabled = visibleCount === 0;

    toggleAll.textContent = "Expand All +";

  });


  // Recalculate open answer height if the window changes size
  window.addEventListener("resize", () => {

    faqItems.forEach(item => {

      if (item.classList.contains("active")) {

        const answer = item.querySelector(".faq-answer");

        answer.style.maxHeight =
          answer.scrollHeight + "px";

      }

    });

  });


  // FAQ reveal animations
  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("faq-visible");

          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    document.querySelectorAll(
      ".faq-heading, .faq-tools, .faq-item, .faq-cta-content"
    ).forEach(element => observer.observe(element));

  } else {

    document.querySelectorAll(
      ".faq-heading, .faq-tools, .faq-item, .faq-cta-content"
    ).forEach(element => element.classList.add("faq-visible"));

  }

});

