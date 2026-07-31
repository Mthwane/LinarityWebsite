/* ==========================================================================
   FATHOM — component-loader.js
   Fetches each section from /components and injects it into #app, in order,
   then re-dispatches DOMContentLoaded so main.js's init still runs once the
   real markup is in the DOM.
   ========================================================================== */

(function () {
  const COMPONENTS = [
    "components/header.html",
    "components/hero.html",
    "components/clients.html",
    "components/services.html",
    "components/work.html",
    "components/about.html",
    "components/cta.html",
    "components/contact.html",
    "components/footer.html",
  ];

  async function loadComponents() {
    const app = document.getElementById("app");
    if (!app) return;

    try {
      const htmlParts = await Promise.all(
        COMPONENTS.map((path) => fetch(path).then((res) => res.text()))
      );
      app.innerHTML = htmlParts.join("\n");
    } catch (err) {
      console.error("Component load failed:", err);
    }

    document.dispatchEvent(new Event("DOMContentLoaded"));
  }

  loadComponents();
})();
