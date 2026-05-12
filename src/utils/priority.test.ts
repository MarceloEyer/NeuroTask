import { expect, test, describe } from "bun:test";
import { calculatePriority } from "./priority";
import { Task } from "../types";

describe("calculatePriority", () => {
  const baseTask: Task = {
    id: "1",
    title: "Test Task",
    domain: "Vida",
    impact: 3,
    urgency: 3,
    emotionalCost: 1,
    size: "Média",
    status: "inbox",
    checklist: [],
    createdAt: new Date().toISOString(),
    tags: [],
  };

  test("calculates priority correctly with valid numbers", () => {
    // (3 * 2) + 3 - 1 = 8
    expect(calculatePriority(baseTask)).toBe(8);
  });

  test("returns NaN if impact is NaN", () => {
    const task = { ...baseTask, impact: NaN };
    expect(calculatePriority(task)).toBeNaN();
  });

  test("returns NaN if urgency is NaN", () => {
    const task = { ...baseTask, urgency: NaN };
    expect(calculatePriority(task)).toBeNaN();
  });

  test("returns NaN if emotionalCost is NaN", () => {
    const task = { ...baseTask, emotionalCost: NaN };
    expect(calculatePriority(task)).toBeNaN();
  });

  test("handles zero values correctly (as fallbacks would provide)", () => {
    const task = { ...baseTask, impact: 0, urgency: 0, emotionalCost: 0 };
    // (0 * 2) + 0 - 0 = 0
    expect(calculatePriority(task)).toBe(0);
  });
});
