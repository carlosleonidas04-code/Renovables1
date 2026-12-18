// Mesa de práctica en esta máquina. No es un usuario, no es el acta del instituto
// y no guarda nombre ni documento: la ficha es un número.

import { gradePracticum, PRACTICUM_RUBRICS, PracticumLevel } from './practicumEngine';

export type CampusRole = 'alumno' | 'docente';

export const TEACHER_DESK_DISCLAIMER =
  'Esto no es el acta del C.E.N.T. 18. Vive solo en este navegador.';

export const MAX_FICHAS = 8;
export const MAX_NOTE = 280;

export interface DeskFicha {
  id: string;
  level: PracticumLevel;
  scores: Record<string, number>;
  note: string;
}

const LEVELS: PracticumLevel[] = ['ppi', 'ppii', 'ppiii'];

export function emptyScores(level: PracticumLevel): Record<string, number> {
  const scores: Record<string, number> = {};
  for (const criterion of PRACTICUM_RUBRICS[level]) {
    scores[criterion.id] = 0;
  }
  return scores;
}

export function sanitizeFicha(ficha: DeskFicha): DeskFicha {
  const scores: Record<string, number> = {};
  for (const criterion of PRACTICUM_RUBRICS[ficha.level]) {
    const raw = ficha.scores[criterion.id];
    scores[criterion.id] = Number.isFinite(raw) ? Math.min(10, Math.max(0, raw)) : 0;
  }
  const id = ficha.id.trim().slice(0, 24) || 'ficha';
  return {
    id,
    level: ficha.level,
    scores,
    note: ficha.note.replace(/\s+/g, ' ').trim().slice(0, MAX_NOTE),
  };
}

export function parseFichas(raw: unknown): DeskFicha[] {
  if (!Array.isArray(raw)) return [];
  const fichas: DeskFicha[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const record = item as Record<string, unknown>;
    if (!LEVELS.includes(record.level as PracticumLevel)) continue;
    const level = record.level as PracticumLevel;
    const scores =
      record.scores && typeof record.scores === 'object'
        ? (record.scores as Record<string, number>)
        : {};
    const note = typeof record.note === 'string' ? record.note : '';
    const id = typeof record.id === 'string' ? record.id : `ficha-${fichas.length + 1}`;
    fichas.push(sanitizeFicha({ id, level, scores, note }));
    if (fichas.length >= MAX_FICHAS) break;
  }
  return fichas;
}

export function nextFicha(existing: DeskFicha[], level: PracticumLevel = 'ppi'): DeskFicha | null {
  if (existing.length >= MAX_FICHAS) return null;
  const used = new Set(existing.map((ficha) => ficha.id));
  let n = 1;
  while (used.has(`ficha-${n}`)) n += 1;
  return sanitizeFicha({
    id: `ficha-${n}`,
    level,
    scores: emptyScores(level),
    note: '',
  });
}

export function upsertFicha(fichas: DeskFicha[], next: DeskFicha): DeskFicha[] {
  const clean = sanitizeFicha(next);
  const index = fichas.findIndex((ficha) => ficha.id === clean.id);
  if (index === -1) {
    if (fichas.length >= MAX_FICHAS) return fichas;
    return [...fichas, clean];
  }
  const copy = fichas.slice();
  copy[index] = clean;
  return copy;
}

export function removeFicha(fichas: DeskFicha[], id: string): DeskFicha[] {
  return fichas.filter((ficha) => ficha.id !== id);
}

export function formatFicha(ficha: DeskFicha): string {
  const clean = sanitizeFicha(ficha);
  const result = gradePracticum(clean.level, clean.scores);
  const lines = PRACTICUM_RUBRICS[clean.level].map(
    (criterion) => `${criterion.label}: ${clean.scores[criterion.id]}`
  );
  return [
    `${clean.id} · ${clean.level.toUpperCase()}`,
    ...lines,
    `Nota ${result.score10.toFixed(2)} · ${result.passed ? 'acredita el laboratorio' : 'debajo de 7'}`,
    clean.note ? `Observación: ${clean.note}` : 'Sin observación.',
    TEACHER_DESK_DISCLAIMER,
  ].join('\n');
}

export function parseRole(raw: unknown): CampusRole {
  return raw === 'docente' ? 'docente' : 'alumno';
}
