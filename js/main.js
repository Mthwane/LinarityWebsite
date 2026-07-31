/* ==========================================================================
   FATHOM — main.js
   Pure UI behaviour: nav, scroll reveal, smooth interactions.
   No API calls live here — see js/api-config.js for backend wiring.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initHeaderShrink();
  initScrollReveal();
  initYear();
  initContactForm();
});

/* -------------------------------------------------------------------- */
/* Mobile nav toggle                                                    */
/* -------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("mobile-nav");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* -------------------------------------------------------------------- */
/* Header: subtle background/shadow shift after scrolling past hero     */
/* -------------------------------------------------------------------- */
function initHeaderShrink() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add("shadow-lg", "shadow-black/20");
    } else {
      header.classList.remove("shadow-lg", "shadow-black/20");
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* -------------------------------------------------------------------- */
/* Scroll reveal — fades/lifts elements with class="reveal" into view   */
/* -------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* -------------------------------------------------------------------- */
/* Footer year                                                          */
/* -------------------------------------------------------------------- */
function initYear() {
  const el = document.getElementById("current-year");
  if (el) el.textContent = new Date().getFullYear();
}

/* -------------------------------------------------------------------- */
/* Contact form — visual submit state only.                             */
/* Actual POST happens in js/api-config.js -> submitContactForm()       */
/* -------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("form-status");
  const submitBtn = document.getElementById("form-submit");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    submitBtn.disabled = true;
    const originalLabel = submitBtn.textContent;
    submitBtn.textContent = "Sending…";
    setStatus("", "");

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      // submitContactForm() is defined in js/api-config.js.
      // It currently resolves with a mock success so the template
      // works standalone before the ASP.NET endpoint exists.
      const result = await window.FathomAPI.submitContactForm(payload);

      if (result && result.success) {
        form.reset();
        setStatus("Thanks — we'll be in touch within one business day.", "success");
      } else {
        setStatus(
          (result && result.message) || "Something went wrong. Please try again.",
          "error"
        );
      }
    } catch (err) {
      console.error(err);
      setStatus("Something went wrong. Please try again.", "error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });

  function setStatus(message, type) {
    if (!status) return;
    status.textContent = message;
    status.classList.remove("is-visible", "text-mint", "text-red-400");
    if (!message) return;
    status.classList.add("is-visible", type === "error" ? "text-red-400" : "text-mint");
  }
}
