import { describe, it, expect } from 'bun:test';
import { calculatePriority } from './priority';
import { Task } from '../types';

const createMockTask = (overrides?: Partial<Task>): Task => ({
  id: 'test-id',
  title: 'Test Task',
  domain: 'Vida',
  impact: 3,
  urgency: 3,
  emotionalCost: 3,
  size: 'Média',
  tags: [],
  status: 'inbox',
  checklist: [],
  createdAt: new Date().toISOString(),
  ...overrides
});

const getRelativeDateString = (daysOffset: number) => {
  // Use exact millisecond offsets from now to avoid flakiness
  return new Date(Date.now() + daysOffset * 24 * 60 * 60 * 1000).toISOString();
};

describe('calculatePriority', () => {
  it('calculates the base priority correctly (impact * 2 + urgency - emotionalCost)', () => {
    const task = createMockTask({
      impact: 4, // 4 * 2 = 8
      urgency: 3, // 8 + 3 = 11
      emotionalCost: 2 // 11 - 2 = 9
    });
    expect(calculatePriority(task)).toBe(9);
  });

  it('adds 2 to priority if domain is Grana', () => {
    const task = createMockTask({
      domain: 'Grana',
      impact: 2, // 2 * 2 = 4
      urgency: 2, // 4 + 2 = 6
      emotionalCost: 1 // 6 - 1 = 5, + 2 (Grana) = 7
    });
    expect(calculatePriority(task)).toBe(7);
  });

  it('does not add to priority for other domains', () => {
    const task = createMockTask({
      domain: 'Vida',
      impact: 2,
      urgency: 2,
      emotionalCost: 1
    });
    expect(calculatePriority(task)).toBe(5);
  });

  describe('deadline modifier', () => {
    it('adds 2 to priority if deadline is today (0 days)', () => {
      const task = createMockTask({
        impact: 1, // 2
        urgency: 1, // +1 = 3
        emotionalCost: 1, // -1 = 2
        deadline: getRelativeDateString(0) // +2 = 4
      });
      expect(calculatePriority(task)).toBe(4);
    });

    it('adds 2 to priority if deadline is within 3 days', () => {
      const task = createMockTask({
        impact: 1,
        urgency: 1,
        emotionalCost: 1,
        deadline: getRelativeDateString(2) // 2 days away
      });
      expect(calculatePriority(task)).toBe(4);
    });

    it('adds 2 to priority if deadline is exactly 3 days away', () => {
      const task = createMockTask({
        impact: 1,
        urgency: 1,
        emotionalCost: 1,
        deadline: getRelativeDateString(3)
      });
      expect(calculatePriority(task)).toBe(4);
    });

    it('does not add to priority if deadline is more than 3 days away', () => {
      const task = createMockTask({
        impact: 1,
        urgency: 1,
        emotionalCost: 1,
        deadline: getRelativeDateString(4) // 4 days away
      });
      expect(calculatePriority(task)).toBe(2);
    });

    it('does not add to priority if deadline is in the past', () => {
      const task = createMockTask({
        impact: 1,
        urgency: 1,
        emotionalCost: 1,
        deadline: getRelativeDateString(-2) // 2 days ago
      });
      expect(calculatePriority(task)).toBe(2);
    });
  });

  it('combines domain and deadline modifiers', () => {
    const task = createMockTask({
      domain: 'Grana',
      impact: 3, // 3 * 2 = 6
      urgency: 3, // 6 + 3 = 9
      emotionalCost: 2, // 9 - 2 = 7
      deadline: getRelativeDateString(1) // +2 (Grana) +2 (Deadline) = 11
    });
    expect(calculatePriority(task)).toBe(11);
  });
});
