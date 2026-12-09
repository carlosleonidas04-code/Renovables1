import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  AUDIT_MANUAL_REFERENCE,
  URE_DOCENTE_REFERENCE,
} from '../data/energyAuditBookData';
import { AuditSyllabusCasesAndExamTab } from './audit/AuditSyllabusCasesAndExamTab';
import { EnergyChainAndMatrixLab } from './audit/EnergyChainAndMatrixLab';
import { HouseholdUreAndFinancialLab } from './audit/HouseholdUreAndFinancialLab';
import { MotorTransformerAndPfLab } from './audit/MotorTransformerAndPfLab';

export type EnergyAuditTrackId =
  | 'chain-matrix'
  | 'motors-pf'
  | 'ure-finance'
  | 'syllabus-cases-exam';

const TRACK_TABS: { id: EnergyAuditTrackId; title: string; subtitle: string }[] = [
  {
    id: 'chain-matrix',
    title: '1. Cadena Eléctrica y Matriz AR',
    subtitle: '22,8% Útil · SADI · Piloto 24%',
  },
  {
    id: 'motors-pf',
    title: '2. Factor de Potencia, Motores e Instrumental',
    subtitle: 'ABB Qc · 95% TCO · VFD · FLIR/VNA',
  },
  {
    id: 'ure-finance',
    title: '3. Hogar IRAM y Finanzas VAN/TIR',
    subtitle: '1.147 kWh/a · Payback · Flujos',
  },
  {
    id: 'syllabus-cases-exam',
    title: '4. Manuales, Caso AVIARIA y Examen',
    subtitle: '5 Módulos · Tablas · 10 Preguntas',
  },
];

export function EnergyAuditMasterModule() {
  const [activeTrack, setActiveTrack] =
    useState<EnergyAuditTrackId>('chain-matrix');

  return (
    <div className="space-y-5">
      {/* Unified Header referencing both official bibliographic sources */}
      <div className="overflow-hidden rounded-xl border border-stone-200 bg-[#FAFAF8]">
        <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold text-emerald-700">
              Materias 3.02 y 2.04 · Cátedra experimental de Auditorías Energéticas y URE
            </p>
            <h3 className="mt-0.5 font-display text-base font-bold text-stone-900">
              Eficiencia y Auditoría Integral — Basada en Manual ANDI/BCIE/GIZ (80 pp.) y Manual Docente MINEM Argentina (75 pp.)
            </h3>
            <p className="mt-0.5 text-xs text-stone-600">
              Recorré los 4 módulos interactivos desde pérdidas en cadena eléctrica, matriz argentina y curva SADI hasta corrección de factor de potencia (ABB), variadores VFD, etiquetas IRAM y evaluación VAN/TIR.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 shrink-0 text-xs text-stone-700">
            <span
              title={AUDIT_MANUAL_REFERENCE}
              className="inline-flex items-center gap-1.5 font-medium"
            >
              <BookOpen className="h-3.5 w-3.5 text-emerald-700" />
              Manual Auditorías BCIE (80 pp.)
            </span>
            <span aria-hidden="true" className="text-stone-400">·</span>
            <span
              title={URE_DOCENTE_REFERENCE}
              className="inline-flex items-center gap-1.5 font-medium"
            >
              <BookOpen className="h-3.5 w-3.5 text-sky-700" />
              Manual URE MINEM (75 pp.)
            </span>
          </div>
        </div>

        {/* Sub-Track Selector */}
        <div
          role="tablist"
          aria-label="Módulos experimentales de Auditorías Energéticas y Uso Racional"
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
                    ? 'bg-white text-stone-900 shadow-xs ring-1 ring-emerald-700/35'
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
        {activeTrack === 'chain-matrix' && <EnergyChainAndMatrixLab />}
        {activeTrack === 'motors-pf' && <MotorTransformerAndPfLab />}
        {activeTrack === 'ure-finance' && <HouseholdUreAndFinancialLab />}
        {activeTrack === 'syllabus-cases-exam' && (
          <AuditSyllabusCasesAndExamTab />
        )}
      </div>
    </div>
  );
}
