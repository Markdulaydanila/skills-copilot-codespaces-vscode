const { calculateNumbers, factorial, fibonacci, isPrime } = require("./skills");

describe("calculateNumbers", () => {
  it("returns correct sum, difference, product, and quotient", () => {
    const result = calculateNumbers(10, 5);
    expect(result.sum).toBe(15);
    expect(result.difference).toBe(5);
    expect(result.product).toBe(50);
    expect(result.quotient).toBe(2);
  });

  it("handles negative numbers", () => {
    const result = calculateNumbers(-3, 7);
    expect(result.sum).toBe(4);
    expect(result.difference).toBe(-10);
    expect(result.product).toBe(-21);
    expect(result.quotient).toBeCloseTo(-3 / 7);
  });

  it("handles zero as var2 (division by zero)", () => {
    const result = calculateNumbers(5, 0);
    expect(result.sum).toBe(5);
    expect(result.difference).toBe(5);
    expect(result.product).toBe(0);
    expect(result.quotient).toBeNull();
  });

  it("handles two zeros", () => {
    const result = calculateNumbers(0, 0);
    expect(result.sum).toBe(0);
    expect(result.quotient).toBeNull();
  });

  it("handles floating point numbers", () => {
    const result = calculateNumbers(1.5, 2.5);
    expect(result.sum).toBeCloseTo(4.0);
    expect(result.difference).toBeCloseTo(-1.0);
    expect(result.product).toBeCloseTo(3.75);
    expect(result.quotient).toBeCloseTo(0.6);
  });

  it("throws TypeError for non-number var1", () => {
    expect(() => calculateNumbers("a", 2)).toThrow(TypeError);
  });

  it("throws TypeError for non-number var2", () => {
    expect(() => calculateNumbers(2, null)).toThrow(TypeError);
  });

  it("throws TypeError when both arguments are non-numbers", () => {
    expect(() => calculateNumbers("a", "b")).toThrow(TypeError);
  });
});

describe("factorial", () => {
  it("returns 1 for factorial(0)", () => {
    expect(factorial(0)).toBe(1);
  });

  it("returns 1 for factorial(1)", () => {
    expect(factorial(1)).toBe(1);
  });

  it("returns 120 for factorial(5)", () => {
    expect(factorial(5)).toBe(120);
  });

  it("returns 3628800 for factorial(10)", () => {
    expect(factorial(10)).toBe(3628800);
  });

  it("throws RangeError for negative numbers", () => {
    expect(() => factorial(-1)).toThrow(RangeError);
  });

  it("throws TypeError for non-integer", () => {
    expect(() => factorial(2.5)).toThrow(TypeError);
  });

  it("throws TypeError for strings", () => {
    expect(() => factorial("5")).toThrow(TypeError);
  });
});

describe("fibonacci", () => {
  it("returns 0 for fibonacci(0)", () => {
    expect(fibonacci(0)).toBe(0);
  });

  it("returns 1 for fibonacci(1)", () => {
    expect(fibonacci(1)).toBe(1);
  });

  it("returns 1 for fibonacci(2)", () => {
    expect(fibonacci(2)).toBe(1);
  });

  it("returns 55 for fibonacci(10)", () => {
    expect(fibonacci(10)).toBe(55);
  });

  it("returns 6765 for fibonacci(20)", () => {
    expect(fibonacci(20)).toBe(6765);
  });

  it("throws RangeError for negative numbers", () => {
    expect(() => fibonacci(-1)).toThrow(RangeError);
  });

  it("throws TypeError for non-integer", () => {
    expect(() => fibonacci(3.14)).toThrow(TypeError);
  });

  it("throws TypeError for non-number", () => {
    expect(() => fibonacci("abc")).toThrow(TypeError);
  });
});

describe("isPrime", () => {
  it("returns false for 0", () => {
    expect(isPrime(0)).toBe(false);
  });

  it("returns false for 1", () => {
    expect(isPrime(1)).toBe(false);
  });

  it("returns true for 2", () => {
    expect(isPrime(2)).toBe(true);
  });

  it("returns true for 3", () => {
    expect(isPrime(3)).toBe(true);
  });

  it("returns false for 4", () => {
    expect(isPrime(4)).toBe(false);
  });

  it("returns true for 17", () => {
    expect(isPrime(17)).toBe(true);
  });

  it("returns false for 100", () => {
    expect(isPrime(100)).toBe(false);
  });

  it("returns true for large prime 997", () => {
    expect(isPrime(997)).toBe(true);
  });

  it("returns false for negative numbers", () => {
    expect(isPrime(-7)).toBe(false);
  });

  it("throws TypeError for non-integer", () => {
    expect(() => isPrime(2.5)).toThrow(TypeError);
  });

  it("throws TypeError for non-number", () => {
    expect(() => isPrime("7")).toThrow(TypeError);
  });
});
