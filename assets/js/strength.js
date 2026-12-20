/**
 * strength.js
 * Entropy estimation and strength rating.
 *
 * The estimate assumes every character is chosen uniformly at random from the pool:
 *   entropy (bits) = length * log2(poolSize)
 * It describes the generator, NOT any particular password you typed yourself.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.SPG = root.SPG || {};
    root.SPG.strength = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const MAX_BITS_FOR_BAR = 128;

  // Ordered from weakest to strongest. `min` is the minimum entropy in bits.
  const LEVELS = Object.freeze([
    { id: "weak", label: "Weak", min: 0 },
    { id: "fair", label: "Fair", min: 40 },
    { id: "good", label: "Good", min: 60 },
    { id: "strong", label: "Strong", min: 80 },
    { id: "excellent", label: "Excellent", min: 112 },
  ]);

  function calculateEntropy(length, poolSize) {
    if (!Number.isFinite(length) || !Number.isFinite(poolSize) || length < 1 || poolSize < 2) {
      return 0;
    }
    return length * Math.log2(poolSize);
  }

  function evaluateStrength(entropyBits) {
    const bits = Number.isFinite(entropyBits) && entropyBits > 0 ? entropyBits : 0;
    let level = LEVELS[0];
    LEVELS.forEach(function (candidate) {
      if (bits >= candidate.min) level = candidate;
    });
    const percent = Math.max(5, Math.min(100, Math.round((bits / MAX_BITS_FOR_BAR) * 100)));
    return { id: level.id, label: level.label, percent: percent, bits: Math.round(bits * 10) / 10 };
  }

  return {
    LEVELS: LEVELS,
    calculateEntropy: calculateEntropy,
    evaluateStrength: evaluateStrength,
  };
});
