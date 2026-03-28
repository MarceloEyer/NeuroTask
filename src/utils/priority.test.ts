import { describe, it, expect, beforeEach, afterEach, setSystemTime } from 'bun:test';
import {
  calculatePriority,
  getTaskIcon,
  getDaysUntilDeadline,
  shouldBreakDown,
  suggestNextAction,
  getMessageTemplate
} from './priority';
import { Task } from '../types';

describe('priority utils', () => {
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
    createdAt: new Date().toISOString()
  };

  describe('calculatePriority', () => {
    beforeEach(() => {
      // Set fixed date to 2024-01-10T12:00:00Z
      setSystemTime(new Date('2024-01-10T12:00:00Z'));
    });

    afterEach(() => {
      // Restore system time
      setSystemTime();
    });

    it('calculates base priority correctly', () => {
      // (impact 3 * 2) + urgency 3 - emotionalCost 3 = 6
      expect(calculatePriority(baseTask)).toBe(6);
    });

    it('adds +2 if domain is Grana', () => {
      const task: Task = { ...baseTask, domain: 'Grana' };
      // Base (3*2)+3-3 = 6. Domain Grana = +2. Total = 8
      expect(calculatePriority(task)).toBe(8);
    });

    it('adds +2 if deadline is within 3 days', () => {
      // 2 days from '2024-01-10T12:00:00Z' is '2024-01-12T12:00:00Z'
      const task: Task = { ...baseTask, deadline: '2024-01-12T12:00:00Z' };
      // Base 6 + 2 (deadline) = 8
      expect(calculatePriority(task)).toBe(8);
    });

    it('adds +2 if deadline is exactly 3 days away', () => {
      // 3 days from '2024-01-10T12:00:00Z' is '2024-01-13T12:00:00Z'
      const task: Task = { ...baseTask, deadline: '2024-01-13T12:00:00Z' };
      expect(calculatePriority(task)).toBe(8);
    });

    it('adds +2 if deadline is today', () => {
      const task: Task = { ...baseTask, deadline: '2024-01-10T12:00:00Z' };
      expect(calculatePriority(task)).toBe(8);
    });

    it('does not add +2 if deadline is more than 3 days away', () => {
      // 4 days from '2024-01-10T12:00:00Z' is '2024-01-14T12:00:00Z'
      const task: Task = { ...baseTask, deadline: '2024-01-14T12:00:00Z' };
      expect(calculatePriority(task)).toBe(6);
    });

    it('does not add +2 if deadline is in the past', () => {
      // 1 day in the past is '2024-01-09T12:00:00Z'
      const task: Task = { ...baseTask, deadline: '2024-01-09T12:00:00Z' };
      expect(calculatePriority(task)).toBe(6);
    });

    it('accumulates Grana and deadline modifiers', () => {
      const task: Task = {
        ...baseTask,
        domain: 'Grana',
        deadline: '2024-01-12T12:00:00Z'
      };
      // Base 6 + 2 (Grana) + 2 (deadline) = 10
      expect(calculatePriority(task)).toBe(10);
    });
  });

  describe('getTaskIcon', () => {
    it('returns empty string if no thresholds met', () => {
      const task: Task = { ...baseTask, impact: 3, urgency: 3, emotionalCost: 3, tags: [] };
      expect(getTaskIcon(task)).toBe('');
    });

    it('returns impact icon if impact >= 4', () => {
      const task: Task = { ...baseTask, impact: 4 };
      expect(getTaskIcon(task)).toBe('💰');
    });

    it('returns urgency icon if urgency >= 4', () => {
      const task: Task = { ...baseTask, urgency: 4 };
      expect(getTaskIcon(task)).toBe('⏰');
    });

    it('returns emotional cost icon if emotionalCost >= 4', () => {
      const task: Task = { ...baseTask, emotionalCost: 4 };
      expect(getTaskIcon(task)).toBe('🧠');
    });

    it('returns tag icon if has RAPIDO 5min tag', () => {
      const task: Task = { ...baseTask, tags: ['RÁPIDO 5min'] };
      expect(getTaskIcon(task)).toBe('⚡');
    });

    it('combines multiple icons', () => {
      const task: Task = {
        ...baseTask,
        impact: 5,
        urgency: 4,
        emotionalCost: 4,
        tags: ['RÁPIDO 5min']
      };
      expect(getTaskIcon(task)).toBe('💰 ⏰ 🧠 ⚡');
    });
  });

  describe('getDaysUntilDeadline', () => {
    beforeEach(() => {
      setSystemTime(new Date('2024-01-10T12:00:00Z'));
    });

    afterEach(() => {
      setSystemTime();
    });

    it('returns null if no deadline provided', () => {
      expect(getDaysUntilDeadline(undefined)).toBeNull();
    });

    it('calculates days correctly for future deadline', () => {
      expect(getDaysUntilDeadline('2024-01-12T12:00:00Z')).toBe(2);
    });

    it('calculates days correctly for past deadline', () => {
      expect(getDaysUntilDeadline('2024-01-08T12:00:00Z')).toBe(-2);
    });

    it('returns 0 for current time', () => {
      expect(getDaysUntilDeadline('2024-01-10T12:00:00Z')).toBe(0);
    });
  });

  describe('shouldBreakDown', () => {
    it('returns true for Grande size with no checklist', () => {
      const task: Task = { ...baseTask, size: 'Grande', checklist: [] };
      expect(shouldBreakDown(task)).toBe(true);
    });

    it('returns false for Grande size with checklist', () => {
      const task: Task = {
        ...baseTask,
        size: 'Grande',
        checklist: [{ id: '1', text: 'Step 1', completed: false }]
      };
      expect(shouldBreakDown(task)).toBe(false);
    });

    it('returns false for non-Grande size', () => {
      const task: Task = { ...baseTask, size: 'Média', checklist: [] };
      expect(shouldBreakDown(task)).toBe(false);
    });
  });

  describe('suggestNextAction', () => {
    it('suggests action for Cobrança', () => {
      const task: Task = { ...baseTask, emotionalType: 'Cobrança' };
      expect(suggestNextAction(task)).toBe('Próxima ação (2 min): Rascunhar mensagem de cobrança educada');
    });

    it('suggests action for Conflito', () => {
      const task: Task = { ...baseTask, emotionalType: 'Conflito' };
      expect(suggestNextAction(task)).toBe('Próxima ação (2 min): Anotar pontos principais para conversa');
    });

    it('suggests action for Conversa difícil', () => {
      const task: Task = { ...baseTask, emotionalType: 'Conversa difícil' };
      expect(suggestNextAction(task)).toBe('Próxima ação (2 min): Definir objetivo da conversa');
    });

    it('returns null for other types', () => {
      const task: Task = { ...baseTask, emotionalType: 'Outro' };
      expect(suggestNextAction(task)).toBeNull();
    });

    it('returns null if emotionalType is undefined', () => {
      const task: Task = { ...baseTask };
      expect(suggestNextAction(task)).toBeNull();
    });
  });

  describe('getMessageTemplate', () => {
    it('returns template for Cobrança', () => {
      expect(getMessageTemplate('Cobrança')).toContain('Gostaria de verificar o status de [assunto]');
    });

    it('returns empty string for other types', () => {
      expect(getMessageTemplate('Outro')).toBe('');
    });

    it('returns empty string if type is undefined', () => {
      expect(getMessageTemplate(undefined)).toBe('');
    });
  });
});
