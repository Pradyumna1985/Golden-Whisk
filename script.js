document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const revealSelector = [
    ".hero > div",
    ".menu-card",
    ".about > *",
    ".visit > *",
    ".menu-hero > *",
    ".category-heading",
    ".treat-card",
    ".details-grid > *",
    ".reviews-heading",
    ".review-card",
    ".menu-cta > *"
  ].join(",");

  const revealElements = document.querySelectorAll(revealSelector);

  if (!reduceMotion && "IntersectionObserver" in window) {
    const groupCounts = new Map();

    const observer = new IntersectionObserver(
      (entries, activeObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            activeObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach((element) => {
      const parent = element.parentElement;
      const index = groupCounts.get(parent) || 0;

      groupCounts.set(parent, index + 1);
      element.style.setProperty(
        "--reveal-delay",
        `${Math.min(index, 4) * 75}ms`
      );
      element.classList.add("reveal-on-scroll");
      observer.observe(element);
    });
  }

  const headers = document.querySelectorAll(".site-header, .topbar");

  const whatsappButton = document.createElement("a");
  whatsappButton.className = "floating-whatsapp";
  whatsappButton.href =
    "https://wa.me/918336068750?text=" +
    encodeURIComponent(
      "Hello Golden Whisk, I’d like to place an order. Please share the menu and payment details."
    );
  whatsappButton.target = "_blank";
  whatsappButton.rel = "noopener noreferrer";
  whatsappButton.setAttribute(
    "aria-label",
    "Order from Golden Whisk on WhatsApp"
  );
  whatsappButton.innerHTML =
    '<span aria-hidden="true">💬</span><span>Order on WhatsApp</span>';
  document.body.appendChild(whatsappButton);

  const backToTop = document.createElement("button");
  backToTop.className = "back-to-top";
  backToTop.type = "button";
  backToTop.setAttribute("aria-label", "Back to top");
  backToTop.title = "Back to top";
  backToTop.textContent = "↑";
  document.body.appendChild(backToTop);

  function updateScrollControls() {
    const scrollPosition = window.scrollY;

    headers.forEach((header) => {
      header.classList.toggle("is-scrolled", scrollPosition > 12);
    });

    whatsappButton.classList.toggle("is-visible", scrollPosition > 160);
    backToTop.classList.toggle("is-visible", scrollPosition > 450);
  }

  window.addEventListener("scroll", updateScrollControls, { passive: true });
  updateScrollControls();

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth"
    });
  });
});