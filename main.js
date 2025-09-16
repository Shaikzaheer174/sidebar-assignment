const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleBtn");
const toggleIcon = document.getElementById("toggleIcon");

const dashboard = document.getElementById("dashboard");
const tasksBoard = document.getElementById("tasksBoard");
const dashboardBtn = document.getElementById("dashboardBtn");
const tasksBoardBtn = document.getElementById("tasksBoardBtn");
const title = document.getElementById("title");
const settings = document.getElementById("settings");
const settingsContainer = document.getElementById("settings-container");
const themeToggle = document.getElementById("theme-toggle");

const body = document.body;
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  body.classList.contains("dark")
    ? (themeToggle.innerHTML =
        '<span class="material-symbols-outlined">dark_mode</span>')
    : (themeToggle.innerHTML =
        '<span tabindex="0" class="material-symbols-outlined"id="theme-toggle">wb_sunny</span>');
});

settings.addEventListener("click", () => {
  settingsContainer.style.display = "block";
  tasksBoard.classList.add("hide");
  dashboard.classList.add("hide");
});

dashboardBtn.addEventListener("click", () => {
  title.innerText = "Dashboard";
  tasksBoard.classList.add("hide");
  dashboard.classList.remove("hide");
  settingsContainer.style.display = "none";
});

tasksBoardBtn.addEventListener("click", () => {
  tasksBoard.classList.remove("hide");
  title.innerText = "Tasks";
  dashboard.classList.add("hide");
  settingsContainer.style.display = "none";
});

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");

  if (sidebar.classList.contains("collapsed")) {
    toggleIcon.textContent = "arrow_forward_ios";
    document.querySelectorAll(".accordion-content").forEach((content) => {
      content.classList.add("collapsed");
    });

    sidebar.querySelectorAll("details[open]").forEach((d) => {
      d.removeAttribute("open");
    });
  } else {
    toggleIcon.textContent = "arrow_back_ios";
    document.querySelectorAll(".accordion-content").forEach((content) => {
      content.classList.remove("collapsed");
    });
  }
});
