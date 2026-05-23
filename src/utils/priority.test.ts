import { describe, it, expect } from 'bun:test';
import { getTaskIcon } from './priority';
import { Task } from '../types';

describe('getTaskIcon', () => {
  const createMockTask = (overrides: Partial<Task> = {}): Task => ({
    id: '1',
    title: 'Test Task',
    domain: 'Vida',
    impact: 1,
    urgency: 1,
    emotionalCost: 1,
    size: 'Média',
    tags: [],
    status: 'inbox',
    checklist: [],
    createdAt: new Date().toISOString(),
    ...overrides,
  });

  it('should return an empty string when no conditions are met', () => {
    const task = createMockTask();
    expect(getTaskIcon(task)).toBe('');
  });

  it('should include 💰 icon when impact is 4 or greater', () => {
    const task = createMockTask({ impact: 4 });
    expect(getTaskIcon(task)).toBe('💰');

    const task5 = createMockTask({ impact: 5 });
    expect(getTaskIcon(task5)).toBe('💰');
  });

  it('should include ⏰ icon when urgency is 4 or greater', () => {
    const task = createMockTask({ urgency: 4 });
    expect(getTaskIcon(task)).toBe('⏰');

    const task5 = createMockTask({ urgency: 5 });
    expect(getTaskIcon(task5)).toBe('⏰');
  });

  it('should include 🧠 icon when emotionalCost is 4 or greater', () => {
    const task = createMockTask({ emotionalCost: 4 });
    expect(getTaskIcon(task)).toBe('🧠');

    const task5 = createMockTask({ emotionalCost: 5 });
    expect(getTaskIcon(task5)).toBe('🧠');
  });

  it('should include ⚡ icon when tags include "RÁPIDO 5min"', () => {
    const task = createMockTask({ tags: ['RÁPIDO 5min'] });
    expect(getTaskIcon(task)).toBe('⚡');
  });

  it('should combine multiple icons separated by space', () => {
    const task = createMockTask({
      impact: 5,
      urgency: 4,
      emotionalCost: 4,
      tags: ['RÁPIDO 5min', 'EXTERNO']
    });
    expect(getTaskIcon(task)).toBe('💰 ⏰ 🧠 ⚡');
  });

  it('should handle partial combinations of icons', () => {
    const task1 = createMockTask({ impact: 4, emotionalCost: 5 });
    expect(getTaskIcon(task1)).toBe('💰 🧠');

    const task2 = createMockTask({ urgency: 5, tags: ['RÁPIDO 5min'] });
    expect(getTaskIcon(task2)).toBe('⏰ ⚡');
  });
});
