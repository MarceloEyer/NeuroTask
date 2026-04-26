import { expect, test, describe } from "bun:test";
import { isValidTask, isValidTaskArray } from "./validation";
import { Task } from "../types";

describe("validation utils", () => {
  const validTask: Task = {
    id: "1",
    title: "Test Task",
    domain: "Vida",
    impact: 3,
    urgency: 3,
    emotionalCost: 1,
    size: "Pequena",
    tags: ["RÁPIDO 5min"],
    status: "inbox",
    checklist: [],
    createdAt: new Date().toISOString(),
  };

  describe("isValidTask", () => {
    test("should return true for valid task", () => {
      expect(isValidTask(validTask)).toBe(true);
    });

    test("should return false for null or non-object", () => {
      expect(isValidTask(null)).toBe(false);
      expect(isValidTask("not an object")).toBe(false);
    });

    test("should return false for missing required fields", () => {
      const { title, ...invalidTask } = validTask;
      expect(isValidTask(invalidTask)).toBe(false);
    });

    test("should return false for invalid field types", () => {
      expect(isValidTask({ ...validTask, impact: "high" })).toBe(false);
      expect(isValidTask({ ...validTask, checklist: "none" })).toBe(false);
    });

    test("should return false for out of range numbers", () => {
      expect(isValidTask({ ...validTask, impact: 0 })).toBe(false);
      expect(isValidTask({ ...validTask, impact: 6 })).toBe(false);
    });

    test("should return false for invalid enum values", () => {
      expect(isValidTask({ ...validTask, domain: "Unknown" })).toBe(false);
      expect(isValidTask({ ...validTask, size: "Huge" })).toBe(false);
      expect(isValidTask({ ...validTask, status: "pending" })).toBe(false);
    });
  });

  describe("isValidTaskArray", () => {
    test("should return true for valid task array", () => {
      expect(isValidTaskArray([validTask, { ...validTask, id: "2" }])).toBe(true);
    });

    test("should return true for empty array", () => {
      expect(isValidTaskArray([])).toBe(true);
    });

    test("should return false if any task is invalid", () => {
      expect(isValidTaskArray([validTask, { ...validTask, domain: "Invalid" }])).toBe(false);
    });

    test("should return false if not an array", () => {
      expect(isValidTaskArray(validTask)).toBe(false);
    });
  });
});
