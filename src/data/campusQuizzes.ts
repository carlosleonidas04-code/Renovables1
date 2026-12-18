// Quizzes de cátedra con una sola forma, para el momento "Comprobar" de cada materia.
// Los datos vienen de cada *BookData.ts sin copiarlos: solo se normalizan los nombres de campo.

import { BESS_QUIZ } from './bessBookData';
import { BIOMASS_QUIZ } from './biomassBookData';
import { QuizQuestion } from './catedraTypes';
import { LabAnchor } from './curriculumData';
import { DOMOTICS_QUIZ } from './domoticsBookData';
import { ELECTROTECNIA_QUIZ } from './electrotecniaBookData';
import { URE_MASTERY_QUIZ } from './energyAuditBookData';
import { INSTALLATIONS_QUIZ } from './installationsBookData';
import { LEGAL_QUIZ } from './legalFrameworkBookData';
import { PRACTICUM_QUIZ } from './practicumBookData';
import { SAFETY_QUIZ } from './safetyBookData';
import { SOLAR_MANUAL_QUIZ } from './solarManualBookData';
import { DRAWING_MASTERY_QUIZ } from './technicalDrawingBookData';
import { THERMAL_QUIZ } from './thermalBookData';
import { WIND_MASTERY_QUIZ } from './windManualBookData';

interface LooseQuiz {
  id: string;
  question?: string;
  prompt?: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
  why?: string;
}

const norm = (list: LooseQuiz[]): QuizQuestion[] =>
  list.map((q) => ({
    id: q.id,
    prompt: q.prompt ?? q.question ?? '',
    options: q.options,
    correctIndex: q.correctIndex,
    why: q.why ?? q.explanation ?? '',
  }));

export const CAMPUS_QUIZZES: Record<LabAnchor, QuizQuestion[]> = {
  ohm: norm(ELECTROTECNIA_QUIZ),
  pv: norm(SOLAR_MANUAL_QUIZ),
  thermal: norm(THERMAL_QUIZ),
  'wind-hydro': norm(WIND_MASTERY_QUIZ),
  drawing: norm(DRAWING_MASTERY_QUIZ),
  'ure-audit': norm(URE_MASTERY_QUIZ),
  bess: norm(BESS_QUIZ),
  biomass: norm(BIOMASS_QUIZ),
  installations: norm(INSTALLATIONS_QUIZ),
  legal: norm(LEGAL_QUIZ),
  domotics: norm(DOMOTICS_QUIZ),
  safety: norm(SAFETY_QUIZ),
  practicum: norm(PRACTICUM_QUIZ),
};
