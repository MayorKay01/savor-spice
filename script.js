// ===================================
// SAVOR & SPICE - WEBSITE INTERACTIONS
// ===================================

// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation",
  );
});

// Close navigation when a link is clicked

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// 2. MENU CATEGORY FILTERS

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active state from all buttons
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    // Activate selected button
    button.classList.add("active");

    const selectedCategory = button.dataset.filter;

    // Filter menu items
    menuCards.forEach((card) => {
      const cardCategory = card.dataset.category;

      if (selectedCategory === "all" || selectedCategory === cardCategory) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// 4. FOOTER YEAR

const copyright = document.querySelector(".copyright");

if (copyright) {
  copyright.textContent = `© ${new Date().getFullYear()} Savor & Spice. Portfolio demonstration.`;
}

// 5. REVEAL SECTIONS ON SCROLL

const revealElements = document.querySelectorAll(
  ".about-content, .about-image, .section-heading, .menu-card, .gallery-grid img, .contact-content",
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}
