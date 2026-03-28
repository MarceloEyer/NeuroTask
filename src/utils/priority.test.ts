import { describe, it, expect, setSystemTime, afterEach } from 'bun:test';
import { getDaysUntilDeadline } from './priority';

describe('getDaysUntilDeadline', () => {
  afterEach(() => {
    setSystemTime();
  });

  it('returns null if deadline is undefined or empty', () => {
    expect(getDaysUntilDeadline()).toBeNull();
    expect(getDaysUntilDeadline('')).toBeNull();
  });

  it('calculates correct days for a future deadline', () => {
    setSystemTime(new Date('2023-10-01T12:00:00Z'));
    // Exactly 2 days later
    expect(getDaysUntilDeadline('2023-10-03T12:00:00Z')).toBe(2);
  });

  it('calculates correct days for a past deadline', () => {
    setSystemTime(new Date('2023-10-05T12:00:00Z'));
    // 3 days ago
    expect(getDaysUntilDeadline('2023-10-02T12:00:00Z')).toBe(-3);
  });

  it('handles partial days rounding up using Math.ceil', () => {
    setSystemTime(new Date('2023-10-01T12:00:00Z'));
    // 12 hours later is 0.5 days, Math.ceil(0.5) is 1
    expect(getDaysUntilDeadline('2023-10-02T00:00:00Z')).toBe(1);

    // 12 hours before is -0.5 days, Math.ceil(-0.5) is -0 (which is 0)
    expect(getDaysUntilDeadline('2023-10-01T00:00:00Z')).toBe(-0);
  });
});
