const { test } = require("node:test");
const assert = require("node:assert/strict");
const isPrime = require("./isPrime");

test("returns true for prime integers", () => {
  for (const value of [2, 3, 5, 97]) {
    assert.equal(isPrime(value), true);
  }
});

test("returns false for non-prime positive integers", () => {
  for (const value of [1, 4, 9, 100]) {
    assert.equal(isPrime(value), false);
  }
});

test("throws TypeError for values that are not positive integers", () => {
  for (const value of [0, -1, 2.5, NaN, Infinity, "7", null]) {
    assert.throws(() => isPrime(value), TypeError);
  }
});
