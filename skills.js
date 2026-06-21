/**
 * Calculates the sum, difference, product, and quotient of two numbers.
 */
function calculateNumbers(var1, var2) {
  if (typeof var1 !== "number" || typeof var2 !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  return {
    sum: var1 + var2,
    difference: var1 - var2,
    product: var1 * var2,
    quotient: var2 !== 0 ? var1 / var2 : null,
  };
}

/**
 * Returns the factorial of a non-negative integer.
 */
function factorial(n) {
  if (typeof n !== "number" || !Number.isInteger(n)) {
    throw new TypeError("Argument must be an integer");
  }
  if (n < 0) {
    throw new RangeError("Argument must be non-negative");
  }
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

/**
 * Returns the nth Fibonacci number (0-indexed).
 */
function fibonacci(n) {
  if (typeof n !== "number" || !Number.isInteger(n)) {
    throw new TypeError("Argument must be an integer");
  }
  if (n < 0) {
    throw new RangeError("Argument must be non-negative");
  }
  if (n === 0) return 0;
  if (n === 1) return 1;
  let a = 0,
    b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}

/**
 * Checks whether a number is prime.
 */
function isPrime(n) {
  if (typeof n !== "number" || !Number.isInteger(n)) {
    throw new TypeError("Argument must be an integer");
  }
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

module.exports = { calculateNumbers, factorial, fibonacci, isPrime };
