import { test, expect, describe } from "bun:test";
import { isTask, sanitizeTaskArray } from "./validation";
import { Task } from "../types";

describe("validation", () => {
  test("valid task passes", () => {
    const validTask: Task = {
      id: "1",
      title: "Test",
      domain: "Grana",
      impact: 5,
      urgency: 5,
      emotionalCost: 5,
      size: "Média",
      tags: [],
      status: "inbox",
      checklist: [],
      createdAt: "2024-01-01T00:00:00Z"
    };
    expect(isTask(validTask)).toBe(true);
  });

  test("invalid task fails", () => {
    const invalidTask = {
      id: "1",
      title: "Test",
      // missing domain
      impact: 5,
      urgency: 5,
      emotionalCost: 5,
      size: "Média",
      tags: [],
      status: "inbox",
      checklist: [],
      createdAt: "2024-01-01T00:00:00Z"
    };
    expect(isTask(invalidTask)).toBe(false);
  });

  test("sanitizeTaskArray keeps valid tasks, drops invalid", () => {
    const validTask = {
      id: "1",
      title: "Test",
      domain: "Grana",
      impact: 5,
      urgency: 5,
      emotionalCost: 5,
      size: "Média",
      tags: [],
      status: "inbox",
      checklist: [],
      createdAt: "2024-01-01T00:00:00Z"
    };
    const invalidTask = { id: "2" }; // missing required fields

    const result = sanitizeTaskArray([validTask, invalidTask]);
    expect(result.length).toBe(1);
    expect(result[0].id).toBe("1");
  });

  test("sanitizeTaskArray drops XSS vectors in missing fields context", () => {
     const invalidTask = {
      id: "1",
      title: "<script>alert(1)</script>",
      // missing domain
      impact: 5,
      urgency: 5,
      emotionalCost: 5,
      size: "Média",
      tags: [],
      status: "inbox",
      checklist: [],
      createdAt: "2024-01-01T00:00:00Z"
    };
    const result = sanitizeTaskArray([invalidTask]);
    expect(result.length).toBe(0);
  });
});
