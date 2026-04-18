import { describe, it, expect, beforeEach, afterEach, spyOn } from 'bun:test';
import {
  calculatePriority,
  getTaskIcon,
  getDaysUntilDeadline,
  shouldBreakDown,
  suggestNextAction,
  getMessageTemplate
} from './priority';
import { Task } from '../types';

describe('priority utilities', () => {
  const MOCK_NOW = new Date('2024-01-01T12:00:00Z').getTime();
  let dateNowSpy: any;

  beforeEach(() => {
    dateNowSpy = spyOn(Date, 'now').mockReturnValue(MOCK_NOW);
  });

  afterEach(() => {
    dateNowSpy.mockRestore();
  });

  describe('getDaysUntilDeadline', () => {
    it('returns null for undefined or empty string', () => {
      expect(getDaysUntilDeadline(undefined)).toBeNull();
      expect(getDaysUntilDeadline('')).toBeNull();
    });

    it('returns positive integers for future dates', () => {
      // 2024-01-02T12:00:00Z is exactly 1 day ahead of MOCK_NOW
      expect(getDaysUntilDeadline('2024-01-02T12:00:00Z')).toBe(1);
      // 2024-01-04T12:00:00Z is exactly 3 days ahead of MOCK_NOW
      expect(getDaysUntilDeadline('2024-01-04T12:00:00Z')).toBe(3);
    });

    it('returns 0 for the exact same time', () => {
      expect(getDaysUntilDeadline('2024-01-01T12:00:00Z')).toBe(0);
    });

    it('returns negative integers or -0 for past dates', () => {
      // 1 second ago
      const oneSecondAgo = new Date(MOCK_NOW - 1000).toISOString();
      // Math.ceil((past - now) / day) will be -0 if difference is very small but negative
      expect(getDaysUntilDeadline(oneSecondAgo)).toBe(-0);

      // 2023-12-31T12:00:00Z is 1 day ago
      expect(getDaysUntilDeadline('2023-12-31T12:00:00Z')).toBe(-1);
    });

    it('returns NaN for invalid date strings', () => {
      expect(getDaysUntilDeadline('not-a-date')).toBeNaN();
    });
  });

  describe('calculatePriority', () => {
    const baseTask: Task = {
      id: '1',
      title: 'Test Task',
      domain: 'Vida',
      impact: 3,
      urgency: 3,
      emotionalCost: 3,
      size: 'Média',
      tags: [],
      status: 'inbox',
      checklist: [],
      createdAt: new Date(MOCK_NOW).toISOString(),
    };

    it('calculates base priority using formula (impact * 2) + urgency - emotionalCost', () => {
      // (3 * 2) + 3 - 3 = 6
      expect(calculatePriority(baseTask)).toBe(6);
    });

    it('adds +2 bonus for Grana domain', () => {
      const granaTask = { ...baseTask, domain: 'Grana' as const };
      // ((3 * 2) + 3 - 3) + 2 = 8
      expect(calculatePriority(granaTask)).toBe(8);
    });

    it('adds +2 bonus for deadlines within 3 days', () => {
      const deadlineTask = {
        ...baseTask,
        deadline: '2024-01-04T12:00:00Z' // Exactly 3 days away
      };
      // ((3 * 2) + 3 - 3) + 2 = 8
      expect(calculatePriority(deadlineTask)).toBe(8);
    });

    it('does not add bonus for deadlines more than 3 days away', () => {
      const farDeadlineTask = {
        ...baseTask,
        deadline: '2024-01-05T12:00:00Z' // 4 days away
      };
      // (3 * 2) + 3 - 3 = 6
      expect(calculatePriority(farDeadlineTask)).toBe(6);
    });

    it('combines domain and deadline bonuses', () => {
      const combinedTask = {
        ...baseTask,
        domain: 'Grana' as const,
        deadline: '2024-01-02T12:00:00Z' // 1 day away
      };
      // ((3 * 2) + 3 - 3) + 2 (grana) + 2 (deadline) = 10
      expect(calculatePriority(combinedTask)).toBe(10);
    });
  });

  describe('getTaskIcon', () => {
    const baseTask: Task = {
      id: '1',
      title: 'Icon Task',
      domain: 'Vida',
      impact: 1,
      urgency: 1,
      emotionalCost: 1,
      size: 'Pequena',
      tags: [],
      status: 'inbox',
      checklist: [],
      createdAt: new Date(MOCK_NOW).toISOString(),
    };

    it('returns empty string when no thresholds are met', () => {
      expect(getTaskIcon(baseTask)).toBe('');
    });

    it('includes 💰 when impact >= 4', () => {
      expect(getTaskIcon({ ...baseTask, impact: 4 })).toBe('💰');
      expect(getTaskIcon({ ...baseTask, impact: 5 })).toBe('💰');
    });

    it('includes ⏰ when urgency >= 4', () => {
      expect(getTaskIcon({ ...baseTask, urgency: 4 })).toBe('⏰');
    });

    it('includes 🧠 when emotionalCost >= 4', () => {
      expect(getTaskIcon({ ...baseTask, emotionalCost: 4 })).toBe('🧠');
    });

    it('includes ⚡ when tags include RÁPIDO 5min', () => {
      expect(getTaskIcon({ ...baseTask, tags: ['RÁPIDO 5min'] })).toBe('⚡');
    });

    it('joins multiple icons with spaces', () => {
      const allTask = {
        ...baseTask,
        impact: 4,
        urgency: 4,
        emotionalCost: 4,
        tags: ['RÁPIDO 5min' as any]
      };
      expect(getTaskIcon(allTask)).toBe('💰 ⏰ 🧠 ⚡');
    });
  });

  describe('shouldBreakDown', () => {
    const baseTask: Task = {
      id: '1',
      title: 'Breakdown Task',
      domain: 'Vida',
      impact: 1,
      urgency: 1,
      emotionalCost: 1,
      size: 'Pequena',
      tags: [],
      status: 'inbox',
      checklist: [],
      createdAt: new Date(MOCK_NOW).toISOString(),
    };

    it('returns true for Grande size and empty checklist', () => {
      expect(shouldBreakDown({ ...baseTask, size: 'Grande', checklist: [] })).toBe(true);
    });

    it('returns false when size is not Grande', () => {
      expect(shouldBreakDown({ ...baseTask, size: 'Média', checklist: [] })).toBe(false);
      expect(shouldBreakDown({ ...baseTask, size: 'Pequena', checklist: [] })).toBe(false);
    });

    it('returns false when checklist is not empty', () => {
      expect(shouldBreakDown({
        ...baseTask,
        size: 'Grande',
        checklist: [{ id: '1', text: 'Item', completed: false }]
      })).toBe(false);
    });
  });

  describe('suggestNextAction', () => {
    const baseTask: Task = {
      id: '1',
      title: 'Action Task',
      domain: 'Vida',
      impact: 1,
      urgency: 1,
      emotionalCost: 1,
      size: 'Pequena',
      tags: [],
      status: 'inbox',
      checklist: [],
      createdAt: new Date(MOCK_NOW).toISOString(),
    };

    it('returns specific actions for known emotionalTypes', () => {
      expect(suggestNextAction({ ...baseTask, emotionalType: 'Cobrança' }))
        .toBe('Próxima ação (2 min): Rascunhar mensagem de cobrança educada');
      expect(suggestNextAction({ ...baseTask, emotionalType: 'Conflito' }))
        .toBe('Próxima ação (2 min): Anotar pontos principais para conversa');
      expect(suggestNextAction({ ...baseTask, emotionalType: 'Conversa difícil' }))
        .toBe('Próxima ação (2 min): Definir objetivo da conversa');
    });

    it('returns null for other emotionalTypes or undefined', () => {
      expect(suggestNextAction({ ...baseTask, emotionalType: 'Outro' })).toBeNull();
      expect(suggestNextAction(baseTask)).toBeNull();
    });
  });

  describe('getMessageTemplate', () => {
    it('returns template for Cobrança', () => {
      expect(getMessageTemplate('Cobrança')).toContain('Olá [nome]');
      expect(getMessageTemplate('Cobrança')).toContain('Gostaria de verificar o status');
    });

    it('returns empty string for other values', () => {
      expect(getMessageTemplate('Conflito')).toBe('');
      expect(getMessageTemplate(undefined)).toBe('');
    });
  });
});
