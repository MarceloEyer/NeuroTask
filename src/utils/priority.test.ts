import { describe, it, expect } from 'bun:test';
import { getTaskIcon } from './priority';
import { Task } from '../types';

describe('getTaskIcon', () => {
  const baseTask: Partial<Task> = {
    impact: 1,
    urgency: 1,
    emotionalCost: 1,
    tags: [],
  };

  it('should return empty string when no conditions are met', () => {
    expect(getTaskIcon(baseTask as Task)).toBe('');
  });

  it('should return 💰 when impact >= 4', () => {
    expect(getTaskIcon({ ...baseTask, impact: 4 } as Task)).toBe('💰');
    expect(getTaskIcon({ ...baseTask, impact: 5 } as Task)).toBe('💰');
  });

  it('should return ⏰ when urgency >= 4', () => {
    expect(getTaskIcon({ ...baseTask, urgency: 4 } as Task)).toBe('⏰');
    expect(getTaskIcon({ ...baseTask, urgency: 5 } as Task)).toBe('⏰');
  });

  it('should return 🧠 when emotionalCost >= 4', () => {
    expect(getTaskIcon({ ...baseTask, emotionalCost: 4 } as Task)).toBe('🧠');
    expect(getTaskIcon({ ...baseTask, emotionalCost: 5 } as Task)).toBe('🧠');
  });

  it('should return ⚡ when tags include RÁPIDO 5min', () => {
    expect(getTaskIcon({ ...baseTask, tags: ['RÁPIDO 5min'] } as Task)).toBe('⚡');
  });

  it('should return multiple icons separated by space', () => {
    expect(
      getTaskIcon({
        ...baseTask,
        impact: 4,
        urgency: 4,
        emotionalCost: 4,
        tags: ['RÁPIDO 5min'],
      } as Task)
    ).toBe('💰 ⏰ 🧠 ⚡');
  });

  it('should only include icons for met conditions', () => {
    expect(
      getTaskIcon({
        ...baseTask,
        impact: 4,
        emotionalCost: 4,
      } as Task)
    ).toBe('💰 🧠');
  });
});
