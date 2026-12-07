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
    <div className="space-y-4">
      {/* Header Banner referencing both official bibliographic sources */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold text-emerald-700">
            MATERIAS 3.02 Y 2.04 · CÁTEDRA EXPERIMENTAL DE AUDITORÍAS ENERGÉTICAS Y URE
          </p>
          <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
            Eficiencia y Auditoría Integral — Basada en Manual ANDI/BCIE/GIZ (80 pp.) y Manual Docente MINEM Argentina (75 pp.)
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">
            Recorré los 4 módulos interactivos desde pérdidas en cadena eléctrica, matriz argentina y curva SADI hasta corrección de factor de potencia (ABB), variadores VFD, etiquetas IRAM y evaluación VAN/TIR.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <div
            title={AUDIT_MANUAL_REFERENCE}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap"
          >
            <BookOpen className="h-3.5 w-3.5 text-emerald-700" />
            Ref.: Manual Auditorías BCIE (80 pp.)
          </div>

          <div
            title={URE_DOCENTE_REFERENCE}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap"
          >
            <BookOpen className="h-3.5 w-3.5 text-sky-700" />
            Ref.: Manual URE MINEM (75 pp.)
          </div>
        </div>
      </div>

      {/* Sub-Track Selector */}
      <div
        role="tablist"
        aria-label="Módulos experimentales de Auditorías Energéticas y Uso Racional"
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
                  ? 'bg-white text-slate-900 shadow-xs ring-1 ring-emerald-700/30'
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
