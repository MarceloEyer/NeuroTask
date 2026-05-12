import { expect, test, spyOn, beforeAll, beforeEach, mock } from "bun:test";
import * as reactMock from "./../test-utils/react-mock";

// Redirect 'react' imports to our mock
mock.module("react", () => ({
  useState: reactMock.useState,
  useEffect: reactMock.useEffect
}));

// Now import useTasks which uses the mocked react
import { useTasks } from "./useTasks";

beforeAll(() => {
  // Mock localStorage
  const storage = {};
  Object.defineProperty(global, 'localStorage', {
    value: {
      getItem: (key) => storage[key] || null,
      setItem: (key, val) => { storage[key] = val },
      removeItem: (key) => { delete storage[key] },
      clear: () => { for (let key in storage) delete storage[key] }
    },
    writable: true
  });

  // Mock URL and Blob for exportData
  Object.defineProperty(global, 'URL', {
    value: {
      createObjectURL: () => 'blob:url'
    }
  });
  Object.defineProperty(global, 'Blob', {
    value: class {}
  });

  // Mock document for exportData
  Object.defineProperty(global, 'document', {
    value: {
      createElement: () => ({ click: () => {}, href: '', download: '' })
    }
  });
});

beforeEach(() => {
  reactMock.__resetStates();
  localStorage.clear();
});

const renderHook = () => {
  return {
    get current() {
      // Reset index to 0 so the hook reads from the same state slots on every access
      reactMock.__setStateIndex(0);
      return useTasks();
    }
  };
};

test("importData with invalid JSON should log error", () => {
  const consoleSpy = spyOn(console, 'error').mockImplementation(() => {});
  const hook = renderHook();

  hook.current.importData("invalid-json");

  expect(consoleSpy).toHaveBeenCalled();
  expect(consoleSpy.mock.calls[0][0]).toBe('Failed to import data:');

  consoleSpy.mockRestore();
});

test("importData with valid but non-array JSON should not update tasks", () => {
  const hook = renderHook();
  const initialTasks = hook.current.tasks;

  hook.current.importData(JSON.stringify({ some: "object" }));

  expect(hook.current.tasks).toEqual(initialTasks);
});

test("importData with valid JSON array should update tasks", () => {
  const hook = renderHook();
  const newTasks = [
    {
      id: 'test-1',
      title: 'Imported Task',
      domain: 'Vida',
      impact: 1,
      urgency: 1,
      emotionalCost: 1,
      size: 'Pequena',
      tags: [],
      status: 'inbox',
      checklist: [],
      createdAt: new Date().toISOString(),
    }
  ];

  hook.current.importData(JSON.stringify(newTasks));

  expect(hook.current.tasks).toEqual(newTasks);
  expect(JSON.parse(localStorage.getItem('zen-productivity-tasks'))).toEqual(newTasks);
});
