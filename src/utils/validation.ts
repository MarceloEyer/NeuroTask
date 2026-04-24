import { Task, ChecklistItem, Domain, Size, Status, Tag, EmotionalType } from '../types';

const DOMAINS: Domain[] = ['Urgente/Agora', 'DJ & Carreira', 'Grana', 'Vida', 'Incubadora'];
const SIZES: Size[] = ['Pequena', 'Média', 'Grande'];
const STATUSES: Status[] = ['inbox', 'agora', 'em_andamento', 'recomendadas', 'concluida', 'adiada'];
const TAGS: Tag[] = ['RÁPIDO 5min', 'FOCO 1h', 'EXTERNO'];
const EMOTIONAL_TYPES: EmotionalType[] = ['Cobrança', 'Conflito', 'Conversa difícil', 'Outro'];

function isRecord(obj: unknown): obj is Record<string, unknown> {
  return typeof obj === 'object' && obj !== null && !Array.isArray(obj);
}

export function isValidChecklistItem(item: unknown): item is ChecklistItem {
  if (!isRecord(item)) return false;

  return (
    typeof item.id === 'string' &&
    typeof item.text === 'string' &&
    typeof item.completed === 'boolean'
  );
}

export function isValidTask(task: unknown): task is Task {
  if (!isRecord(task)) return false;

  if (typeof task.id !== 'string') return false;
  if (typeof task.title !== 'string') return false;
  if (!DOMAINS.includes(task.domain as Domain)) return false;

  if (typeof task.impact !== 'number' || isNaN(task.impact)) return false;
  if (typeof task.urgency !== 'number' || isNaN(task.urgency)) return false;
  if (typeof task.emotionalCost !== 'number' || isNaN(task.emotionalCost)) return false;

  if (task.emotionalType !== undefined && !EMOTIONAL_TYPES.includes(task.emotionalType as EmotionalType)) return false;
  if (!SIZES.includes(task.size as Size)) return false;
  if (task.deadline !== undefined && typeof task.deadline !== 'string') return false;

  if (!Array.isArray(task.tags) || !task.tags.every(tag => TAGS.includes(tag as Tag))) return false;
  if (!STATUSES.includes(task.status as Status)) return false;

  if (!Array.isArray(task.checklist) || !task.checklist.every(isValidChecklistItem)) return false;

  if (typeof task.createdAt !== 'string') return false;
  if (task.completedAt !== undefined && typeof task.completedAt !== 'string') return false;
  if (task.deferReason !== undefined && typeof task.deferReason !== 'string') return false;

  // Bound clamping to prevent pollution or invalid values
  task.impact = Math.max(1, Math.min(5, task.impact as number));
  task.urgency = Math.max(1, Math.min(5, task.urgency as number));
  task.emotionalCost = Math.max(1, Math.min(5, task.emotionalCost as number));

  return true;
}

export function isValidTaskArray(arr: unknown): arr is Task[] {
  if (!Array.isArray(arr)) return false;
  return arr.every(isValidTask);
}
