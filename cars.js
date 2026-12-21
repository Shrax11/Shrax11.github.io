
document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // 1. HAMBURGER MENU
  // ==========================================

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


  // ==========================================
  // 2. AUTOMATIC FOOTER YEAR
  // ==========================================

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // ==========================================
  // 3. VEHICLE SEARCH AND FILTER
  // ==========================================

  const grid = document.getElementById("cars-grid");
  const searchInput = document.getElementById("car-search");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const sortSelect = document.getElementById("sort-cars");
  const carCount = document.getElementById("car-count");
  const noResults = document.getElementById("no-results");

  let currentFilter = "all";

  if (grid) {

    const allCars = Array.from(
      grid.querySelectorAll(".car-card")
    );

    function updateCars() {

      const searchTerm = searchInput.value
        .trim()
        .toLowerCase();

      const sortValue = sortSelect.value;

      let visibleCars = allCars.filter(car => {

        const category = car.dataset.category;
        const name = car.dataset.name.toLowerCase();

        const matchesCategory =
          currentFilter === "all" ||
          category === currentFilter;

        const matchesSearch =
          name.includes(searchTerm);

        return matchesCategory && matchesSearch;

      });


      // SORTING

      if (sortValue === "low") {

        visibleCars.sort((a, b) =>
          Number(a.dataset.price) - Number(b.dataset.price)
        );

      }

      else if (sortValue === "high") {

        visibleCars.sort((a, b) =>
          Number(b.dataset.price) - Number(a.dataset.price)
        );

      }

      else if (sortValue === "name") {

        visibleCars.sort((a, b) =>
          a.dataset.name.localeCompare(b.dataset.name)
        );

      }

      else {

        visibleCars.sort((a, b) =>
          allCars.indexOf(a) - allCars.indexOf(b)
        );

      }


      // UPDATE GRID

      allCars.forEach(car => {
        car.hidden = true;
      });

      visibleCars.forEach((car, index) => {

        car.hidden = false;

        car.style.animation = "none";

        void car.offsetWidth;

        car.style.animation =
          `cardReveal .6s ease ${index * 0.07}s both`;

        grid.appendChild(car);

      });


      // UPDATE COUNT

      if (carCount) {
        carCount.textContent =
          String(visibleCars.length).padStart(2, "0");
      }

      if (noResults) {
        noResults.hidden = visibleCars.length !== 0;
      }

    }


    // SEARCH

    if (searchInput) {
      searchInput.addEventListener("input", updateCars);
    }


    // CATEGORY FILTERS

    filterButtons.forEach(button => {

      button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
          btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        updateCars();

      });

    });


    // SORTING

    if (sortSelect) {
      sortSelect.addEventListener("change", updateCars);
    }


    updateCars();

  }


  // ==========================================
  // 4. VEHICLE INQUIRY BUTTONS
  // ==========================================

  const carSelect = document.getElementById("serviceType");
  const inquiryButtons = document.querySelectorAll(".inquire-btn");

  inquiryButtons.forEach(button => {

    button.addEventListener("click", () => {

      const selectedCar = button.dataset.car;

      if (carSelect) {
        carSelect.value = selectedCar;
      }

      const formSection = document.getElementById("service-form");

      if (formSection) {
        formSection.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

    });

  });


  // ==========================================
  // 5. PREVENT PAST APPOINTMENT DATES
  // ==========================================

  const dateInput = document.getElementById("date");

  if (dateInput) {

    const today = new Date();

    const localDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localDate;

  }


  // ==========================================
  // 6. VEHICLE BOOKING FORM
  // ==========================================

  const bookingForm = document.getElementById(
    "service-form-element"
  );

  const statusMessage = document.getElementById(
    "service-status"
  );

  if (bookingForm) {

    bookingForm.addEventListener("submit", event => {

      event.preventDefault();

      if (!bookingForm.reportValidity()) {
        return;
      }

      const fullName = document.getElementById(
        "fullName"
      ).value.trim();

      const email = document.getElementById(
        "email"
      ).value.trim();

      const selectedCar = carSelect.value;

      const appointmentDate = dateInput.value;

      if (!fullName || !email || !selectedCar || !appointmentDate) {
        return;
      }

      if (appointmentDate < dateInput.min) {

        statusMessage.textContent =
          "Please select a valid appointment date.";

        return;

      }

      statusMessage.textContent =
        `Thank you, ${fullName}! Your inquiry for ${selectedCar} has been prepared. Connect a booking service to send it to Lagoon Motors.`;

      statusMessage.style.color = "#d4af37";

      bookingForm.reset();

      dateInput.min = new Date(
        Date.now() - new Date().getTimezoneOffset() * 60000
      ).toISOString().split("T")[0];

    });

  }

});
