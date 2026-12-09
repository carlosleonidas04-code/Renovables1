// Rúbrica de las tres prácticas profesionalizantes. La nota no reemplaza el acta del instituto.

export type PracticumLevel = 'ppi' | 'ppii' | 'ppiii';

export interface RubricCriterion {
  id: string;
  label: string;
  weight: number;
}

export const PRACTICUM_RUBRICS: Record<PracticumLevel, RubricCriterion[]> = {
  ppi: [
    { id: 'safety', label: 'EPP y permiso de trabajo', weight: 0.35 },
    { id: 'measurement', label: 'Medición y registro', weight: 0.3 },
    { id: 'report', label: 'Informe breve', weight: 0.2 },
    { id: 'team', label: 'Trabajo en cuadrilla', weight: 0.15 },
  ],
  ppii: [
    { id: 'calculation', label: 'Memoria de cálculo', weight: 0.3 },
    { id: 'drawings', label: 'Planos y unifilar', weight: 0.2 },
    { id: 'safety', label: 'Matriz de riesgo de la obra', weight: 0.2 },
    { id: 'client', label: 'Acta con el comitente', weight: 0.15 },
    { id: 'report', label: 'Legajo entregable', weight: 0.15 },
  ],
  ppiii: [
    { id: 'diagnosis', label: 'Diagnóstico del caso real', weight: 0.2 },
    { id: 'engineering', label: 'Ingeniería y alternativa', weight: 0.2 },
    { id: 'legal', label: 'Marco normativo aplicable', weight: 0.15 },
    { id: 'safety', label: 'Seguridad y ambiente', weight: 0.15 },
    { id: 'economics', label: 'Economía del proyecto', weight: 0.15 },
    { id: 'defense', label: 'Defensa ante mesa', weight: 0.15 },
  ],
};

export interface PracticumResult {
  score10: number;
  passed: boolean;
  missingWeight: number;
}

export function gradePracticum(
  level: PracticumLevel,
  scores: Record<string, number>
): PracticumResult {
  const rubric = PRACTICUM_RUBRICS[level];
  let score10 = 0;
  let seen = 0;
  for (const criterion of rubric) {
    const raw = scores[criterion.id];
    const value = Number.isFinite(raw) ? Math.min(10, Math.max(0, raw)) : 0;
    score10 += value * criterion.weight;
    seen += criterion.weight;
  }
  return {
    score10,
    passed: score10 >= 7 - 1e-9,
    missingWeight: Math.max(0, 1 - seen),
  };
}
