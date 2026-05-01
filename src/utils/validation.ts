import { Task, Domain, Size, Status, Tag, EmotionalType, ChecklistItem } from '../types';

export const DOMAINS: Domain[] = ['Urgente/Agora', 'DJ & Carreira', 'Grana', 'Vida', 'Incubadora'];
export const SIZES: Size[] = ['Pequena', 'Média', 'Grande'];
export const STATUSES: Status[] = ['inbox', 'agora', 'em_andamento', 'recomendadas', 'concluida', 'adiada'];
export const TAGS: Tag[] = ['RÁPIDO 5min', 'FOCO 1h', 'EXTERNO'];
export const EMOTIONAL_TYPES: EmotionalType[] = ['Cobrança', 'Conflito', 'Conversa difícil', 'Outro'];

export function isValidChecklistItem(item: unknown): item is ChecklistItem {
  if (typeof item !== 'object' || item === null) return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.text === 'string' &&
    typeof candidate.completed === 'boolean'
  );
}

export function isValidTask(task: unknown): task is Task {
  if (typeof task !== 'object' || task === null) return false;

  const candidate = task as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.domain === 'string' && DOMAINS.includes(candidate.domain as Domain) &&
    typeof candidate.impact === 'number' && candidate.impact >= 1 && candidate.impact <= 5 &&
    typeof candidate.urgency === 'number' && candidate.urgency >= 1 && candidate.urgency <= 5 &&
    typeof candidate.emotionalCost === 'number' && candidate.emotionalCost >= 1 && candidate.emotionalCost <= 5 &&
    (candidate.emotionalType === undefined || (typeof candidate.emotionalType === 'string' && EMOTIONAL_TYPES.includes(candidate.emotionalType as EmotionalType))) &&
    typeof candidate.size === 'string' && SIZES.includes(candidate.size as Size) &&
    (candidate.deadline === undefined || typeof candidate.deadline === 'string') &&
    Array.isArray(candidate.tags) && candidate.tags.every((tag: unknown) => typeof tag === 'string' && TAGS.includes(tag as Tag)) &&
    typeof candidate.status === 'string' && STATUSES.includes(candidate.status as Status) &&
    Array.isArray(candidate.checklist) && candidate.checklist.every(isValidChecklistItem) &&
    typeof candidate.createdAt === 'string' &&
    (candidate.completedAt === undefined || typeof candidate.completedAt === 'string') &&
    (candidate.deferReason === undefined || typeof candidate.deferReason === 'string')
  );
}

export function isValidTaskArray(data: unknown): data is Task[] {
  return Array.isArray(data) && data.every(isValidTask);
}
