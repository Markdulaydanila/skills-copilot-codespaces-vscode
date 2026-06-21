/**
 * Calculates the sum of two numbers with proper input validation.
 * @param {number} var1 - The first number.
 * @param {number} var2 - The second number.
 * @returns {number} The sum of var1 and var2.
 * @throws {TypeError} If either argument is not a finite number.
 */
function calculateNumbers(var1, var2) {
  if (typeof var1 !== "number" || !Number.isFinite(var1)) {
    throw new TypeError(
      `Expected var1 to be a finite number, got ${typeof var1}: ${var1}`
    );
  }
  if (typeof var2 !== "number" || !Number.isFinite(var2)) {
    throw new TypeError(
      `Expected var2 to be a finite number, got ${typeof var2}: ${var2}`
    );
  }
  return var1 + var2;
}

module.exports = { calculateNumbers };
