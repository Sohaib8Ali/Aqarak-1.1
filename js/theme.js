"use strict";
/* Aqar – dark mode toggle (remembers choice, falls back to system preference) */
(() => {
  const KEY = "aqar_theme";
  const root = document.documentElement;
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch {} };

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    const dark = theme === "dark";
    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(dark));
      btn.setAttribute("aria-label", dark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن");
      btn.title = dark ? "الوضع الفاتح" : "الوضع الداكن";
      const ic = btn.querySelector("span");
      if (ic) ic.textContent = dark ? "☀️" : "🌙";
    });
  }

  // delegated click: works for the header button (injected by main.js) and the admin one
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".theme-toggle")) return;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    save(next);
    apply(next);
  });

  // follow the system only while the user has not chosen manually
  mq.addEventListener?.("change", (e) => { if (!read()) apply(e.matches ? "dark" : "light"); });

  apply(read() || (mq.matches ? "dark" : "light"));
})();
