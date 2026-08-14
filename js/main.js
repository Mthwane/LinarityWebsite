/* ==========================================================================
   LINEARITY — main.js
   ---------------------------------------------------------------------
   PRESENTATIONAL ONLY. No fetch calls, no form submission logic, no
   backend wiring of any kind — that's intentionally left for the
   ASP.NET side. Everything here is UI behaviour: nav, scroll reveal,
   and header state.

   Forms in this template (contact.html) are plain HTML <form> elements
   with method="post" and name attributes that match the model fields
   described in README.md — wire them up in your MVC controller.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initHeaderShrink();
  initScrollReveal();
  initActiveNav();
  initYear();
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
/* Header: subtle shadow after scrolling past the top                   */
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
/* Highlight the nav link matching the current page                     */
/* -------------------------------------------------------------------- */
function initActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === path) {
      link.classList.add("is-active");
    }
  });
}

/* -------------------------------------------------------------------- */
/* Footer year                                                          */
/* -------------------------------------------------------------------- */
function initYear() {
  const el = document.getElementById("current-year");
  if (el) el.textContent = new Date().getFullYear();
}
