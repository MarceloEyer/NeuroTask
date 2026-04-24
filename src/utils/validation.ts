import { Task, Domain, Size, Status, Tag, EmotionalType, ChecklistItem } from '../types';

const DOMAINS: Domain[] = ['Urgente/Agora', 'DJ & Carreira', 'Grana', 'Vida', 'Incubadora'];
const SIZES: Size[] = ['Pequena', 'Média', 'Grande'];
const STATUSES: Status[] = ['inbox', 'agora', 'em_andamento', 'recomendadas', 'concluida', 'adiada'];
const TAGS: Tag[] = ['RÁPIDO 5min', 'FOCO 1h', 'EXTERNO'];
const EMOTIONAL_TYPES: EmotionalType[] = ['Cobrança', 'Conflito', 'Conversa difícil', 'Outro'];

export function isValidChecklistItem(item: unknown): item is ChecklistItem {
  if (!item || typeof item !== 'object') return false;
  const i = item as Record<string, unknown>;
  return (
    typeof i.id === 'string' &&
    typeof i.text === 'string' &&
    typeof i.completed === 'boolean'
  );
}

export function isValidTask(task: unknown): task is Task {
  if (!task || typeof task !== 'object') return false;
  const t = task as Record<string, unknown>;

  const hasRequiredFields =
    typeof t.id === 'string' &&
    typeof t.title === 'string' &&
    DOMAINS.includes(t.domain as Domain) &&
    typeof t.impact === 'number' &&
    typeof t.urgency === 'number' &&
    typeof t.emotionalCost === 'number' &&
    SIZES.includes(t.size as Size) &&
    STATUSES.includes(t.status as Status) &&
    Array.isArray(t.tags) &&
    Array.isArray(t.checklist) &&
    typeof t.createdAt === 'string';

  if (!hasRequiredFields) return false;

  const tagsAreValid = (t.tags as unknown[]).every((tag) => TAGS.includes(tag as Tag));
  const checklistIsValid = (t.checklist as unknown[]).every(isValidChecklistItem);

  const optionalFieldsValid =
    (t.emotionalType === undefined || t.emotionalType === null || EMOTIONAL_TYPES.includes(t.emotionalType as EmotionalType)) &&
    (t.deadline === undefined || t.deadline === null || typeof t.deadline === 'string') &&
    (t.completedAt === undefined || t.completedAt === null || typeof t.completedAt === 'string') &&
    (t.deferReason === undefined || t.deferReason === null || typeof t.deferReason === 'string');

  return tagsAreValid && checklistIsValid && optionalFieldsValid;
}

export function isValidTaskArray(data: unknown): data is Task[] {
  return Array.isArray(data) && data.every(isValidTask);
}
