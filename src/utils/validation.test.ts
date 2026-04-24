import { describe, expect, it } from 'bun:test';
import { isValidTask, isValidTaskArray, isValidChecklistItem } from './validation';

describe('Validation Utils', () => {
  describe('isValidChecklistItem', () => {
    it('returns true for a valid checklist item', () => {
      const item = { id: '1', text: 'Do it', completed: false };
      expect(isValidChecklistItem(item)).toBe(true);
    });

    it('returns false for an invalid item', () => {
      expect(isValidChecklistItem(null)).toBe(false);
      expect(isValidChecklistItem({})).toBe(false);
      expect(isValidChecklistItem({ id: '1', text: 'Do it' })).toBe(false); // missing completed
    });
  });

  describe('isValidTask', () => {
    const validTask = {
      id: '1',
      title: 'Task 1',
      domain: 'Grana',
      impact: 3,
      urgency: 4,
      emotionalCost: 2,
      size: 'Pequena',
      tags: [],
      status: 'inbox',
      checklist: [],
      createdAt: new Date().toISOString(),
    };

    it('returns true for a valid task', () => {
      expect(isValidTask(validTask)).toBe(true);
    });

    it('clamps bound values (impact, urgency, emotionalCost)', () => {
      const task = { ...validTask, impact: 10, urgency: -5, emotionalCost: 0 };
      expect(isValidTask(task)).toBe(true);
      expect(task.impact).toBe(5);
      expect(task.urgency).toBe(1);
      expect(task.emotionalCost).toBe(1);
    });

    it('returns false for missing or invalid core fields', () => {
      expect(isValidTask(null)).toBe(false);
      expect(isValidTask({ ...validTask, id: undefined })).toBe(false);
      expect(isValidTask({ ...validTask, domain: 'InvalidDomain' })).toBe(false);
      expect(isValidTask({ ...validTask, size: 'Gigante' })).toBe(false);
      expect(isValidTask({ ...validTask, status: 'unknown_status' })).toBe(false);
    });

    it('returns false for invalid tags or checklist', () => {
      expect(isValidTask({ ...validTask, tags: ['INVALID TAG'] })).toBe(false);
      expect(isValidTask({ ...validTask, checklist: [{ id: '1' }] })).toBe(false); // invalid checklist item
    });
  });

  describe('isValidTaskArray', () => {
    const validTask = {
      id: '1',
      title: 'Task 1',
      domain: 'Grana',
      impact: 3,
      urgency: 4,
      emotionalCost: 2,
      size: 'Pequena',
      tags: [],
      status: 'inbox',
      checklist: [],
      createdAt: new Date().toISOString(),
    };

    it('returns true for a valid array of tasks', () => {
      expect(isValidTaskArray([validTask])).toBe(true);
      expect(isValidTaskArray([])).toBe(true);
    });

    it('returns false for non-arrays or arrays with invalid tasks', () => {
      expect(isValidTaskArray(null)).toBe(false);
      expect(isValidTaskArray({})).toBe(false);
      expect(isValidTaskArray([validTask, {}])).toBe(false);
    });
  });
});
