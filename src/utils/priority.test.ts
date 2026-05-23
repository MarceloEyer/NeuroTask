import { expect, test, describe } from "bun:test";
import { suggestNextAction } from "./priority";
import { Task } from "../types";

describe("suggestNextAction", () => {
  const createMockTask = (emotionalType?: string): Task => ({
    id: "1",
    title: "Test",
    domain: "Vida",
    impact: 1,
    urgency: 1,
    emotionalCost: 1,
    size: "Pequena",
    tags: [],
    status: "inbox",
    checklist: [],
    createdAt: new Date().toISOString(),
    emotionalType: emotionalType as any,
  });

  test("returns correct action for Cobrança", () => {
    const task = createMockTask('Cobrança');
    expect(suggestNextAction(task)).toBe('Próxima ação (2 min): Rascunhar mensagem de cobrança educada');
  });

  test("returns correct action for Conflito", () => {
    const task = createMockTask('Conflito');
    expect(suggestNextAction(task)).toBe('Próxima ação (2 min): Anotar pontos principais para conversa');
  });

  test("returns correct action for Conversa difícil", () => {
    const task = createMockTask('Conversa difícil');
    expect(suggestNextAction(task)).toBe('Próxima ação (2 min): Definir objetivo da conversa');
  });

  test("returns null for unknown or undefined emotionalType", () => {
    expect(suggestNextAction(createMockTask('Outro'))).toBeNull();
    expect(suggestNextAction(createMockTask())).toBeNull();
  });
});
