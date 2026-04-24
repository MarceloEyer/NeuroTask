import { describe, it, expect } from 'bun:test';
import { isValidTask, isValidTaskArray, isValidChecklistItem } from './validation';

describe('validation utils', () => {
  const validTask = {
    id: '1',
    title: 'Test Task',
    domain: 'Vida',
    impact: 3,
    urgency: 3,
    emotionalCost: 1,
    size: 'Pequena',
    tags: ['RÁPIDO 5min'],
    status: 'inbox',
    checklist: [],
    createdAt: new Date().toISOString(),
  };

  describe('isValidChecklistItem', () => {
    it('should validate valid checklist items', () => {
      expect(isValidChecklistItem({ id: '1', text: 'item', completed: false })).toBe(true);
    });

    it('should reject invalid checklist items', () => {
      expect(isValidChecklistItem(null)).toBe(false);
      expect(isValidChecklistItem({})).toBe(false);
      expect(isValidChecklistItem({ id: 1, text: 'item', completed: false })).toBe(false);
    });
  });

  describe('isValidTask', () => {
    it('should validate valid tasks', () => {
      expect(isValidTask(validTask)).toBe(true);
    });

    it('should validate tasks with optional fields', () => {
      const taskWithOptionals = {
        ...validTask,
        emotionalType: 'Outro',
        deadline: '2023-12-31',
        completedAt: '2023-12-31',
        deferReason: 'Later',
      };
      expect(isValidTask(taskWithOptionals)).toBe(true);
    });

    it('should reject tasks with missing required fields', () => {
      const { title, ...invalidTask } = validTask;
      expect(isValidTask(invalidTask)).toBe(false);
    });

    it('should reject tasks with invalid enum values', () => {
      expect(isValidTask({ ...validTask, domain: 'Invalid' })).toBe(false);
      expect(isValidTask({ ...validTask, size: 'Huge' })).toBe(false);
      expect(isValidTask({ ...validTask, status: 'unknown' })).toBe(false);
    });

    it('should reject tasks with invalid types', () => {
      expect(isValidTask({ ...validTask, impact: '5' })).toBe(false);
      expect(isValidTask({ ...validTask, tags: 'tag' })).toBe(false);
    });
  });

  describe('isValidTaskArray', () => {
    it('should validate valid task arrays', () => {
      expect(isValidTaskArray([validTask, validTask])).toBe(true);
      expect(isValidTaskArray([])).toBe(true);
    });

    it('should reject invalid task arrays', () => {
      expect(isValidTaskArray([validTask, { ...validTask, title: 123 }])).toBe(false);
      expect(isValidTaskArray('not an array')).toBe(false);
    });
  });

  describe('localStorage integration logic', () => {
    it('should handle malformed JSON strings by catching errors (simulated)', () => {
      const malformedJson = '{"id": 1, "title": "missing closing brace"';
      let parsed;
      let errorCaught = false;
      try {
        parsed = JSON.parse(malformedJson);
      } catch (e) {
        errorCaught = true;
      }
      expect(errorCaught).toBe(true);
      expect(isValidTaskArray(parsed)).toBe(false);
    });

    it('should handle invalid data structure from parsed JSON', () => {
      const invalidData = [
        {
          id: '1',
          title: 'Missing other fields'
        }
      ];
      expect(isValidTaskArray(invalidData)).toBe(false);
    });
  });
});
