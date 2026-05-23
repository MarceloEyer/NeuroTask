import { describe, expect, it, beforeAll, afterAll } from "bun:test";
import { getDaysUntilDeadline } from "../priority";

describe("getDaysUntilDeadline", () => {
  let originalDateNow: () => number;

  beforeAll(() => {
    originalDateNow = Date.now;
    // Set fixed time to 2024-01-01T00:00:00.000Z
    Date.now = () => 1704067200000;
  });

  afterAll(() => {
    Date.now = originalDateNow;
  });

  it("should return null for undefined deadline", () => {
    expect(getDaysUntilDeadline(undefined)).toBeNull();
  });

  it("should return null for empty string deadline", () => {
    expect(getDaysUntilDeadline("")).toBeNull();
  });

  it("should return correct number of days for future deadline", () => {
    // 2024-01-06T00:00:00.000Z is 5 days ahead
    expect(getDaysUntilDeadline("2024-01-06T00:00:00.000Z")).toBe(5);
  });

  it("should return correct number of days for past deadline", () => {
    // 2023-12-30T00:00:00.000Z is 2 days ago
    expect(getDaysUntilDeadline("2023-12-30T00:00:00.000Z")).toBe(-2);
  });

  it("should return 0 for deadline at exactly the current time", () => {
    // 2024-01-01T00:00:00.000Z is exactly now
    expect(getDaysUntilDeadline("2024-01-01T00:00:00.000Z")).toBe(0);
  });

  it("should round up using Math.ceil for partial days", () => {
    // 2024-01-01T12:00:00.000Z is 0.5 days ahead, Math.ceil(0.5) is 1
    expect(getDaysUntilDeadline("2024-01-01T12:00:00.000Z")).toBe(1);

    // 2023-12-31T12:00:00.000Z is -0.5 days (past), Math.ceil(-0.5) is -0 (strict equality in JS matches 0)
    // Actually, expect(-0).toBe(-0) works in Bun/Jest, but to be safe let's just use -0
    expect(getDaysUntilDeadline("2023-12-31T12:00:00.000Z")).toBe(-0);
  });
});
