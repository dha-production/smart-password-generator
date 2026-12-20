/**
 * theme.js
 * Light / dark theme handling. Only the theme name is stored in Local Storage.
 * Loaded in <head> (without defer) so the theme is applied before first paint.
 */
(function (root) {
  "use strict";

  const STORAGE_KEY = "spg:theme";
  const THEMES = ["light", "dark"];

  function readStored() {
    try {
      const value = root.localStorage.getItem(STORAGE_KEY);
      return THEMES.includes(value) ? value : null;
    } catch (error) {
      return null; // Storage may be blocked (private mode, strict settings).
    }
  }

  function systemTheme() {
    return root.matchMedia && root.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function apply(theme) {
    root.document.documentElement.setAttribute("data-theme", theme);
    const meta = root.document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0b1020" : "#f5f5f7");
  }

  function current() {
    return root.document.documentElement.getAttribute("data-theme") || "light";
  }

  function set(theme) {
    if (!THEMES.includes(theme)) return;
    apply(theme);
    try {
      root.localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      /* Preference simply won't persist. */
    }
  }

  function toggle() {
    const next = current() === "dark" ? "light" : "dark";
    set(next);
    return next;
  }

  apply(readStored() || systemTheme());

  root.SPG = root.SPG || {};
  root.SPG.theme = { current: current, set: set, toggle: toggle };
})(window);
