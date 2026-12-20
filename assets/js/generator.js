/**
 * generator.js
 * Password generation logic. Uses only crypto.getRandomValues() (never Math.random()).
 * Works in the browser (window.SPG.generator) and in Node.js (module.exports) for tests.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.SPG = root.SPG || {};
    root.SPG.generator = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const MIN_LENGTH = 8;
  const MAX_LENGTH = 128;

  const CHARSETS = Object.freeze({
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()-_=+[]{};:,.<>?/|~`'\"\\",
  });

  // Characters that are easy to confuse when read by humans.
  const AMBIGUOUS_CHARS = "Il1O0o|`'\";:,.";

  const TYPES = Object.freeze(Object.keys(CHARSETS));

  const DEFAULT_OPTIONS = Object.freeze({
    length: 16,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    avoidAmbiguous: false,
  });

  /**
   * Returns an unbiased random integer in [0, maxExclusive).
   * Uses rejection sampling so that `value % max` does not favour small numbers.
   */
  function secureRandomInt(maxExclusive, cryptoObj) {
    const c = cryptoObj || globalThis.crypto;
    if (!c || typeof c.getRandomValues !== "function") {
      throw new Error("Web Crypto API (crypto.getRandomValues) is not available.");
    }
    if (!Number.isInteger(maxExclusive) || maxExclusive < 1 || maxExclusive > 0x100000000) {
      throw new RangeError("maxExclusive must be an integer between 1 and 2^32.");
    }
    const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
    const buffer = new Uint32Array(1);
    do {
      c.getRandomValues(buffer);
    } while (buffer[0] >= limit);
    return buffer[0] % maxExclusive;
  }

  /** Validates options and returns a normalized copy. Throws on invalid input. */
  function normalizeOptions(options) {
    const merged = Object.assign({}, DEFAULT_OPTIONS, options);
    const length = Number(merged.length);
    if (!Number.isInteger(length) || length < MIN_LENGTH || length > MAX_LENGTH) {
      throw new RangeError("Length must be a whole number from " + MIN_LENGTH + " to " + MAX_LENGTH + ".");
    }
    const normalized = { length: length, avoidAmbiguous: Boolean(merged.avoidAmbiguous) };
    TYPES.forEach(function (type) {
      normalized[type] = Boolean(merged[type]);
    });
    if (!TYPES.some(function (type) { return normalized[type]; })) {
      throw new Error("Select at least one character type.");
    }
    return normalized;
  }

  /** Returns one character pool (string) per enabled type, ambiguous characters removed if requested. */
  function getPools(options) {
    const opts = normalizeOptions(options);
    return TYPES.filter(function (type) { return opts[type]; }).map(function (type) {
      return opts.avoidAmbiguous
        ? Array.from(CHARSETS[type]).filter(function (ch) { return !AMBIGUOUS_CHARS.includes(ch); }).join("")
        : CHARSETS[type];
    });
  }

  /** All characters a password can contain with the given options. */
  function getCharacterPool(options) {
    return getPools(options).join("");
  }

  /** Classifies a character for display purposes. */
  function classifyChar(ch) {
    if (CHARSETS.uppercase.includes(ch)) return "uppercase";
    if (CHARSETS.lowercase.includes(ch)) return "lowercase";
    if (CHARSETS.numbers.includes(ch)) return "numbers";
    return "symbols";
  }

  /**
   * Generates a password.
   * 1. Picks one character from every selected type (guarantees each type appears).
   * 2. Fills the remaining length from the combined pool.
   * 3. Shuffles with an unbiased Fisher-Yates shuffle.
   */
  function generatePassword(options, cryptoObj) {
    const opts = normalizeOptions(options);
    const pools = getPools(opts);
    const combined = Array.from(pools.join(""));
    const chars = pools.map(function (pool) {
      return pool[secureRandomInt(pool.length, cryptoObj)];
    });
    while (chars.length < opts.length) {
      chars.push(combined[secureRandomInt(combined.length, cryptoObj)]);
    }
    for (let i = chars.length - 1; i > 0; i--) {
      const j = secureRandomInt(i + 1, cryptoObj);
      const tmp = chars[i];
      chars[i] = chars[j];
      chars[j] = tmp;
    }
    return chars.join("");
  }

  return {
    MIN_LENGTH: MIN_LENGTH,
    MAX_LENGTH: MAX_LENGTH,
    CHARSETS: CHARSETS,
    AMBIGUOUS_CHARS: AMBIGUOUS_CHARS,
    TYPES: TYPES,
    DEFAULT_OPTIONS: DEFAULT_OPTIONS,
    secureRandomInt: secureRandomInt,
    normalizeOptions: normalizeOptions,
    getPools: getPools,
    getCharacterPool: getCharacterPool,
    classifyChar: classifyChar,
    generatePassword: generatePassword,
  };
});
