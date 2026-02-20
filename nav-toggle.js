document.addEventListener("DOMContentLoaded", () => {
  const mobileQuery = window.matchMedia("(max-width: 760px)");
  const headers = document.querySelectorAll(".app-header");

  headers.forEach((header) => {
    const toggle = header.querySelector(".nav-toggle");
    const nav = header.querySelector(".navbar");

    if (!toggle || !nav) {
      return;
    }

    const closeMenu = () => {
      header.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (mobileQuery.matches) {
          closeMenu();
        }
      });
    });

    window.addEventListener("resize", () => {
      if (!mobileQuery.matches) {
        closeMenu();
      }
    });
  });
});
