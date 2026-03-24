import { describe, it, expect, beforeEach, afterEach, setSystemTime } from 'bun:test';
import { getDaysUntilDeadline } from './priority';

describe('getDaysUntilDeadline', () => {
  const MOCK_DATE = new Date('2024-03-24T12:00:00.000Z');

  beforeEach(() => {
    // Lock the system time to our MOCK_DATE
    setSystemTime(MOCK_DATE);
  });

  afterEach(() => {
    // Restore the system time
    setSystemTime();
  });

  it('returns null when deadline is undefined', () => {
    expect(getDaysUntilDeadline(undefined)).toBeNull();
  });

  it('returns null when deadline is an empty string', () => {
    expect(getDaysUntilDeadline('')).toBeNull();
  });

  it('returns a positive number for future deadlines', () => {
    // 5 days in the future
    const futureDate = new Date(MOCK_DATE.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString();
    expect(getDaysUntilDeadline(futureDate)).toBe(5);
  });

  it('returns a negative number for past deadlines', () => {
    // 3 days in the past
    const pastDate = new Date(MOCK_DATE.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString();
    expect(getDaysUntilDeadline(pastDate)).toBe(-3);
  });

  it('returns 0 for a deadline that is exactly today (same day, midnight)', () => {
    const todayMidnight = new Date('2024-03-24T00:00:00.000Z').toISOString();
    const result = getDaysUntilDeadline(todayMidnight);
    // Use strict equality check which treats 0 and -0 as equal
    expect(result === 0).toBe(true);
  });

  it('returns NaN for invalid date strings', () => {
    expect(getDaysUntilDeadline('not-a-date')).toBeNaN();
  });
});
