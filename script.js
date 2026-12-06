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
    const parentIndexes = new Map();

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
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
      const index = parentIndexes.get(parent) || 0;

      parentIndexes.set(parent, index + 1);
      element.style.setProperty(
        "--reveal-delay",
        `${Math.min(index, 4) * 75}ms`
      );
      element.classList.add("reveal-on-scroll");
      revealObserver.observe(element);
    });
  }

  const headers = document.querySelectorAll(".topbar, .site-header");

  const orderButton = document.createElement("a");
  orderButton.className = "floating-whatsapp";
  orderButton.href =
    "https://wa.me/918336068750?text=" +
    encodeURIComponent(
      "Hello Golden Whisk, I’d like to place an order. Please share the menu and payment details."
    );
  orderButton.target = "_blank";
  orderButton.rel = "noopener noreferrer";
  orderButton.setAttribute("aria-label", "Order from Golden Whisk on WhatsApp");
  orderButton.innerHTML =
    '<span aria-hidden="true">💬</span><span>Order on WhatsApp</span>';
  document.body.appendChild(orderButton);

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

    orderButton.classList.toggle("is-visible", scrollPosition > 160);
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