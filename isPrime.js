/**
 * Determine whether a positive integer is prime.
 *
 * @param {number} value - The value to check.
 * @returns {boolean} true when value is prime, otherwise false.
 * @throws {TypeError} if value is not a positive integer.
 */
function isPrime(value) {
  if (!Number.isInteger(value) || value <= 0) {
    throw new TypeError("Input must be a positive integer.");
  }

  if (value === 1) {
    return false;
  }

  for (let divisor = 2; divisor <= Math.sqrt(value); divisor += 1) {
    if (value % divisor === 0) {
      return false;
    }
  }

  return true;
}

module.exports = isPrime;
