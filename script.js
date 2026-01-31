/* --- Swipers --- */

var swiper = new Swiper(".mySwiper", {
  initialSlide: 1, // Start from the second slide to show context immediately
  loop: true,
  centeredSlides: true, // Always center the active slide
  slidesPerView: "auto", // Allow CSS to define the width
  spaceBetween: 15, // Gap between slides
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  grabCursor: true,
  pagination: {
    el: ".mySwiper .swiper-pagination",
    clickable: true,
  },
  // We removed the breakpoints that forced slidesPerView: 1
  // Now it will respect the CSS width on all devices.
  breakpoints: {
    768: {
      spaceBetween: 20,
    },
    1024: {
      spaceBetween: 25,
    },
  },
});

new Swiper(".promoSwiper", {
  slidesPerView: 1,
  spaceBetween: 15,
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  pagination: { el: ".promoSwiper .swiper-pagination", clickable: true },
  navigation: { nextEl: "#promo-next", prevEl: "#promo-prev" },
  grabCursor: true,
  breakpoints: {
    768: { slidesPerView: 2, spaceBetween: 20 },
    992: { slidesPerView: 2, spaceBetween: 25 },
  },
});
new Swiper(".dealsSwiper", {
  slidesPerView: 2,
  spaceBetween: 10,
  loop: false,
  navigation: {
    nextEl: ".swiper-button-next-custom",
    prevEl: ".swiper-button-prev-custom",
  },
  breakpoints: {
    576: { slidesPerView: 2, spaceBetween: 15 },
    768: { slidesPerView: 3, spaceBetween: 20 },
    992: { slidesPerView: 4, spaceBetween: 20 },
    1200: { slidesPerView: 5, spaceBetween: 25 },
  },
});
new Swiper(".collectionSwiper", {
  slidesPerView: "auto",
  spaceBetween: 15,
  centeredSlides: true,
  loop: true,
  grabCursor: true,
  pagination: {
    el: ".collectionSwiper .swiper-pagination",
    clickable: true,
  },
  observer: true,
  observeParents: true,
});

/* --- NEW SIDEBAR LOGIC WITH ANIMATION --- */
document.addEventListener("DOMContentLoaded", function () {
  const portal = document.getElementById("flyout-portal");
  const items = document.querySelectorAll(".has-submenu .nav-link");
  const closeBtn = document.getElementById("closeSidebarBtn");

  // Close portal helper
  function closePortal() {
    // 1. Fade out / Slide back
    portal.classList.remove("active-state");

    // 2. Hide display:none after transition finishes
    setTimeout(() => {
      if (!portal.classList.contains("active-state")) {
        portal.classList.remove("visible");
      }
    }, 400); // Matches CSS transition duration

    document
      .querySelectorAll(".nav-item.active-menu")
      .forEach((el) => el.classList.remove("active-menu"));
  }

  // Initialize Mobile Content
  document.querySelectorAll(".has-submenu").forEach((item) => {
    const source = item.querySelector(".source-submenu ul");
    const target = item.querySelector(".mobile-submenu-container");
    if (source && target) {
      target.innerHTML = source.outerHTML;
    }
  });

  // Click Handler for Menu Items
  items.forEach((item) => {
    item.addEventListener("click", function (e) {
      e.preventDefault();
      const parent = this.parentElement;
      const isDesktop = window.innerWidth >= 992;

      if (isDesktop) {
        // --- DESKTOP BEHAVIOR (Portal Flyout) ---

        // If clicking the already active item, close it
        if (parent.classList.contains("active-menu")) {
          closePortal();
          return;
        }

        // Reset others
        document
          .querySelectorAll(".nav-item.active-menu")
          .forEach((el) => el.classList.remove("active-menu"));

        // Set active
        parent.classList.add("active-menu");

        // Get Content
        const sourceContent = parent.querySelector(".source-submenu").innerHTML;
        if (!sourceContent) return;

        // Inject into Portal
        portal.innerHTML = sourceContent;

        // POSITIONING & ANIMATION SETUP
        const rect = parent.getBoundingClientRect();
        const sidebarWidth =
          document.getElementById("categoriesMenu").offsetWidth;

        // Set Initial Position (Start of Slide)
        portal.style.top = rect.top + "px";
        // Start slightly 'inside' or at the edge
        portal.style.left = rect.left + sidebarWidth - 20 + "px";

        // Apply Visible (display: block)
        portal.classList.add("visible");

        // Small delay to allow browser to render display:block before transitioning opacity/transform
        requestAnimationFrame(() => {
          portal.classList.add("active-state");
          // Adjust left to final position if needed, or rely on transform in CSS
          portal.style.left = rect.left + sidebarWidth - 5 + "px";
        });
      } else {
        // --- MOBILE BEHAVIOR (Accordion) ---
        const mobileMenu = parent.querySelector(".mobile-submenu-container");

        // Close others
        document
          .querySelectorAll(".mobile-submenu-container.show")
          .forEach((el) => {
            if (el !== mobileMenu) el.classList.remove("show");
          });
        document.querySelectorAll(".nav-item.active-menu").forEach((el) => {
          if (el !== parent) el.classList.remove("active-menu");
        });

        // Toggle Current
        parent.classList.toggle("active-menu");
        mobileMenu.classList.toggle("show");
      }
    });
  });

  // Close Logic on 'X' Button
  closeBtn.addEventListener("click", function () {
    closePortal();
    document
      .querySelectorAll(".mobile-submenu-container.show")
      .forEach((el) => el.classList.remove("show"));
  });

  // Close Portal if clicking outside
  document.addEventListener("click", function (e) {
    if (
      !e.target.closest(".offcanvas") &&
      !e.target.closest("#flyout-portal") &&
      !e.target.closest(".category-trigger")
    ) {
      closePortal();
    }
  });

  // Close Portal on Scroll
  document
    .querySelector(".offcanvas-body")
    .addEventListener("scroll", function () {
      if (window.innerWidth >= 992) {
        closePortal();
      }
    });
});
