import { describe, it, expect } from 'bun:test';
import { getTaskIcon } from './priority';
import type { Task } from '../types';

// Mock factory to generate a baseline task with default values below threshold
const createMockTask = (overrides: Partial<Task> = {}): Task => ({
  id: 'test-id',
  title: 'Test Task',
  domain: 'Vida',
  impact: 1, // Below threshold
  urgency: 1, // Below threshold
  emotionalCost: 1, // Below threshold
  size: 'Pequena',
  tags: [], // No tags by default
  status: 'inbox',
  checklist: [],
  createdAt: new Date().toISOString(),
  ...overrides,
});

describe('getTaskIcon', () => {
  it('returns an empty string when no thresholds are met', () => {
    const task = createMockTask();
    expect(getTaskIcon(task)).toBe('');
  });

  it('returns 💰 when impact is >= 4', () => {
    const task = createMockTask({ impact: 4 });
    expect(getTaskIcon(task)).toBe('💰');
  });

  it('returns ⏰ when urgency is >= 4', () => {
    const task = createMockTask({ urgency: 4 });
    expect(getTaskIcon(task)).toBe('⏰');
  });

  it('returns 🧠 when emotionalCost is >= 4', () => {
    const task = createMockTask({ emotionalCost: 4 });
    expect(getTaskIcon(task)).toBe('🧠');
  });

  it('returns ⚡ when tags include RÁPIDO 5min', () => {
    const task = createMockTask({ tags: ['RÁPIDO 5min'] });
    expect(getTaskIcon(task)).toBe('⚡');
  });

  it('does not return icons for boundary values exactly 3 (below threshold)', () => {
    const task = createMockTask({ impact: 3, urgency: 3, emotionalCost: 3 });
    expect(getTaskIcon(task)).toBe('');
  });

  it('returns multiple icons separated by space when multiple conditions are met', () => {
    const task = createMockTask({
      impact: 5,
      urgency: 4,
      emotionalCost: 4,
      tags: ['RÁPIDO 5min'],
    });
    expect(getTaskIcon(task)).toBe('💰 ⏰ 🧠 ⚡');
  });

  it('returns multiple icons in correct order (impact, urgency, emotionalCost, tags)', () => {
    const task = createMockTask({ impact: 4, tags: ['RÁPIDO 5min'] });
    expect(getTaskIcon(task)).toBe('💰 ⚡');
  });
});
