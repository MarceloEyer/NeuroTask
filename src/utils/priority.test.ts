import { describe, expect, it } from "bun:test";
import { shouldBreakDown } from "./priority";
import { Task } from "../types";

const createMockTask = (overrides: Partial<Task> = {}): Task => ({
  id: "1",
  title: "Test Task",
  domain: "Vida",
  impact: 3,
  urgency: 3,
  emotionalCost: 1,
  size: "Média",
  tags: [],
  status: "inbox",
  checklist: [],
  createdAt: new Date().toISOString(),
  ...overrides,
});

describe("shouldBreakDown", () => {
  it("should return true when task size is 'Grande' and checklist is empty", () => {
    const task = createMockTask({ size: "Grande", checklist: [] });
    expect(shouldBreakDown(task)).toBe(true);
  });

  it("should return false when task size is 'Grande' and checklist is not empty", () => {
    const task = createMockTask({
      size: "Grande",
      checklist: [{ id: "c1", text: "Subtask", completed: false }],
    });
    expect(shouldBreakDown(task)).toBe(false);
  });

  it("should return false when task size is 'Média' and checklist is empty", () => {
    const task = createMockTask({ size: "Média", checklist: [] });
    expect(shouldBreakDown(task)).toBe(false);
  });

  it("should return false when task size is 'Pequena' and checklist is empty", () => {
    const task = createMockTask({ size: "Pequena", checklist: [] });
    expect(shouldBreakDown(task)).toBe(false);
  });
});
