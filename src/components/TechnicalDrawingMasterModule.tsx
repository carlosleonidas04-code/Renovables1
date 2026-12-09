import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  IRAM_ED27_REFERENCE,
  IRAM_ED31_2009_REFERENCE,
} from '../data/technicalDrawingBookData';
import { DimensionToleranceMechTrack } from './drawing/DimensionToleranceMechTrack';
import { DrawingCompendiumExamTrack } from './drawing/DrawingCompendiumExamTrack';
import { ProjectionSectionTrack } from './drawing/ProjectionSectionTrack';
import { SheetLinesTitleBlockTrack } from './drawing/SheetLinesTitleBlockTrack';

export type TechnicalDrawingTrackId =
  | 'sheets-lines'
  | 'projections-sections'
  | 'dimensions-gdt-mech'
  | 'compendium-exam';

const TRACK_TABS: { id: TechnicalDrawingTrackId; title: string; subtitle: string }[] = [
  {
    id: 'sheets-lines',
    title: '1. Formatos, Líneas CAD y Caligrafía',
    subtitle: 'IRAM 4504 · 4505 · 4508 · 4502-20/24 · 4503',
  },
  {
    id: 'projections-sections',
    title: '2. Vistas, Axonometría, Cortes y Rayado',
    subtitle: '4501-2 ISO(E/A) · 4540 · 4502-40/44/50',
  },
  {
    id: 'dimensions-gdt-mech',
    title: '3. Acotación, GD&T Ⓜ, Ajustes y Talleres',
    subtitle: '4513 · 4515 · 4575 · 4536 · 4517 · 4518 · 4520',
  },
  {
    id: 'compendium-exam',
    title: '4. Compendio Normativo, Deltas y Examen',
    subtitle: '6 Módulos · XXVII↔XXXI · Renovables · 10 Preguntas',
  },
];

export function TechnicalDrawingMasterModule() {
  const [activeTrack, setActiveTrack] =
    useState<TechnicalDrawingTrackId>('sheets-lines');

  return (
    <div className="space-y-5">
      {/* Unified Header referencing both official IRAM editions */}
      <div className="overflow-hidden rounded-xl border border-stone-200 bg-[#FAFAF8]">
        <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold text-sky-700">
              Materia 2.01 · Compendio reglamentario y laboratorio de representación gráfica
            </p>
            <h3 className="mt-0.5 font-display text-base font-bold text-stone-900">
              Normas IRAM de Dibujo Tecnológico — Compendio Integral Edición XXXI (2009, 373 pp.) y Edición XXVII (146 pp.)
            </h3>
            <p className="mt-0.5 text-xs text-stone-600">
              Explorá interactivamente formatos A0–A4 y alargados, rótulos 175×51 mm, trazos CAD exactos, proyecciones ISO(E/A), regla de oro en cortes, tolerancias bonus Ⓜ, principio de independencia 4575, soldadura y legajos renovables.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 shrink-0 text-xs text-stone-700">
            <span
              title={IRAM_ED31_2009_REFERENCE}
              className="inline-flex items-center gap-1.5 font-medium"
            >
              <BookOpen className="h-3.5 w-3.5 text-sky-700" />
              IRAM Ed. XXXI 2009 (373 pp.)
            </span>
            <span aria-hidden="true" className="text-stone-400">·</span>
            <span
              title={IRAM_ED27_REFERENCE}
              className="inline-flex items-center gap-1.5 font-medium"
            >
              <BookOpen className="h-3.5 w-3.5 text-emerald-700" />
              IRAM Ed. XXVII (146 pp.)
            </span>
          </div>
        </div>

        {/* Sub-Track Selector */}
        <div
          role="tablist"
          aria-label="Módulos interactivos de Normas IRAM de Dibujo Técnico"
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
                    ? 'bg-white text-stone-900 shadow-xs ring-1 ring-sky-700/35'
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
        {activeTrack === 'sheets-lines' && <SheetLinesTitleBlockTrack />}
        {activeTrack === 'projections-sections' && <ProjectionSectionTrack />}
        {activeTrack === 'dimensions-gdt-mech' && <DimensionToleranceMechTrack />}
        {activeTrack === 'compendium-exam' && <DrawingCompendiumExamTrack />}
      </div>
    </div>
  );
}
