import { Task, Domain, Size, Status, Tag, EmotionalType, ChecklistItem } from '../types';

export const DOMAINS: Domain[] = ['Urgente/Agora', 'DJ & Carreira', 'Grana', 'Vida', 'Incubadora'];
export const SIZES: Size[] = ['Pequena', 'Média', 'Grande'];
export const STATUSES: Status[] = ['inbox', 'agora', 'em_andamento', 'recomendadas', 'concluida', 'adiada'];
export const TAGS: Tag[] = ['RÁPIDO 5min', 'FOCO 1h', 'EXTERNO'];
export const EMOTIONAL_TYPES: EmotionalType[] = ['Cobrança', 'Conflito', 'Conversa difícil', 'Outro'];

export function isValidChecklistItem(item: unknown): item is ChecklistItem {
  if (typeof item !== 'object' || item === null) return false;
  const i = item as Record<string, unknown>;
  return (
    typeof i.id === 'string' &&
    typeof i.text === 'string' &&
    typeof i.completed === 'boolean'
  );
}

export function isValidTask(task: unknown): task is Task {
  if (typeof task !== 'object' || task === null) return false;
  const t = task as Record<string, unknown>;

  return (
    typeof t.id === 'string' &&
    typeof t.title === 'string' &&
    DOMAINS.includes(t.domain as Domain) &&
    typeof t.impact === 'number' && t.impact >= 1 && t.impact <= 5 &&
    typeof t.urgency === 'number' && t.urgency >= 1 && t.urgency <= 5 &&
    typeof t.emotionalCost === 'number' && t.emotionalCost >= 1 && t.emotionalCost <= 5 &&
    (t.emotionalType === undefined || EMOTIONAL_TYPES.includes(t.emotionalType as EmotionalType)) &&
    SIZES.includes(t.size as Size) &&
    (t.deadline === undefined || typeof t.deadline === 'string') &&
    Array.isArray(t.tags) && t.tags.every(tag => TAGS.includes(tag)) &&
    STATUSES.includes(t.status as Status) &&
    Array.isArray(t.checklist) && t.checklist.every(isValidChecklistItem) &&
    typeof t.createdAt === 'string' &&
    (t.completedAt === undefined || typeof t.completedAt === 'string') &&
    (t.deferReason === undefined || typeof t.deferReason === 'string')
  );
}

export function isValidTaskArray(data: unknown): data is Task[] {
  return Array.isArray(data) && data.every(isValidTask);
}
