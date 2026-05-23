import { Task } from "../types";
import { describe, expect, test, beforeEach } from "bun:test";
import { act, renderHook } from "@testing-library/react";
import { useTasks } from "./useTasks";

describe("useTasks", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("loads default tasks when localStorage is empty", () => {
    const { result } = renderHook(() => useTasks());
    expect(result.current.tasks.length).toBeGreaterThan(0);
  });

  test("loads tasks from localStorage when available", () => {
    const storedTasks = [
      {
        id: "stored-task",
        title: "Stored task",
        status: "inbox",
        domain: "Vida",
        impact: 1,
        urgency: 1,
        emotionalCost: 1,
        size: "Pequena",
        tags: [],
        checklist: [],
        createdAt: "2026-01-01T00:00:00.000Z",
      },
    ];

    localStorage.setItem("zen-productivity-tasks", JSON.stringify(storedTasks));

    const { result } = renderHook(() => useTasks());

    expect(result.current.tasks).toEqual(storedTasks as unknown as Task[]);
  });

  test("persists task changes to localStorage", () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.addTask({
        title: "New task",
        domain: "Vida",
        impact: 1,
        urgency: 1,
        emotionalCost: 1,
        size: "Pequena",
        tags: [],
      });
    });

    const stored = JSON.parse(localStorage.getItem("zen-productivity-tasks") ?? "[]");

    expect(stored.length).toBe(result.current.tasks.length);
    expect(stored.some((task: { title: string }) => task.title === "New task")).toBe(true);
  });

  test("can move a task to a different status", () => {
    const { result } = renderHook(() => useTasks());
    const taskId = result.current.tasks[0].id;

    act(() => {
      result.current.moveToStatus(taskId, "em_andamento");
    });

    const task = result.current.tasks.find((item) => item.id === taskId);
    expect(task?.status).toBe("em_andamento");
  });

  test("can toggle a checklist item", () => {
    const { result } = renderHook(() => useTasks());
    const taskId = result.current.tasks[0].id;

    act(() => {
      result.current.addChecklistItem(taskId, "Subtask 1");
    });

    const task = result.current.tasks.find((item) => item.id === taskId);
    const itemId = task!.checklist[0].id;

    act(() => {
      result.current.toggleChecklistItem(taskId, itemId);
    });

    const toggled = result.current.tasks.find((item) => item.id === taskId);
    expect(toggled?.checklist[0].completed).toBe(true);
  });

  test("can delete a task", () => {
    const { result } = renderHook(() => useTasks());
    const taskId = result.current.tasks[0].id;

    act(() => {
      result.current.deleteTask(taskId);
    });

    expect(result.current.tasks.some((item) => item.id === taskId)).toBe(false);
  });
});
