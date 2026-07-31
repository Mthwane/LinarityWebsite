/* ==========================================================================
   FATHOM — api-config.js
   ---------------------------------------------------------------------
   THIS FILE IS THE PLUG-IN POINT FOR YOUR ASP.NET API.
   Everything visual works standalone right now using the mock data
   below, so the template renders correctly with zero backend.

   To connect it to your real API:
     1. Set API_BASE_URL to your ASP.NET Web API root.
     2. Point each endpoint constant at your actual controller route.
     3. Inside each function, replace the `MOCK` branch with the
        `fetch(...)` call that's already sketched out beneath it.
   No other file needs to change — index.html and main.js both call
   through window.FathomAPI, never fetch() directly.
   ========================================================================== */

const API_BASE_URL = "https://localhost:5001/api"; // <-- point at your ASP.NET API

const ENDPOINTS = {
  services: `${API_BASE_URL}/services`,
  portfolio: `${API_BASE_URL}/portfolio`,
  testimonials: `${API_BASE_URL}/testimonials`,
  contact: `${API_BASE_URL}/contact`, // expects POST { name, email, company, budget, message }
};

// Toggle this to false once your ASP.NET endpoints above are live.
const USE_MOCK_DATA = true;

/* -------------------------------------------------------------------- */
/* Contact form submission                                              */
/* -------------------------------------------------------------------- */
async function submitContactForm(payload) {
  if (USE_MOCK_DATA) {
    // Simulated latency + success response so the form feels real
    // while there's no backend yet.
    await wait(700);
    console.log("[FathomAPI mock] contact form payload:", payload);
    return { success: true };
  }

  // -- Real ASP.NET integration -----------------------------------
  // Field names in the <form> (index.html) are: name, email, company,
  // budget, message — matching a typical ContactRequest model:
  //
  //   public class ContactRequest {
  //     public string Name { get; set; }
  //     public string Email { get; set; }
  //     public string Company { get; set; }
  //     public string Budget { get; set; }
  //     public string Message { get; set; }
  //   }
  //
  const response = await fetch(ENDPOINTS.contact, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorBody = await safeJson(response);
    return { success: false, message: errorBody?.message || "Request failed." };
  }

  return { success: true, data: await safeJson(response) };
}

/* -------------------------------------------------------------------- */
/* Services list (used to populate the "What we do" section)            */
/* -------------------------------------------------------------------- */
async function getServices() {
  if (USE_MOCK_DATA) return MOCK_SERVICES;

  const response = await fetch(ENDPOINTS.services);
  if (!response.ok) throw new Error("Failed to load services");
  return response.json();
}

/* -------------------------------------------------------------------- */
/* Portfolio / work items                                               */
/* -------------------------------------------------------------------- */
async function getPortfolio() {
  if (USE_MOCK_DATA) return MOCK_PORTFOLIO;

  const response = await fetch(ENDPOINTS.portfolio);
  if (!response.ok) throw new Error("Failed to load portfolio");
  return response.json();

  // Expected shape per item, used by the card renderer if you choose
  // to render this client-side instead of server-rendering the grid:
  //   { id, title, category, imageUrl, projectUrl }
}

/* -------------------------------------------------------------------- */
/* Helpers + mock data                                                  */
/* -------------------------------------------------------------------- */
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function safeJson(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

const MOCK_SERVICES = [
  { index: "01", title: "Brand & Identity", description: "Naming, logo systems, and visual language." },
  { index: "02", title: "Web Design", description: "Interfaces built around how people actually behave." },
  { index: "03", title: "Web Development", description: "Fast, maintainable builds on modern frameworks." },
  { index: "04", title: "Digital Strategy", description: "Positioning, content, and growth planning." },
];

const MOCK_PORTFOLIO = [
  { id: 1, title: "Northline Freight", category: "Web Platform" },
  { id: 2, title: "Arden & Co.", category: "Brand + Site" },
  { id: 3, title: "Coalhouse Studio", category: "E-commerce" },
  { id: 4, title: "Verge Robotics", category: "Product Site" },
  { id: 5, title: "Milo Financial", category: "SaaS Dashboard" },
  { id: 6, title: "Perch", category: "Mobile + Web" },
];

// Expose a single namespaced object — this is what the rest of the
// template talks to, so swapping mock -> real API never touches
// index.html or main.js.
window.FathomAPI = {
  submitContactForm,
  getServices,
  getPortfolio,
};
