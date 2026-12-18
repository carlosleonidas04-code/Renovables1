// Ruta de estudio del campus. Lógica pura: qué puede cursar el alumno,
// en qué momento de cada materia está y qué le conviene hacer ahora.
// Regla por defecto: para cursar alcanza con las correlativas regularizadas.
// Si el C.E.N.T. 18 pide aprobadas, se pasa rule = 'aprobada'.

export type SubjectStatus = 'pendiente' | 'cursando' | 'regularizada' | 'aprobada';
export type StudyMoment = 'entender' | 'practicar' | 'comprobar' | 'aplicar';
export type CursadaRule = 'regularizada' | 'aprobada';

export const SUBJECT_STATUSES: SubjectStatus[] = ['pendiente', 'cursando', 'regularizada', 'aprobada'];
export const STUDY_MOMENTS: StudyMoment[] = ['entender', 'practicar', 'comprobar', 'aplicar'];

export const STATUS_LABEL: Record<SubjectStatus, string> = {
  pendiente: 'Pendiente',
  cursando: 'Cursando',
  regularizada: 'Regularizada',
  aprobada: 'Aprobada',
};

export const MOMENT_LABEL: Record<StudyMoment, string> = {
  entender: 'Entender',
  practicar: 'Practicar',
  comprobar: 'Comprobar',
  aplicar: 'Aplicar',
};

export interface PathSubject {
  id: string;
  name: string;
  year: 1 | 2 | 3;
  prerequisites: string[];
}

export type StatusMap = Record<string, SubjectStatus>;
export type MomentMap = Record<string, StudyMoment[]>;

const RANK: Record<SubjectStatus, number> = { pendiente: 0, cursando: 1, regularizada: 2, aprobada: 3 };

export function statusOf(statuses: StatusMap, id: string): SubjectStatus {
  const value = statuses[id];
  return value && value in RANK ? value : 'pendiente';
}

export function meets(status: SubjectStatus, rule: CursadaRule): boolean {
  return RANK[status] >= RANK[rule];
}

export interface Availability {
  available: boolean;
  missing: string[];
}

export function availability(
  subject: PathSubject,
  statuses: StatusMap,
  rule: CursadaRule = 'regularizada'
): Availability {
  const missing = subject.prerequisites.filter((id) => !meets(statusOf(statuses, id), rule));
  return { available: missing.length === 0, missing };
}

export function momentsDone(moments: MomentMap, id: string): StudyMoment[] {
  const list = moments[id];
  if (!Array.isArray(list)) return [];
  return STUDY_MOMENTS.filter((m) => list.includes(m));
}

export function nextMoment(moments: MomentMap, id: string): StudyMoment | null {
  const done = momentsDone(moments, id);
  return STUDY_MOMENTS.find((m) => !done.includes(m)) ?? null;
}

export function toggleMoment(moments: MomentMap, id: string, moment: StudyMoment): MomentMap {
  const done = momentsDone(moments, id);
  const next = done.includes(moment) ? done.filter((m) => m !== moment) : [...done, moment];
  return { ...moments, [id]: STUDY_MOMENTS.filter((m) => next.includes(m)) };
}

export interface NextAction {
  subjectId: string;
  kind: 'continuar' | 'empezar';
  moment: StudyMoment;
}

/** Lo que conviene hacer ahora: primero seguir lo que se cursa, después abrir lo disponible del año más bajo. */
export function nextActions(
  subjects: PathSubject[],
  statuses: StatusMap,
  moments: MomentMap,
  limit = 3,
  rule: CursadaRule = 'regularizada'
): NextAction[] {
  const actions: NextAction[] = [];
  for (const s of subjects) {
    if (statusOf(statuses, s.id) !== 'cursando') continue;
    const m = nextMoment(moments, s.id);
    if (m) actions.push({ subjectId: s.id, kind: 'continuar', moment: m });
  }
  const open = subjects
    .filter((s) => statusOf(statuses, s.id) === 'pendiente' && availability(s, statuses, rule).available)
    .sort((a, b) => a.year - b.year);
  for (const s of open) {
    actions.push({ subjectId: s.id, kind: 'empezar', moment: nextMoment(moments, s.id) ?? 'entender' });
  }
  return actions.slice(0, Math.max(0, limit));
}

export interface YearSummary {
  year: 1 | 2 | 3;
  total: number;
  byStatus: Record<SubjectStatus, number>;
  /** Avance ponderado: aprobada 1, regularizada 0,75, cursando según momentos hechos (hasta 0,5). */
  progress: number;
}

export function yearSummary(
  subjects: PathSubject[],
  year: 1 | 2 | 3,
  statuses: StatusMap,
  moments: MomentMap
): YearSummary {
  const list = subjects.filter((s) => s.year === year);
  const byStatus: Record<SubjectStatus, number> = { pendiente: 0, cursando: 0, regularizada: 0, aprobada: 0 };
  let points = 0;
  for (const s of list) {
    const st = statusOf(statuses, s.id);
    byStatus[st] += 1;
    if (st === 'aprobada') points += 1;
    else if (st === 'regularizada') points += 0.75;
    else points += (momentsDone(moments, s.id).length / STUDY_MOMENTS.length) * 0.5;
  }
  return { year, total: list.length, byStatus, progress: list.length ? points / list.length : 0 };
}

/** Año que el alumno está transitando: el más bajo con materias sin regularizar. */
export function currentYear(subjects: PathSubject[], statuses: StatusMap): 1 | 2 | 3 {
  for (const y of [1, 2, 3] as const) {
    if (subjects.some((s) => s.year === y && !meets(statusOf(statuses, s.id), 'regularizada'))) return y;
  }
  return 3;
}

/** Mezcla estable por semilla: las opciones de un quiz no quedan siempre en la misma letra. */
export function seededOrder(length: number, seed: string): number[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const order = Array.from({ length }, (_, i) => i);
  for (let i = length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    const j = h % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export function parseStatusMap(raw: unknown): StatusMap {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: StatusMap = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v === 'string' && (SUBJECT_STATUSES as string[]).includes(v)) out[k] = v as SubjectStatus;
  }
  return out;
}

export function parseMomentMap(raw: unknown): MomentMap {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: MomentMap = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (Array.isArray(v)) out[k] = STUDY_MOMENTS.filter((m) => v.includes(m));
  }
  return out;
}
