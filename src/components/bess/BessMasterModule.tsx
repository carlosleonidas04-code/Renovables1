import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { BESS_QUIZ, BESS_REFERENCE, BESS_SYLLABUS, BESS_WORKED_PROBLEMS } from '../../data/bessBookData';
import {
  autonomyHours,
  curtailmentAvoidedMwh,
  deliveredAcKwh,
  nominalBatteryKwh,
  usableBatteryKwh,
} from '../../utils/bessCampusEngine';
import { CatedraExamPanel } from '../campus/CatedraExamPanel';
import { LabNote, Metric, NumberField } from '../campus/CampusWidgets';
import { BessCentralLab } from '../labs/BessCentralLab';

export function BessMasterModule() {
  const [track, setTrack] = useState<'bank' | 'plant' | 'exam'>('bank');
  const [voltage, setVoltage] = useState(48);
  const [ampHours, setAmpHours] = useState(100);
  const [dod, setDod] = useState(0.8);
  const [inverter, setInverter] = useState(0.94);
  const [loadKw, setLoadKw] = useState(0.32);
  const [plantMwh, setPlantMwh] = useState(40);
  const nominal = nominalBatteryKwh(voltage, ampHours);
  const usable = usableBatteryKwh(nominal, dod);
  const ac = deliveredAcKwh(usable, inverter);
  const hours = autonomyHours(ac, loadKw);
  const curtailment = curtailmentAvoidedMwh(plantMwh);

  return (
    <div className="space-y-4">
      <header className="rounded-xl border border-stone-200 bg-[#FAFAF8] p-4">
        <p className="font-mono text-[11px] font-semibold text-emerald-800">
          QUÍMICA · GESTIÓN DE CENTRALES 3.01
        </p>
        <h3 className="font-display text-base font-bold text-stone-900">Banco de casa y recorte de la planta</h3>
        <p className="mt-1 text-xs leading-relaxed text-stone-600">
          Primero los kWh que de verdad salen de la batería. Después el modelo de 45 MW con tope de 32 MW.
        </p>
        <p className="mt-2 inline-flex items-center gap-2 text-[11px] text-stone-500">
          <BookOpen className="h-3.5 w-3.5" /> {BESS_REFERENCE}
        </p>
      </header>
      <div role="tablist" className="grid gap-1 rounded-xl border border-stone-200 bg-stone-100 p-1.5 sm:grid-cols-3">
        {(
          [
            ['bank', '1. Banco LiFePO₄'],
            ['plant', '2. Central 45 MW'],
            ['exam', '3. Programa y examen'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={track === id}
            onClick={() => setTrack(id)}
            className={`rounded-lg px-3 py-2 text-xs font-bold cursor-pointer ${
              track === id ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {track === 'bank' && (
        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
          <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-4">
            <NumberField label="Tensión (V)" value={voltage} min={12} max={800} step={1} onChange={setVoltage} />
            <NumberField label="Capacidad (Ah)" value={ampHours} min={10} max={1000} step={10} onChange={setAmpHours} />
            <NumberField label="DoD (0 a 1)" value={dod} min={0.2} max={1} step={0.05} onChange={setDod} />
            <NumberField label="Rendimiento del inversor" value={inverter} min={0.8} max={1} step={0.01} onChange={setInverter} />
            <NumberField label="Carga (kW)" value={loadKw} min={0.05} max={10} step={0.01} onChange={setLoadKw} />
          </div>
          <div className="grid gap-2 sm:grid-cols-2 content-start">
            <Metric label="Nominal" value={`${nominal.toFixed(2)} kWh`} hint="V · Ah / 1000" />
            <Metric label="Útil en continua" value={`${usable.toFixed(2)} kWh`} hint="Después del DoD" />
            <Metric label="En la casa" value={`${ac.toFixed(2)} kWh`} hint="Después del inversor" />
            <Metric label="Autonomía" value={hours === null ? '—' : `${hours.toFixed(1)} h`} hint="kWh de alterna / kW de carga" />
            <LabNote>48 V · 100 Ah · DoD 0,80 dan 3,84 kWh antes del inversor. La carga define las horas.</LabNote>
          </div>
        </div>
      )}
      {track === 'plant' && (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-[220px_1fr]">
            <NumberField label="Banco de planta (MWh)" value={plantMwh} min={0} max={200} step={5} onChange={setPlantMwh} />
            <div className="grid gap-2 sm:grid-cols-3">
              <Metric label="Recorte sin banco" value={`${curtailment.withoutMwh.toFixed(1)} MWh`} />
              <Metric label="Recorte con este banco" value={`${curtailment.withMwh.toFixed(1)} MWh`} />
              <Metric label="Evitado" value={`${curtailment.avoidedMwh.toFixed(1)} MWh`} />
            </div>
          </div>
          <BessCentralLab />
        </div>
      )}
      {track === 'exam' && (
        <CatedraExamPanel
          storageKey="cent18_bess_modules_done"
          syllabus={BESS_SYLLABUS}
          problems={BESS_WORKED_PROBLEMS}
          quiz={BESS_QUIZ}
        />
      )}
    </div>
  );
}
