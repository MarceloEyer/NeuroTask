export type Domain = 'Urgente/Agora' | 'DJ & Carreira' | 'Grana' | 'Vida' | 'Incubadora';

export type Size = 'Pequena' | 'Média' | 'Grande';

export type Status = 'inbox' | 'agora' | 'em_andamento' | 'recomendadas' | 'concluida' | 'adiada';

import { ALL_TAGS } from './constants';

export type Tag = (typeof ALL_TAGS)[number];

export type EmotionalType = 'Cobrança' | 'Conflito' | 'Conversa difícil' | 'Outro';

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  domain: Domain;
  impact: number; // 1-5
  urgency: number; // 1-5
  emotionalCost: number; // 1-5
  emotionalType?: EmotionalType;
  size: Size;
  deadline?: string;
  tags: Tag[];
  status: Status;
  checklist: ChecklistItem[];
  createdAt: string;
  completedAt?: string;
  deferReason?: string;
}

export interface TaskFormData {
  title: string;
  domain: Domain;
  impact: number;
  urgency: number;
  emotionalCost: number;
  emotionalType?: EmotionalType;
  size: Size;
  deadline?: string;
  tags: Tag[];
}
