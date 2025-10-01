import { sort } from "./sort";

describe("sort function", () => {
  test("STANDARD package", () => {
    expect(sort(10, 10, 10, 5)).toBe("STANDARD");
  });

  test("SPECIAL due to volume", () => {
    expect(sort(100, 100, 100, 10)).toBe("SPECIAL");
  });

  test("SPECIAL due to dimension", () => {
    expect(sort(150, 50, 50, 10)).toBe("SPECIAL");
  });

  test("SPECIAL due to heavy mass", () => {
    expect(sort(50, 50, 50, 20)).toBe("SPECIAL");
  });

  test("SPECIAL heavy only", () => {
    expect(sort(50, 50, 50, 25)).toBe("SPECIAL");
  });

  test("SPECIAL bulky only", () => {
    expect(sort(200, 10, 10, 10)).toBe("SPECIAL");
  });

  test("REJECTED bulky + heavy", () => {
    expect(sort(200, 200, 200, 25)).toBe("REJECTED");
  });
});
