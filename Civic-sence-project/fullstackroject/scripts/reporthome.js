document.addEventListener("DOMContentLoaded", () => {
  // --- State Management ---
  let adminMap;
  let adminReportsLayer = L.layerGroup();

  // --- UI Update Functions & Page Navigation ---
  function showPage(pageId) {
    if (pageId === "Home") {
      window.location.href = "reporthome.html";
    }
    if (pageId === "MyReports") {
      window.location.href = "my-reports.html";
    }
    if (pageId === "Analytics") {
      window.location.href = "analytics.html";
    }
    if (pageId === "Logout") {
      window.location.href = "home.html";
    }
  }

  function setupHeader() {
    const headerControls = document.getElementById("header-controls");
    headerControls.innerHTML = `
            <button id="all-issues-btn">Home</button>
            <button id="admin-view-btn">My Reports</button>
            <button id="admin-view-btn2">Analytics</button>
            <button id="admin-view-btn3">Logout</button>
            <button id="theme-toggle-btn" title="Toggle Theme">
                <svg id="sun-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>
                <svg id="moon-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25c0 5.385 4.365 9.75 9.75 9.75 2.572 0 4.92-.99 6.752-2.648z" /></svg>
            </button>
        `;
    document
      .getElementById("all-issues-btn")
      .addEventListener("click", () => showPage("Home"));
    document
      .getElementById("admin-view-btn")
      .addEventListener("click", () => showPage("MyReports"));
    document
      .getElementById("admin-view-btn2")
      .addEventListener("click", () => showPage("Analytics"));
    document
      .getElementById("admin-view-btn3")
      .addEventListener("click", () => showPage("Logout"));
    document
      .getElementById("theme-toggle-btn")
      .addEventListener("click", toggleTheme);
  }

  // --- Theme Management ---
  function applyTheme(theme) {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }
  function toggleTheme() {
    const currentTheme = localStorage.getItem("theme") || "light-theme";
    const newTheme =
      currentTheme === "light-theme" ? "dark-theme" : "light-theme";
    applyTheme(newTheme);
  }

  const greenIcon = new L.Icon({
    iconUrl:
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });
  const yellowIcon = new L.Icon({
    iconUrl:
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-yellow.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  // --- Initial Setup ---
  const savedTheme = localStorage.getItem("theme") || "light-theme";
  applyTheme(savedTheme);
  setupHeader();

  document
    .querySelectorAll(".back-btn")
    .forEach((btn) => btn.addEventListener("click", () => showPage("home")));
  statusFilter.addEventListener("change", fetchAndDisplayAdminReports);

  // Check for #admin hash to auto-navigate
  if (window.location.hash === "#admin") {
    showPage("admin");
  }
});
