import { Task } from '../types';

const deadlineCache = new Map<string, number>();

export function calculatePriority(task: Task, now: number = Date.now()): number {
  let priority = (task.impact * 2) + task.urgency - task.emotionalCost;

  if (task.domain === 'Grana') {
    priority += 2;
  }

  if (task.deadline) {
    let deadlineTime = deadlineCache.get(task.deadline);
    if (deadlineTime === undefined) {
      deadlineTime = new Date(task.deadline).getTime();
      deadlineCache.set(task.deadline, deadlineTime);
    }

    const daysUntilDeadline = Math.ceil(
      (deadlineTime - now) / (1000 * 60 * 60 * 24)
    );
    if (daysUntilDeadline <= 3 && daysUntilDeadline >= 0) {
      priority += 2;
    }
  }

  return priority;
}

export function getTaskIcon(task: Task): string {
  const icons: string[] = [];

  if (task.impact >= 4) icons.push('💰');
  if (task.urgency >= 4) icons.push('⏰');
  if (task.emotionalCost >= 4) icons.push('🧠');
  if (task.tags.includes('RÁPIDO 5min')) icons.push('⚡');

  return icons.join(' ');
}

export function getDaysUntilDeadline(deadline?: string, now: number = Date.now()): number | null {
  if (!deadline) return null;

  let deadlineTime = deadlineCache.get(deadline);
  if (deadlineTime === undefined) {
    deadlineTime = new Date(deadline).getTime();
    deadlineCache.set(deadline, deadlineTime);
  }

  return Math.ceil((deadlineTime - now) / (1000 * 60 * 60 * 24));
}

export function shouldBreakDown(task: Task): boolean {
  return task.size === 'Grande' && task.checklist.length === 0;
}

export function suggestNextAction(task: Task): string | null {
  if (task.emotionalType === 'Cobrança') {
    return 'Próxima ação (2 min): Rascunhar mensagem de cobrança educada';
  }
  if (task.emotionalType === 'Conflito') {
    return 'Próxima ação (2 min): Anotar pontos principais para conversa';
  }
  if (task.emotionalType === 'Conversa difícil') {
    return 'Próxima ação (2 min): Definir objetivo da conversa';
  }
  return null;
}

export function getMessageTemplate(emotionalType?: string): string {
  if (emotionalType === 'Cobrança') {
    return 'Olá [nome],\n\nEspero que esteja bem. Gostaria de verificar o status de [assunto]. Podemos alinhar isso?\n\nAbraço,\nZen';
  }
  return '';
}
