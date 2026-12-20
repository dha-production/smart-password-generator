/**
 * app.js
 * Connects the UI (index.html) with the generator, strength and theme modules.
 * The generated password lives only in memory and in the DOM. It is never stored or logged.
 */
(function (root) {
  "use strict";

  const generator = root.SPG.generator;
  const strength = root.SPG.strength;
  const theme = root.SPG.theme;
  const doc = root.document;

  const SETTINGS_KEY = "spg:settings"; // Non-sensitive settings only (never the password).
  const TOAST_DURATION_MS = 2400;

  const $ = function (id) { return doc.getElementById(id); };

  const el = {
    password: $("password"),
    copy: $("btn-copy"),
    regenerate: $("btn-regenerate"),
    reset: $("btn-reset"),
    themeToggle: $("btn-theme"),
    lengthRange: $("length-range"),
    lengthNumber: $("length-number"),
    uppercase: $("opt-uppercase"),
    lowercase: $("opt-lowercase"),
    numbers: $("opt-numbers"),
    symbols: $("opt-symbols"),
    avoidAmbiguous: $("opt-ambiguous"),
    error: $("form-error"),
    meter: $("strength-meter"),
    meterFill: $("strength-fill"),
    strengthLabel: $("strength-label"),
    entropyText: $("entropy-text"),
    toast: $("toast"),
  };

  let currentPassword = "";
  let toastTimer = null;

  /* ---------- Settings ---------- */

  function readOptionsFromForm() {
    return {
      length: Number(el.lengthNumber.value),
      uppercase: el.uppercase.checked,
      lowercase: el.lowercase.checked,
      numbers: el.numbers.checked,
      symbols: el.symbols.checked,
      avoidAmbiguous: el.avoidAmbiguous.checked,
    };
  }

  function writeOptionsToForm(options) {
    el.lengthRange.value = options.length;
    el.lengthNumber.value = options.length;
    el.uppercase.checked = options.uppercase;
    el.lowercase.checked = options.lowercase;
    el.numbers.checked = options.numbers;
    el.symbols.checked = options.symbols;
    el.avoidAmbiguous.checked = options.avoidAmbiguous;
    updateRangeFill();
  }

  function loadSettings() {
    try {
      const raw = root.localStorage.getItem(SETTINGS_KEY);
      if (!raw) return Object.assign({}, generator.DEFAULT_OPTIONS);
      return generator.normalizeOptions(JSON.parse(raw)); // Validates untrusted stored data.
    } catch (error) {
      return Object.assign({}, generator.DEFAULT_OPTIONS);
    }
  }

  function saveSettings(options) {
    try {
      root.localStorage.setItem(SETTINGS_KEY, JSON.stringify(options));
    } catch (error) {
      /* Settings simply won't persist. */
    }
  }

  function updateRangeFill() {
    const min = Number(el.lengthRange.min);
    const max = Number(el.lengthRange.max);
    const percent = ((Number(el.lengthRange.value) - min) / (max - min)) * 100;
    el.lengthRange.style.setProperty("--fill", percent + "%");
  }

  /* ---------- Rendering ---------- */

  function renderPassword(password) {
    el.password.textContent = "";
    if (!password) {
      el.password.classList.add("is-empty");
      el.password.textContent = "Select at least one character type";
      return;
    }
    el.password.classList.remove("is-empty");
    const fragment = doc.createDocumentFragment();
    Array.from(password).forEach(function (ch) {
      const span = doc.createElement("span");
      span.className = "char char--" + generator.classifyChar(ch);
      span.textContent = ch;
      fragment.appendChild(span);
    });
    el.password.appendChild(fragment);
  }

  function renderStrength(options, hasPassword) {
    let result = { id: "none", label: "—", percent: 0, bits: 0 };
    if (hasPassword) {
      const poolSize = generator.getCharacterPool(options).length;
      result = strength.evaluateStrength(strength.calculateEntropy(options.length, poolSize));
    }
    el.meter.dataset.level = result.id;
    el.meterFill.style.width = hasPassword ? result.percent + "%" : "0%";
    el.meter.setAttribute("aria-valuenow", String(hasPassword ? result.percent : 0));
    el.meter.setAttribute("aria-valuetext", hasPassword ? result.label + ", about " + result.bits + " bits" : "No password");
    el.strengthLabel.textContent = result.label;
    el.entropyText.textContent = hasPassword ? "≈ " + result.bits + " bits of entropy" : "No entropy to estimate";
  }

  function setError(message) {
    el.error.textContent = message;
    el.error.hidden = !message;
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add("is-visible");
    root.clearTimeout(toastTimer);
    toastTimer = root.setTimeout(function () {
      el.toast.classList.remove("is-visible");
    }, TOAST_DURATION_MS);
  }

  /* ---------- Actions ---------- */

  function generate() {
    let options;
    try {
      options = generator.normalizeOptions(readOptionsFromForm());
    } catch (error) {
      currentPassword = "";
      setError(error.message);
      renderPassword("");
      renderStrength(null, false);
      el.copy.disabled = true;
      el.regenerate.disabled = true;
      return;
    }

    setError("");
    el.copy.disabled = false;
    el.regenerate.disabled = false;
    saveSettings(options);

    try {
      currentPassword = generator.generatePassword(options);
    } catch (error) {
      currentPassword = "";
      setError("Could not generate a secure password in this browser.");
      renderPassword("");
      renderStrength(options, false);
      el.copy.disabled = true;
      return;
    }
    renderPassword(currentPassword);
    renderStrength(options, true);
  }

  async function copyToClipboard(text) {
    if (root.navigator.clipboard && root.isSecureContext) {
      await root.navigator.clipboard.writeText(text);
      return;
    }
    // Fallback for older browsers or non-secure contexts (e.g. file://).
    const area = doc.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.className = "visually-hidden";
    doc.body.appendChild(area);
    area.select();
    const ok = doc.execCommand("copy");
    doc.body.removeChild(area);
    if (!ok) throw new Error("Copy command was rejected.");
  }

  async function handleCopy() {
    if (!currentPassword) return;
    try {
      await copyToClipboard(currentPassword);
      showToast("Password copied to clipboard");
    } catch (error) {
      showToast("Copy failed. Select the password and copy it manually.");
    }
  }

  function handleRegenerate() {
    el.regenerate.classList.remove("is-spinning");
    void el.regenerate.offsetWidth; // Restart the CSS animation.
    el.regenerate.classList.add("is-spinning");
    generate();
  }

  function handleReset() {
    writeOptionsToForm(generator.DEFAULT_OPTIONS);
    generate();
    showToast("Settings reset to defaults");
  }

  function handleLengthInput(source) {
    let value = Number(source.value);
    if (!Number.isFinite(value) || source.value === "") return; // Wait for a valid number.
    value = Math.round(value);
    if (value < generator.MIN_LENGTH || value > generator.MAX_LENGTH) return;
    el.lengthRange.value = value;
    el.lengthNumber.value = value;
    updateRangeFill();
    generate();
  }

  function clampNumberField() {
    const value = Math.round(Number(el.lengthNumber.value));
    const safe = Number.isFinite(value)
      ? Math.min(generator.MAX_LENGTH, Math.max(generator.MIN_LENGTH, value))
      : generator.DEFAULT_OPTIONS.length;
    el.lengthNumber.value = safe;
    el.lengthRange.value = safe;
    updateRangeFill();
    generate();
  }

  /* ---------- Init ---------- */

  function init() {
    el.lengthRange.min = el.lengthNumber.min = generator.MIN_LENGTH;
    el.lengthRange.max = el.lengthNumber.max = generator.MAX_LENGTH;

    writeOptionsToForm(loadSettings());

    el.lengthRange.addEventListener("input", function () { handleLengthInput(el.lengthRange); });
    el.lengthNumber.addEventListener("input", function () { handleLengthInput(el.lengthNumber); });
    el.lengthNumber.addEventListener("change", clampNumberField);
    [el.uppercase, el.lowercase, el.numbers, el.symbols, el.avoidAmbiguous].forEach(function (input) {
      input.addEventListener("change", generate);
    });
    el.copy.addEventListener("click", handleCopy);
    el.regenerate.addEventListener("click", handleRegenerate);
    el.reset.addEventListener("click", handleReset);
    el.themeToggle.addEventListener("click", function () {
      const next = theme.toggle();
      el.themeToggle.setAttribute("aria-pressed", String(next === "dark"));
      el.themeToggle.setAttribute("aria-label", "Switch to " + (next === "dark" ? "light" : "dark") + " mode");
    });
    el.themeToggle.setAttribute("aria-pressed", String(theme.current() === "dark"));
    el.themeToggle.setAttribute("aria-label", "Switch to " + (theme.current() === "dark" ? "light" : "dark") + " mode");

    generate();
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
