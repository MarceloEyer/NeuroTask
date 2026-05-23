import { describe, expect, it } from 'bun:test';
import { getMessageTemplate } from './priority';

describe('getMessageTemplate', () => {
  it('returns template for "Cobrança"', () => {
    const result = getMessageTemplate('Cobrança');
    expect(result).toBe('Olá [nome],\n\nEspero que esteja bem. Gostaria de verificar o status de [assunto]. Podemos alinhar isso?\n\nAbraço,\nZen');
  });

  it('returns empty string for undefined', () => {
    const result = getMessageTemplate(undefined);
    expect(result).toBe('');
  });

  it('returns empty string for other values', () => {
    const result = getMessageTemplate('Conflito');
    expect(result).toBe('');

    const result2 = getMessageTemplate('Conversa difícil');
    expect(result2).toBe('');

    const result3 = getMessageTemplate('');
    expect(result3).toBe('');
  });
});
