import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  INTI_WIND_GUIDE_REFERENCE,
  WIND_MANUAL_REFERENCE,
} from '../data/windManualBookData';
import { EditorialImage } from './EditorialImage';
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
    <div className="space-y-5">
      {/* Unified Header referencing both bibliographic wind sources + Cuyo landscape */}
      <div className="overflow-hidden rounded-xl border border-stone-200 bg-[#FAFAF8]">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between p-4 sm:p-5 lg:col-span-8">
            <div>
              <p className="font-mono text-[11px] font-semibold text-sky-700">
                Materias 2.06 y 2.07 · Cátedra experimental de Energía Eólica y Minihidráulica
              </p>
              <h3 className="mt-0.5 font-display text-base font-bold text-stone-900">
                Eólica y Minihidráulica Integral — Basada en Manual BUN-CA/PNUD (48 pp.) y Guía INTI Argentina (28 pp.)
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                Recorré los 4 módulos interactivos desde el Límite de Betz y minicentrales en canales de riego hasta estela turbulenta 2H×20H, Índice de Vegetación (00–07), curva INTI Cutral Có, picos de vivienda, LCOE e impacto hídrico.
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-700">
              <span
                title={WIND_MANUAL_REFERENCE}
                className="inline-flex items-center gap-1.5 font-medium"
              >
                <BookOpen className="h-3.5 w-3.5 text-sky-700" />
                Manual BUN-CA (48 pp.)
              </span>
              <span aria-hidden="true" className="text-stone-400">·</span>
              <span
                title={INTI_WIND_GUIDE_REFERENCE}
                className="inline-flex items-center gap-1.5 font-medium"
              >
                <BookOpen className="h-3.5 w-3.5 text-emerald-700" />
                Guía INTI Argentina (28 pp.)
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-stone-200">
            <EditorialImage
              asset="wind-hydro-canal"
              alt="Canal de riego cuyano con toma minihidráulica y aerogeneradores en estribaciones andinas"
              kicker="Recurso eólico y canales en Cuyo"
              className="h-40 lg:h-full w-full"
            />
          </div>
        </div>

        {/* Sub-Track Selector */}
        <div
          role="tablist"
          aria-label="Módulos experimentales de Energía Eólica y Minihidráulica"
          className="grid grid-cols-1 gap-1 border-t border-stone-200 bg-[#F4F4F0] p-1.5 sm:grid-cols-2 lg:grid-cols-4"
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
                className={`rounded-lg px-3 py-2 text-left lab-transition cursor-pointer ${
                  active
                    ? 'bg-white text-stone-900 shadow-xs ring-1 ring-sky-600/35'
                    : 'text-stone-600 hover:bg-white/70 hover:text-stone-900'
                }`}
              >
                <span className="block text-xs font-bold">{tab.title}</span>
                <span className="block font-mono text-[10.5px] text-stone-500">
                  {tab.subtitle}
                </span>
              </button>
            );
          })}
        </div>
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
