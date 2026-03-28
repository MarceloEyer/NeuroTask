import { describe, it, expect } from 'bun:test';
import { getMessageTemplate } from './priority';

describe('getMessageTemplate', () => {
  it('should return the correct template for "Cobrança"', () => {
    const expectedTemplate = 'Olá [nome],\n\nEspero que esteja bem. Gostaria de verificar o status de [assunto]. Podemos alinhar isso?\n\nAbraço,\nZen';
    expect(getMessageTemplate('Cobrança')).toBe(expectedTemplate);
  });

  it('should return an empty string for "Conflito"', () => {
    expect(getMessageTemplate('Conflito')).toBe('');
  });

  it('should return an empty string for "Conversa difícil"', () => {
    expect(getMessageTemplate('Conversa difícil')).toBe('');
  });

  it('should return an empty string for an unknown emotional type', () => {
    expect(getMessageTemplate('Unknown')).toBe('');
  });

  it('should return an empty string when no emotional type is provided (undefined)', () => {
    expect(getMessageTemplate(undefined)).toBe('');
  });

  it('should return an empty string when an empty string is provided', () => {
    expect(getMessageTemplate('')).toBe('');
  });
});
