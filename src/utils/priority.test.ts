import { describe, expect, it } from 'bun:test';
import { suggestNextAction } from './priority';
import { Task } from '../types';

describe('suggestNextAction', () => {
  it('should return correct action for Cobrança', () => {
    const task = { emotionalType: 'Cobrança' } as Task;
    expect(suggestNextAction(task)).toBe('Próxima ação (2 min): Rascunhar mensagem de cobrança educada');
  });

  it('should return correct action for Conflito', () => {
    const task = { emotionalType: 'Conflito' } as Task;
    expect(suggestNextAction(task)).toBe('Próxima ação (2 min): Anotar pontos principais para conversa');
  });

  it('should return correct action for Conversa difícil', () => {
    const task = { emotionalType: 'Conversa difícil' } as Task;
    expect(suggestNextAction(task)).toBe('Próxima ação (2 min): Definir objetivo da conversa');
  });

  it('should return null for Outro', () => {
    const task = { emotionalType: 'Outro' } as Task;
    expect(suggestNextAction(task)).toBeNull();
  });

  it('should return null for undefined emotionalType', () => {
    const task = { emotionalType: undefined } as Task;
    expect(suggestNextAction(task)).toBeNull();
  });
});
