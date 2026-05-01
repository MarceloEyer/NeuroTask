import { describe, expect, it } from 'bun:test';
import { isValidTask, isValidTaskArray } from './validation';
import { Task } from '../types';

describe('Validation Utility', () => {
  const validTask: Task = {
    id: '1',
    title: 'Valid Task',
    domain: 'Vida',
    impact: 3,
    urgency: 3,
    emotionalCost: 1,
    size: 'Pequena',
    status: 'inbox',
    tags: ['RÁPIDO 5min'],
    checklist: [],
    createdAt: new Date().toISOString(),
  };

  describe('isValidTask', () => {
    it('should return true for a valid task', () => {
      expect(isValidTask(validTask)).toBe(true);
    });

    it('should return false for null or non-objects', () => {
      expect(isValidTask(null)).toBe(false);
      expect(isValidTask(undefined)).toBe(false);
      expect(isValidTask(123)).toBe(false);
      expect(isValidTask('string')).toBe(false);
    });

    it('should return false if required fields are missing', () => {
      const { title, ...invalidTask } = validTask;
      expect(isValidTask(invalidTask)).toBe(false);
    });

    it('should return false if field types are incorrect', () => {
      const invalidTask = { ...validTask, impact: '5' };
      expect(isValidTask(invalidTask)).toBe(false);
    });

    it('should return false if domain is invalid', () => {
      const invalidTask = { ...validTask, domain: 'Invalid Domain' };
      expect(isValidTask(invalidTask)).toBe(false);
    });

    it('should return false if impact is out of range', () => {
      const invalidTask = { ...validTask, impact: 6 };
      expect(isValidTask(invalidTask)).toBe(false);
    });

    it('should return false if emotionalType is invalid', () => {
      const invalidTask = { ...validTask, emotionalType: 'Invalid Type' };
      expect(isValidTask(invalidTask)).toBe(false);
    });

    it('should return false if tags contain invalid values', () => {
      const invalidTask = { ...validTask, tags: ['INVALID_TAG'] };
      expect(isValidTask(invalidTask)).toBe(false);
    });

    it('should return false if checklist item is invalid', () => {
      const invalidTask = {
        ...validTask,
        checklist: [{ id: '1', text: 'Item', completed: 'yes' }],
      };
      expect(isValidTask(invalidTask)).toBe(false);
    });
  });

  describe('isValidTaskArray', () => {
    it('should return true for a valid task array', () => {
      expect(isValidTaskArray([validTask])).toBe(true);
      expect(isValidTaskArray([])).toBe(true);
    });

    it('should return false if any task in the array is invalid', () => {
      const invalidTask = { ...validTask, impact: 10 };
      expect(isValidTaskArray([validTask, invalidTask])).toBe(false);
    });

    it('should return false if input is not an array', () => {
      expect(isValidTaskArray(validTask)).toBe(false);
    });
  });
});
