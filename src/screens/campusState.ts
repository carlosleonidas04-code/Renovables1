import { SUBJECTS, SubjectRecord } from '../data/curriculumData';
import { MomentMap, StatusMap, StudyMoment, SubjectStatus } from '../utils/studyPath';

export const CAMPUS_KEYS = {
  statuses: 'cent18_subject_status',
  moments: 'cent18_study_moments',
  aportes: 'cent18_integrador_aportes',
  quiz: 'cent18_quiz_results',
} as const;

export interface QuizResult {
  correct: number;
  total: number;
  at: string;
}

export interface CampusData {
  statuses: StatusMap;
  moments: MomentMap;
  aportes: Record<string, string>;
  quiz: Record<string, QuizResult>;
}

export interface CampusActions {
  setStatus: (id: string, status: SubjectStatus) => void;
  toggleMoment: (id: string, moment: StudyMoment) => void;
  setAporte: (id: string, text: string) => void;
  saveQuiz: (id: string, result: QuizResult) => void;
}

export interface CampusProps {
  data: CampusData;
  actions: CampusActions;
}

const BY_ID = new Map(SUBJECTS.map((s) => [s.id, s]));

export function subjectById(id: string): SubjectRecord | undefined {
  return BY_ID.get(id);
}

export function parseStringMap(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) if (typeof v === 'string') out[k] = v.slice(0, 4000);
  return out;
}

export function parseQuizMap(raw: unknown): Record<string, QuizResult> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: Record<string, QuizResult> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const r = v as Partial<QuizResult> | null;
    if (r && Number.isFinite(r.correct) && Number.isFinite(r.total) && typeof r.at === 'string') {
      out[k] = { correct: Number(r.correct), total: Number(r.total), at: r.at };
    }
  }
  return out;
}

/** Fecha local en formato corto, sin pasar por UTC. */
export function todayLabel(d = new Date()): string {
  return d.toLocaleDateString('es-AR', { day: 'numeric', month: 'short', year: 'numeric' });
}
