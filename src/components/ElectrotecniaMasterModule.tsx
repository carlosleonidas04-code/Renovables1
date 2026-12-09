import { useState } from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { TACCA_BOOK_PDF_URL } from '../data/electrotecniaBookData';
import { OhmCircuitLab } from './labs/OhmCircuitLab';
import { MagneticsTransformersLab } from './electrotecnia/MagneticsTransformersLab';
import { TaccaSyllabusAndExamTab } from './electrotecnia/TaccaSyllabusAndExamTab';
import { ThreePhaseTransformsLab } from './electrotecnia/ThreePhaseTransformsLab';
import { WaveHarmonicsLab } from './electrotecnia/WaveHarmonicsLab';

export type ElectrotecniaTrackId =
  | 'ohm-strings'
  | 'waves-harmonics'
  | 'threephase-transforms'
  | 'magnetics-transformers'
  | 'tacca-program';

const TRACK_TABS: { id: ElectrotecniaTrackId; title: string; subtitle: string }[] = [
  { id: 'ohm-strings', title: '1. Ohm, Strings FV y PIA', subtitle: 'CC · Base práctica' },
  { id: 'waves-harmonics', title: '2. Ondas, Armónicos y THD', subtitle: 'Caps. 1 y 3 · Osciloscopio' },
  { id: 'threephase-transforms', title: '3. Trifásica, Medición y Park', subtitle: 'Caps. 2, 4 y 5' },
  { id: 'magnetics-transformers', title: '4. Magnetismo, Trafos y B-H', subtitle: 'Caps. 6–7 y Ap. D' },
  { id: 'tacca-program', title: '5. Manual Tacca y Examen', subtitle: 'Caps. 1–7 · 8 Problemas' },
];

export function ElectrotecniaMasterModule() {
  const [activeTrack, setActiveTrack] = useState<ElectrotecniaTrackId>('waves-harmonics');

  return (
    <div className="space-y-5">
      {/* Unified Cátedra Workspace Header (single surface, hairline divider) */}
      <div className="rounded-xl border border-stone-200 bg-[#FAFAF8]">
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold text-amber-700">
              Materia 1.06 · Cátedra experimental completa (Anual)
            </p>
            <h3 className="mt-0.5 font-display text-base font-bold text-stone-900">
              Electrotecnia Integral — Basada en Dr. Ing. Hernán E. Tacca (FIUBA / UBA, 2020)
            </h3>
            <p className="mt-0.5 text-xs text-stone-600">
              Recorré los 5 módulos interactivos desde Ley de Ohm y Strings FV hasta armónicos IEEE 1459,
              Aaron/Boucherot, transformadas de Clarke/Park/Akagi, circuito Kapp e histéresis B–H.
            </p>
          </div>

          <a
            href={TACCA_BOOK_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-900 lab-transition hover:border-amber-600 hover:text-amber-700 whitespace-nowrap shrink-0"
          >
            <BookOpen className="h-3.5 w-3.5 text-amber-700" />
            Libro Tacca 2020 (FIUBA PDF)
            <ExternalLink className="h-3 w-3 text-stone-500" />
          </a>
        </div>

        {/* Sub-Track Selector integrated into header frame */}
        <div
          role="tablist"
          aria-label="Módulos experimentales de Electrotecnia"
          className="grid grid-cols-1 gap-1 border-t border-stone-200 bg-[#F4F4F0] p-1.5 sm:grid-cols-3 lg:grid-cols-5 rounded-b-xl"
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
                    ? 'bg-white text-stone-900 shadow-xs ring-1 ring-amber-600/35'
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
        {activeTrack === 'ohm-strings' && <OhmCircuitLab />}
        {activeTrack === 'waves-harmonics' && <WaveHarmonicsLab />}
        {activeTrack === 'threephase-transforms' && <ThreePhaseTransformsLab />}
        {activeTrack === 'magnetics-transformers' && <MagneticsTransformersLab />}
        {activeTrack === 'tacca-program' && <TaccaSyllabusAndExamTab />}
      </div>
    </div>
  );
}
