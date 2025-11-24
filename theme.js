(function () {
  const STORAGE_KEY = "portfolio-theme";
  const body = document.body;

  function applyTheme(theme) {
    const safeTheme = theme === "light" ? "light" : "dark";
    body.setAttribute("data-theme", safeTheme);
    const toggle = document.getElementById("themeToggle");
    if (toggle) {
      const label = toggle.querySelector(".toggle-label");
      const icon = toggle.querySelector(".toggle-icon");
      if (label) label.textContent = safeTheme === "dark" ? "Dark" : "Light";
      if (icon) {
        icon.style.background =
          safeTheme === "dark"
            ? "linear-gradient(135deg, #d86eff, #4cd2ff)"
            : "linear-gradient(135deg, #050505, #111111)";
      }
    }
    const themeEvent = new CustomEvent("themechange", { detail: { theme: safeTheme } });
    document.dispatchEvent(themeEvent);
    try {
      localStorage.setItem(STORAGE_KEY, safeTheme);
    } catch (_) {
      /* ignore */
    }
  }

  function toggleTheme() {
    const current = body.getAttribute("data-theme") === "light" ? "light" : "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  }

  document.addEventListener("DOMContentLoaded", () => {
    let savedTheme;
    try {
      savedTheme = localStorage.getItem(STORAGE_KEY);
    } catch (_) {
      savedTheme = null;
    }
    if (!savedTheme) {
      savedTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    }
    applyTheme(savedTheme);

    const toggle = document.getElementById("themeToggle");
    if (toggle) toggle.addEventListener("click", toggleTheme);
  });
})();

