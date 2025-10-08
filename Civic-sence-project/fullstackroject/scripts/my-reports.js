document.addEventListener("DOMContentLoaded", () => {
  const API_URL = "http://localhost:8080/api/reports";
  const container = document.getElementById("my-issues-list-container");
  const notif = document.getElementById("notification-container");

  const userEmail = localStorage.getItem("civic-reporter-user-email");
  if (!userEmail) {
    toast("You must be logged in to view reports", "error");
    setTimeout(() => {
      window.location.href = "login.html";
    }, 2000);
    return;
  }

  const filterCategory = document.getElementById("filter-category");
  const filterStatus = document.getElementById("filter-status");
  const filterBtn = document.getElementById("filter-btn");

  function toast(msg, type = "success") {
    const el = document.createElement("div");
    el.className = "toast " + type;
    el.textContent = msg;
    notif.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    setTimeout(() => el.remove(), 4000);
  }

 // ------------------------------------
// Fetch Reports for the Logged-in User
// ------------------------------------
async function fetchReports(filters = {}) {
  try {
    const userEmail = localStorage.getItem("civic-reporter-user-email");
    if (!userEmail) {
      toast("User email not found", "error");
      return;
    }

    // Start query with reporter email
    let query = `?reporterEmail=${encodeURIComponent(userEmail)}`;

    // Add category filter if present
    if (filters.category) {
      console.log("Filter category:", filters.category);
      query += `&category=${encodeURIComponent(filters.category)}`;
    }

    // Add status filter if present
    if (filters.status) {
      console.log("Filter status:", filters.status);

      // Map UI status to backend expected values
      let mappedStatus = "";
      if (filters.status.toLowerCase() === "in-progress") mappedStatus = "inprogress";
      else if (filters.status.toLowerCase() === "resolved") mappedStatus = "resolved";
      else if (filters.status.toLowerCase() === "submitted") mappedStatus = "submitted";

      console.log("Mapped status:", mappedStatus);
      query += `&status=${mappedStatus}`;
    }

    // Fetch reports from backend
    const res = await fetch(`${API_URL}${query}`);

    if (!res.ok) throw new Error("Failed to fetch reports");

    const reports = await res.json();
    renderReports(reports);
  } catch (err) {
    toast(err.message, "error");
  }
}


  function renderReports(reports) {
    container.innerHTML = "";
    if (!reports.length) {
      container.innerHTML = `<p class="no-issues-message">No reports found.</p>`;
      return;
    }

    reports.forEach((report) => {
      const card = document.createElement("div");
      card.className = "issue-item";
      const status = report.status ? report.status.toLowerCase() : "submitted";

      card.innerHTML = `
        <div class="issue-item-header">
          <h3>${report.category}</h3>
          <span class="issue-item-status ${status}">
            ${report.status || "Submitted"}
          </span>
        </div>
        <p class="issue-item-address">📍 ${report.street}, ${report.city} (${
        report.pincode
      })</p>
        <p>${report.description || "No description provided."}</p>
        <div class="report-actions">
          <button class="edit-btn" data-id="${report.id}">Edit</button>
          <button class="delete-btn" data-id="${report.id}">Delete</button>
        </div>
      `;
      container.appendChild(card);
    });

    // edit buttons
    document.querySelectorAll(".edit-btn").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        const id = e.target.dataset.id;
        window.location.href = `report.html?id=${id}`;
      })
    );

    // delete buttons
    document.querySelectorAll(".delete-btn").forEach((btn) =>
      btn.addEventListener("click", async (e) => {
        const id = e.target.dataset.id;
        if (!confirm("Are you sure you want to delete this report?")) return;

        try {
          const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
          if (!res.ok) throw new Error("Delete failed");
          toast("Report deleted successfully");
          fetchReports(getFilters());
        } catch (err) {
          toast(err.message, "error");
        }
      })
    );
  }

  function getFilters() {
    return {
      category: filterCategory.value,
      status: filterStatus.value,
    };
  }


document
      .getElementById("theme-toggle-btn")
      .addEventListener("click", toggleTheme);

  // theme control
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

  // Apply filter
  filterBtn.addEventListener("click", () => fetchReports(getFilters()));

  // Initial fetch
  fetchReports();
});
