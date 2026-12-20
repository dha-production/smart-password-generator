/**
 * Unit tests for generator.js and strength.js.
 * Run with:  node --test tests/
 * Requires Node.js 18+ (uses the built-in test runner and globalThis.crypto).
 */
"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const generator = require("../assets/js/generator.js");
const strength = require("../assets/js/strength.js");

const { CHARSETS, TYPES, MIN_LENGTH, MAX_LENGTH, AMBIGUOUS_CHARS } = generator;

function opts(overrides) {
  return Object.assign({ length: 16, uppercase: false, lowercase: false, numbers: false, symbols: false, avoidAmbiguous: false }, overrides);
}

/** Every non-empty combination of the four character types (15 in total). */
function allCombinations() {
  const combos = [];
  for (let mask = 1; mask < 1 << TYPES.length; mask++) {
    const o = {};
    TYPES.forEach((type, i) => { o[type] = Boolean(mask & (1 << i)); });
    combos.push(o);
  }
  return combos;
}

test("generates the minimum and maximum length", () => {
  assert.equal(generator.generatePassword({ length: MIN_LENGTH }).length, MIN_LENGTH);
  assert.equal(generator.generatePassword({ length: MAX_LENGTH }).length, MAX_LENGTH);
});

test("rejects lengths outside 8-128 and non-integers", () => {
  [7, 129, 0, -1, 10.5, NaN, "abc", undefined].forEach((length) => {
    assert.throws(() => generator.generatePassword({ length }), RangeError, "length " + length);
  });
});

test("throws a clear error when no character type is selected", () => {
  assert.throws(() => generator.generatePassword(opts({ length: 12 })), /at least one character type/i);
});

test("all 15 type combinations only use selected types and include each selected type", () => {
  const combos = allCombinations();
  assert.equal(combos.length, 15);
  combos.forEach((combo) => {
    // Short length makes the "guaranteed presence" rule the hard case.
    [MIN_LENGTH, 20].forEach((length) => {
      for (let n = 0; n < 200; n++) {
        const password = generator.generatePassword(Object.assign({ length }, combo));
        assert.equal(password.length, length);
        TYPES.forEach((type) => {
          const found = Array.from(password).some((ch) => CHARSETS[type].includes(ch));
          assert.equal(found, combo[type], type + " presence mismatch for " + JSON.stringify(combo) + " -> " + password);
        });
      }
    });
  });
});

test("avoidAmbiguous never outputs ambiguous characters", () => {
  for (let n = 0; n < 500; n++) {
    const password = generator.generatePassword({ length: 64, uppercase: true, lowercase: true, numbers: true, symbols: true, avoidAmbiguous: true });
    Array.from(password).forEach((ch) => assert.ok(!AMBIGUOUS_CHARS.includes(ch), "found ambiguous: " + ch));
  }
});

test("avoidAmbiguous keeps every selected type non-empty and present", () => {
  allCombinations().forEach((combo) => {
    generator.getPools(Object.assign({ avoidAmbiguous: true }, combo)).forEach((pool) => assert.ok(pool.length > 0));
  });
});

test("does not use Math.random()", () => {
  const original = Math.random;
  Math.random = () => { throw new Error("Math.random must not be used"); };
  try {
    generator.generatePassword({ length: 32 });
  } finally {
    Math.random = original;
  }
});

test("secureRandomInt stays in range and is roughly uniform", () => {
  const max = 10;
  const counts = new Array(max).fill(0);
  const draws = 50000;
  for (let i = 0; i < draws; i++) {
    const value = generator.secureRandomInt(max);
    assert.ok(Number.isInteger(value) && value >= 0 && value < max);
    counts[value]++;
  }
  const expected = draws / max;
  counts.forEach((count) => assert.ok(Math.abs(count - expected) < expected * 0.1, "bucket far from expected: " + counts));
});

test("secureRandomInt rejects biased values (rejection sampling)", () => {
  // max = 3 -> limit = 4294967295. 0xFFFFFFFF must be rejected, then the next value is used.
  const queue = [0xffffffff, 4];
  const fake = { getRandomValues(buffer) { buffer[0] = queue.shift(); return buffer; } };
  assert.equal(generator.secureRandomInt(3, fake), 1);
  assert.equal(queue.length, 0, "the biased value should have been discarded");
});

test("secureRandomInt validates input and crypto availability", () => {
  assert.throws(() => generator.secureRandomInt(0), RangeError);
  assert.throws(() => generator.secureRandomInt(1.5), RangeError);
  assert.throws(() => generator.secureRandomInt(5, {}), /not available/i);
});

test("two generated passwords differ", () => {
  assert.notEqual(generator.generatePassword({ length: 32 }), generator.generatePassword({ length: 32 }));
});

test("strength: entropy formula", () => {
  assert.ok(Math.abs(strength.calculateEntropy(16, 2) - 16) < 1e-9);
  assert.ok(Math.abs(strength.calculateEntropy(10, 10) - 10 * Math.log2(10)) < 1e-9);
  assert.equal(strength.calculateEntropy(0, 10), 0);
  assert.equal(strength.calculateEntropy(10, 1), 0);
  assert.equal(strength.calculateEntropy(NaN, 10), 0);
});

test("strength: level thresholds and bar percentage", () => {
  assert.equal(strength.evaluateStrength(10).id, "weak");
  assert.equal(strength.evaluateStrength(40).id, "fair");
  assert.equal(strength.evaluateStrength(60).id, "good");
  assert.equal(strength.evaluateStrength(80).id, "strong");
  assert.equal(strength.evaluateStrength(112).id, "excellent");
  assert.equal(strength.evaluateStrength(9999).percent, 100);
  assert.ok(strength.evaluateStrength(-5).percent >= 5);
  assert.equal(strength.evaluateStrength(undefined).id, "weak");
});

test("default 16-character password with all types is rated at least Strong", () => {
  const pool = generator.getCharacterPool(generator.DEFAULT_OPTIONS).length;
  const result = strength.evaluateStrength(strength.calculateEntropy(16, pool));
  assert.ok(["strong", "excellent"].includes(result.id), result.id);
});
