/**
 * THEME.JS - Dedicated Dark / Light Mode Engine
 * Course: CSS229 - Machine Learning Theory & Algorithms (UIT)
 * Features: Zero FOUC, Custom Dedicated Palette, LocalStorage Persistence
 */

(function() {
  // 1. Immediate Theme Application (Runs in <head> to prevent FOUC)
  const savedTheme = localStorage.getItem("bt2_theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", initialTheme);

  // 2. Initialize Theme Toggle UI when DOM is ready
  function initThemeUI() {
    const toggleBtn = document.getElementById("theme-toggle-btn");
    if (!toggleBtn) return;

    function updateButtonState(theme) {
      const icon = toggleBtn.querySelector("i");
      const label = toggleBtn.querySelector(".theme-btn-text");
      if (theme === "dark") {
        if (icon) icon.className = "fa-solid fa-sun";
        if (label) label.textContent = "Giao diện Sáng";
        toggleBtn.setAttribute("title", "Chuyển sang Giao diện Sáng");
      } else {
        if (icon) icon.className = "fa-solid fa-moon";
        if (label) label.textContent = "Giao diện Tối";
        toggleBtn.setAttribute("title", "Chuyển sang Giao diện Tối");
      }
    }

    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    updateButtonState(currentTheme);

    toggleBtn.addEventListener("click", () => {
      const activeTheme = document.documentElement.getAttribute("data-theme");
      const nextTheme = activeTheme === "dark" ? "light" : "dark";
      
      document.documentElement.setAttribute("data-theme", nextTheme);
      localStorage.setItem("bt2_theme", nextTheme);
      updateButtonState(nextTheme);

      // Dispatch event for canvas or other components
      window.dispatchEvent(new CustomEvent("themeChanged", { detail: { theme: nextTheme } }));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initThemeUI);
  } else {
    initThemeUI();
  }

  // Expose global helper if needed
  window.setLectureTheme = function(theme) {
    if (theme === "dark" || theme === "light") {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("bt2_theme", theme);
      const toggleBtn = document.getElementById("theme-toggle-btn");
      if (toggleBtn) {
        const icon = toggleBtn.querySelector("i");
        const label = toggleBtn.querySelector(".theme-btn-text");
        if (theme === "dark") {
          if (icon) icon.className = "fa-solid fa-sun";
          if (label) label.textContent = "Giao diện Sáng";
        } else {
          if (icon) icon.className = "fa-solid fa-moon";
          if (label) label.textContent = "Giao diện Tối";
        }
      }
      window.dispatchEvent(new CustomEvent("themeChanged", { detail: { theme: theme } }));
    }
  };
})();
