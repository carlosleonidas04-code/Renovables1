import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  INTI_WIND_GUIDE_REFERENCE,
  WIND_MANUAL_REFERENCE,
} from '../data/windManualBookData';
import { WindHydroLab } from './labs/WindHydroLab';
import { WindArchitectureAndSizingLab } from './wind/WindArchitectureAndSizingLab';
import { WindManualSyllabusAndExamTab } from './wind/WindManualSyllabusAndExamTab';
import { WindResourceAndSitingLab } from './wind/WindResourceAndSitingLab';

export type WindHydroTrackId =
  | 'cubic-hydro'
  | 'siting-rayleigh'
  | 'bos-sizing-lcoe'
  | 'manuals-cases-exam';

const TRACK_TABS: { id: WindHydroTrackId; title: string; subtitle: string }[] = [
  {
    id: 'cubic-hydro',
    title: '1. Ley Cúbica v³, Betz y Minihidro',
    subtitle: 'Simulador v³ · Riego San Juan',
  },
  {
    id: 'siting-rayleigh',
    title: '2. Recurso, Turbulencia y Curva INTI',
    subtitle: 'Estela 2H×20H · Vegetación · Rayleigh',
  },
  {
    id: 'bos-sizing-lcoe',
    title: '3. Subsistemas, Cargas, Híbrido y LCOE',
    subtitle: '9 Subsistemas · 5.020 Wh/d · Agua/Suelo',
  },
  {
    id: 'manuals-cases-exam',
    title: '4. Manuales BUN-CA + INTI y Examen',
    subtitle: '5 Módulos · Casos Cuyo · 15 Fabricantes',
  },
];

export function WindHydroMasterModule() {
  const [activeTrack, setActiveTrack] = useState<WindHydroTrackId>('cubic-hydro');

  return (
    <div className="space-y-4">
      {/* Header Banner referencing both bibliographic wind sources */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold text-sky-700">
            MATERIAS 2.06 Y 2.07 · CÁTEDRA EXPERIMENTAL DE ENERGÍA EÓLICA Y MINIHIDRÁULICA
          </p>
          <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
            Eólica y Minihidráulica Integral — Basada en Manual BUN-CA/PNUD (48 pp.) y Guía INTI Argentina (28 pp.)
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">
            Recorré los 4 módulos interactivos desde el Límite de Betz y minicentrales en canales de riego hasta estela turbulenta 2H×20H, Índice de Vegetación (00–07), curva INTI Cutral Có, picos de vivienda, LCOE e impacto hídrico.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <div
            title={WIND_MANUAL_REFERENCE}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap"
          >
            <BookOpen className="h-3.5 w-3.5 text-sky-700" />
            Ref.: Manual BUN-CA (48 pp.)
          </div>

          <div
            title={INTI_WIND_GUIDE_REFERENCE}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap"
          >
            <BookOpen className="h-3.5 w-3.5 text-emerald-700" />
            Ref.: Guía INTI (28 pp.)
          </div>
        </div>
      </div>

      {/* Sub-Track Selector */}
      <div
        role="tablist"
        aria-label="Módulos experimentales de Energía Eólica y Minihidráulica"
        className="grid grid-cols-1 gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1.5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {TRACK_TABS.map((tab) => {
          const active = activeTrack === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTrack(tab.id)}
              className={`rounded-lg px-3 py-2 text-left transition-colors cursor-pointer ${
                active
                  ? 'bg-white text-slate-900 shadow-xs ring-1 ring-sky-600/30'
                  : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
              }`}
            >
              <span className="block text-xs font-bold">{tab.title}</span>
              <span className="block font-mono text-[10.5px] text-slate-500">
                {tab.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Track Viewport */}
      <div>
        {activeTrack === 'cubic-hydro' && <WindHydroLab />}
        {activeTrack === 'siting-rayleigh' && <WindResourceAndSitingLab />}
        {activeTrack === 'bos-sizing-lcoe' && <WindArchitectureAndSizingLab />}
        {activeTrack === 'manuals-cases-exam' && <WindManualSyllabusAndExamTab />}
      </div>
    </div>
  );
}
