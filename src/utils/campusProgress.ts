// Recorrido local. Lee las mismas claves que cada examen ya guarda.
// No hay cuenta: si se borra el navegador, el recorrido vuelve a cero.

import { LabAnchor } from '../data/curriculumData';
import { BIOMASS_SYLLABUS } from '../data/biomassBookData';
import { DOMOTICS_SYLLABUS } from '../data/domoticsBookData';
import { TACCA_CHAPTERS } from '../data/electrotecniaBookData';
import { URE_AUDIT_SYLLABUS } from '../data/energyAuditBookData';
import { INSTALLATIONS_SYLLABUS } from '../data/installationsBookData';
import { LEGAL_SYLLABUS } from '../data/legalFrameworkBookData';
import { PRACTICUM_SYLLABUS } from '../data/practicumBookData';
import { SAFETY_SYLLABUS } from '../data/safetyBookData';
import { SOLAR_MANUAL_CHAPTERS } from '../data/solarManualBookData';
import { DRAWING_SYLLABUS } from '../data/technicalDrawingBookData';
import { WIND_SYLLABUS_BLOCKS } from '../data/windManualBookData';
import { BESS_SYLLABUS } from '../data/bessBookData';
import { THERMAL_SYLLABUS } from '../data/thermalBookData';

export type ProgressShape = 'record' | 'array';

export interface CampusTrack {
  anchor: LabAnchor;
  label: string;
  storageKey: string;
  moduleCount: number;
  shape: ProgressShape;
}

export const CAMPUS_TRACKS: CampusTrack[] = [
  { anchor: 'ohm', label: 'Electrotecnia', storageKey: 'cent18_tacca_chapters_done', moduleCount: TACCA_CHAPTERS.length, shape: 'record' },
  { anchor: 'pv', label: 'Solar FV', storageKey: 'cent18_edita_solar_chapters_done', moduleCount: SOLAR_MANUAL_CHAPTERS.length, shape: 'record' },
  { anchor: 'thermal', label: 'Térmica', storageKey: 'cent18_thermal_modules_done', moduleCount: THERMAL_SYLLABUS.length, shape: 'record' },
  { anchor: 'wind-hydro', label: 'Eólica', storageKey: 'cent18_wind_modules_done', moduleCount: WIND_SYLLABUS_BLOCKS.length, shape: 'record' },
  { anchor: 'drawing', label: 'Dibujo', storageKey: 'cent18-drawing-completed-modules', moduleCount: DRAWING_SYLLABUS.length, shape: 'array' },
  { anchor: 'ure-audit', label: 'URE', storageKey: 'cent18_ure_audit_modules_done', moduleCount: URE_AUDIT_SYLLABUS.length, shape: 'record' },
  { anchor: 'bess', label: 'BESS', storageKey: 'cent18_bess_modules_done', moduleCount: BESS_SYLLABUS.length, shape: 'record' },
  { anchor: 'biomass', label: 'Biomasa', storageKey: 'cent18_biomass_modules_done', moduleCount: BIOMASS_SYLLABUS.length, shape: 'record' },
  { anchor: 'installations', label: 'Instalaciones', storageKey: 'cent18_installations_modules_done', moduleCount: INSTALLATIONS_SYLLABUS.length, shape: 'record' },
  { anchor: 'legal', label: 'Marco jurídico', storageKey: 'cent18_legal_modules_done', moduleCount: LEGAL_SYLLABUS.length, shape: 'record' },
  { anchor: 'domotics', label: 'Inmótica', storageKey: 'cent18_domotics_modules_done', moduleCount: DOMOTICS_SYLLABUS.length, shape: 'record' },
  { anchor: 'safety', label: 'Seguridad', storageKey: 'cent18_safety_modules_done', moduleCount: SAFETY_SYLLABUS.length, shape: 'record' },
  { anchor: 'practicum', label: 'Prácticas', storageKey: 'cent18_practicum_modules_done', moduleCount: PRACTICUM_SYLLABUS.length, shape: 'record' },
];

export function countMarked(raw: unknown, shape: ProgressShape): number {
  if (shape === 'array') {
    return Array.isArray(raw) ? raw.length : 0;
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return 0;
  return Object.values(raw).filter(Boolean).length;
}

export interface TrackProgress {
  anchor: LabAnchor;
  label: string;
  done: number;
  total: number;
  complete: boolean;
}

export function summarizeProgress(stored: Record<string, unknown>): TrackProgress[] {
  return CAMPUS_TRACKS.map((track) => {
    const done = Math.min(track.moduleCount, countMarked(stored[track.storageKey], track.shape));
    return {
      anchor: track.anchor,
      label: track.label,
      done,
      total: track.moduleCount,
      complete: track.moduleCount > 0 && done >= track.moduleCount,
    };
  });
}

export function completedTrackCount(tracks: TrackProgress[]): number {
  return tracks.filter((track) => track.complete).length;
}
