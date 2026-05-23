import { test, expect, describe } from 'bun:test';
import { shouldBreakDown } from './priority';
import { Task } from '../../types';

describe('shouldBreakDown', () => {
  test('returns true for a large task with no checklist items', () => {
    const task = {
      size: 'Grande',
      checklist: []
    } as Task;
    expect(shouldBreakDown(task)).toBe(true);
  });

  test('returns false for a large task with checklist items', () => {
    const task = {
      size: 'Grande',
      checklist: [{ id: '1', text: 'Step 1', completed: false }]
    } as Task;
    expect(shouldBreakDown(task)).toBe(false);
  });

  test('returns false for a non-large task with no checklist items', () => {
    const mediumTask = {
      size: 'Média',
      checklist: []
    } as Task;
    expect(shouldBreakDown(mediumTask)).toBe(false);

    const smallTask = {
      size: 'Pequena',
      checklist: []
    } as Task;
    expect(shouldBreakDown(smallTask)).toBe(false);
  });
});
