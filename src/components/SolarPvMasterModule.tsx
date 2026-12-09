import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { SOLAR_MANUAL_REFERENCE } from '../data/solarManualBookData';
import { EditorialImage } from './EditorialImage';
import { PvSolarLab } from './labs/PvSolarLab';
import { SolarMaintenanceDiagnosticsLab } from './solar/SolarMaintenanceDiagnosticsLab';
import { SolarManualSyllabusAndExamTab } from './solar/SolarManualSyllabusAndExamTab';
import { SolarSizingAndMechanicsLab } from './solar/SolarSizingAndMechanicsLab';

export type SolarTrackId =
  | 'iv-ongrid'
  | 'offgrid-mechanics'
  | 'om-diagnostics'
  | 'manual-program';

const TRACK_TABS: { id: SolarTrackId; title: string; subtitle: string }[] = [
  { id: 'iv-ongrid', title: '1. Curva I-V, P-V y Red', subtitle: 'Día 4 · Térmica y kWp' },
  {
    id: 'offgrid-mechanics',
    title: '2. Aislada, Híbrido y Mecánica',
    subtitle: 'Bloques 1.1–1.5 · Cn, Viento y ΔL',
  },
  {
    id: 'om-diagnostics',
    title: '3. O&M, Averías e Instrumentos',
    subtitle: 'Bloques 2–3 · 6/12m y Triage',
  },
  {
    id: 'manual-program',
    title: '4. Manual Edita y Examen',
    subtitle: 'Bloques 1–4 · 6 Casos y Quiz',
  },
];

export function SolarPvMasterModule() {
  const [activeTrack, setActiveTrack] = useState<SolarTrackId>('iv-ongrid');

  return (
    <div className="space-y-5">
      {/* Unified Header + Visual Studio Workbench Card */}
      <div className="overflow-hidden rounded-xl border border-stone-200 bg-[#FAFAF8]">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between p-4 sm:p-5 lg:col-span-8">
            <div>
              <p className="font-mono text-[11px] font-semibold text-amber-700">
                Materia 2.02 · Cátedra experimental de Energía Solar Fotovoltaica
              </p>
              <h3 className="mt-0.5 font-display text-base font-bold text-stone-900">
                Solar FV Integral — Basada en Manual Completo Edita (Cámara de Comercio de España, 154 pp.)
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                Recorré los 4 módulos interactivos desde curvas I-V y dimensionado a red hasta geometría
                inclinada, bancos aislados/híbridos, empuje de viento, dilatación térmica ΔL, O&amp;M y diagnóstico de fallas.
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-stone-600">
              <span
                title={SOLAR_MANUAL_REFERENCE}
                className="inline-flex items-center gap-1.5 font-medium text-stone-800"
              >
                <BookOpen className="h-3.5 w-3.5 text-amber-700" />
                Ref.: Manual Solar FV Edita (154 pp.)
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px] text-stone-500">
                4 módulos · Curvas en tiempo real
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-stone-200">
            <EditorialImage
              asset="pv-bench"
              alt="Banco técnico de módulo monocristalino, barras de cobre e inversor MPPT"
              kicker="Banco de ensayos FV"
              className="h-40 lg:h-full w-full"
            />
          </div>
        </div>

        {/* Sub-Track Selector */}
        <div
          role="tablist"
          aria-label="Módulos experimentales de Energía Solar Fotovoltaica"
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
        {activeTrack === 'iv-ongrid' && <PvSolarLab />}
        {activeTrack === 'offgrid-mechanics' && <SolarSizingAndMechanicsLab />}
        {activeTrack === 'om-diagnostics' && <SolarMaintenanceDiagnosticsLab />}
        {activeTrack === 'manual-program' && <SolarManualSyllabusAndExamTab />}
      </div>
    </div>
  );
}
