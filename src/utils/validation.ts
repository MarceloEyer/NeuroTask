import { Task, ChecklistItem, Domain, Size, Status, Tag, EmotionalType } from '../types';

export function isString(val: unknown): val is string {
  return typeof val === 'string';
}

export function isNumber(val: unknown): val is number {
  return typeof val === 'number';
}

export function isBoolean(val: unknown): val is boolean {
  return typeof val === 'boolean';
}

export function isArrayOf<T>(val: unknown, check: (item: unknown) => item is T): val is T[] {
  return Array.isArray(val) && val.every(check);
}

export function isValidDomain(val: unknown): val is Domain {
  return ['Urgente/Agora', 'DJ & Carreira', 'Grana', 'Vida', 'Incubadora'].includes(val as string);
}

export function isValidSize(val: unknown): val is Size {
  return ['Pequena', 'Média', 'Grande'].includes(val as string);
}

export function isValidStatus(val: unknown): val is Status {
  return ['inbox', 'agora', 'em_andamento', 'recomendadas', 'concluida', 'adiada'].includes(val as string);
}

export function isValidTag(val: unknown): val is Tag {
  return ['RÁPIDO 5min', 'FOCO 1h', 'EXTERNO'].includes(val as string);
}

export function isValidEmotionalType(val: unknown): val is EmotionalType {
  return ['Cobrança', 'Conflito', 'Conversa difícil', 'Outro'].includes(val as string);
}

export function isChecklistItem(val: unknown): val is ChecklistItem {
  if (typeof val !== 'object' || val === null) return false;
  const item = val as Record<string, unknown>;
  return (
    isString(item.id) &&
    isString(item.text) &&
    isBoolean(item.completed)
  );
}

export function isTask(val: unknown): val is Task {
  if (typeof val !== 'object' || val === null) return false;
  const task = val as unknown as Record<string, unknown>;

  if (!isString(task.id)) return false;
  if (!isString(task.title)) return false;
  if (!isValidDomain(task.domain)) return false;

  // Accept numbers or strings that can be parsed to numbers for impact/urgency/emotionalCost
  const impact = Number(task.impact);
  const urgency = Number(task.urgency);
  const emotionalCost = Number(task.emotionalCost);

  if (isNaN(impact) || impact < 0 || impact > 5) return false;
  if (isNaN(urgency) || urgency < 0 || urgency > 5) return false;
  if (isNaN(emotionalCost) || emotionalCost < 0 || emotionalCost > 5) return false;

  if (task.emotionalType !== undefined && !isValidEmotionalType(task.emotionalType)) return false;
  if (!isValidSize(task.size)) return false;
  if (task.deadline !== undefined && !isString(task.deadline)) return false;
  if (!isArrayOf(task.tags, isValidTag)) return false;
  if (!isValidStatus(task.status)) return false;
  if (!isArrayOf(task.checklist, isChecklistItem)) return false;
  if (!isString(task.createdAt)) return false;
  if (task.completedAt !== undefined && !isString(task.completedAt)) return false;
  if (task.deferReason !== undefined && !isString(task.deferReason)) return false;

  return true;
}

export function isValidTaskArray(val: unknown): val is Task[] {
  return isArrayOf(val, isTask);
}

export function sanitizeTask(val: unknown): Task | null {
    if (!isTask(val)) return null;
    const task = val as unknown as Record<string, unknown>;

    const sanitized: Task = {
        id: task.id as string,
        title: task.title as string,
        domain: task.domain as Domain,
        impact: Number(task.impact),
        urgency: Number(task.urgency),
        emotionalCost: Number(task.emotionalCost),
        size: task.size as Size,
        tags: task.tags as Tag[],
        status: task.status as Status,
        checklist: task.checklist as ChecklistItem[],
        createdAt: task.createdAt as string,
    };

    if (task.emotionalType !== undefined) sanitized.emotionalType = task.emotionalType as EmotionalType;
    if (task.deadline !== undefined) sanitized.deadline = task.deadline as string;
    if (task.completedAt !== undefined) sanitized.completedAt = task.completedAt as string;
    if (task.deferReason !== undefined) sanitized.deferReason = task.deferReason as string;

    return sanitized;
}

export function sanitizeTaskArray(val: unknown): Task[] {
    if (!Array.isArray(val)) return [];

    const sanitizedTasks: Task[] = [];
    for (const item of val) {
        const sanitized = sanitizeTask(item);
        if (sanitized) {
            sanitizedTasks.push(sanitized);
        }
    }
    return sanitizedTasks;
}
