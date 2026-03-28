import { expect, test, describe } from "bun:test";
import { suggestNextAction } from "./priority";
import { Task } from "../types";

describe("suggestNextAction", () => {
  test("returns specific action for 'Cobrança'", () => {
    const mockTask: Partial<Task> = {
      emotionalType: "Cobrança",
    };
    expect(suggestNextAction(mockTask as Task)).toBe(
      "Próxima ação (2 min): Rascunhar mensagem de cobrança educada"
    );
  });

  test("returns specific action for 'Conflito'", () => {
    const mockTask: Partial<Task> = {
      emotionalType: "Conflito",
    };
    expect(suggestNextAction(mockTask as Task)).toBe(
      "Próxima ação (2 min): Anotar pontos principais para conversa"
    );
  });

  test("returns specific action for 'Conversa difícil'", () => {
    const mockTask: Partial<Task> = {
      emotionalType: "Conversa difícil",
    };
    expect(suggestNextAction(mockTask as Task)).toBe(
      "Próxima ação (2 min): Definir objetivo da conversa"
    );
  });

  test("returns null for unsupported emotionalType", () => {
    const mockTask: Partial<Task> = {
      emotionalType: "Outro",
    };
    expect(suggestNextAction(mockTask as Task)).toBeNull();
  });

  test("returns null for undefined emotionalType", () => {
    const mockTask: Partial<Task> = {};
    expect(suggestNextAction(mockTask as Task)).toBeNull();
  });
});
