import { useMemo, useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  INSTALLATIONS_QUIZ,
  INSTALLATIONS_REFERENCE,
  INSTALLATIONS_SYLLABUS,
  INSTALLATIONS_WORKED_PROBLEMS,
} from '../../data/installationsBookData';
import {
  CircuitUse,
  selectCopperSectionMm2,
  SupplySystem,
  thermalSelectivity,
  voltageDrop,
} from '../../utils/installationsEngine';
import { CatedraExamPanel } from '../campus/CatedraExamPanel';
import { LabNote, Metric, NumberField } from '../campus/CampusWidgets';

const SELECTIVITY_LABEL = {
  none: 'Sin selectividad',
  partial: 'Parcial (didáctica ≥ 1,6)',
  total: 'Total (didáctica ≥ 2,5)',
} as const;

export function InstallationsMasterModule() {
  const [track, setTrack] = useState<'drop' | 'exam'>('drop');
  const [current, setCurrent] = useState(16);
  const [length, setLength] = useState(30);
  const [system, setSystem] = useState<SupplySystem>('single-phase');
  const [use, setUse] = useState<CircuitUse>('lighting');
  const [pf, setPf] = useState(0.9);
  const [upstream, setUpstream] = useState(40);
  const section = selectCopperSectionMm2(current);
  const drop = useMemo(
    () =>
      voltageDrop({
        currentA: current,
        lengthM: length,
        sectionMm2: section ?? 25,
        system,
        voltageV: system === 'single-phase' ? 220 : 380,
        powerFactor: pf,
        use,
      }),
    [current, length, section, system, pf, use]
  );

  return (
    <div className="space-y-4">
      <header className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="font-mono text-[11px] font-semibold text-sky-800">MATERIA 1.10 · INSTALACIONES ELÉCTRICAS</p>
        <h3 className="font-display text-base font-bold text-slate-900">Sección, caída y selectividad</h3>
        <p className="mt-1 text-xs text-slate-600">
          Criterio de estudio alineado a AEA 90364. La tabla de corriente de este laboratorio no es la tabla oficial.
        </p>
        <p className="mt-2 inline-flex items-center gap-2 text-[11px] text-slate-500">
          <BookOpen className="h-3.5 w-3.5" /> {INSTALLATIONS_REFERENCE}
        </p>
      </header>
      <div role="tablist" className="grid gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1.5 sm:grid-cols-2">
        {(
          [
            ['drop', '1. Cable y térmica'],
            ['exam', '2. Programa y examen'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={track === id}
            onClick={() => setTrack(id)}
            className={`rounded-lg px-3 py-2 text-xs font-bold cursor-pointer ${track === id ? 'bg-white shadow-xs' : 'text-slate-600'}`}
          >
            {label}
          </button>
        ))}
      </div>
      {track === 'drop' && (
        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <NumberField label="Corriente de diseño (A)" value={current} min={1} max={80} step={1} onChange={setCurrent} />
            <NumberField label="Longitud (m)" value={length} min={1} max={200} step={1} onChange={setLength} />
            <NumberField label="Térmica aguas arriba (A)" value={upstream} min={1} max={125} step={1} onChange={setUpstream} />
            <NumberField label="Factor de potencia" value={pf} min={0.5} max={1} step={0.01} onChange={setPf} />
            <div className="grid grid-cols-2 gap-2 text-xs">
              <label>
                Sistema
                <select
                  value={system}
                  onChange={(event) => setSystem(event.target.value as SupplySystem)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5"
                >
                  <option value="single-phase">Monofásico 220 V</option>
                  <option value="three-phase">Trifásico 380 V</option>
                </select>
              </label>
              <label>
                Uso
                <select
                  value={use}
                  onChange={(event) => setUse(event.target.value as CircuitUse)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5"
                >
                  <option value="lighting">Iluminación (3%)</option>
                  <option value="power">Fuerza (5%)</option>
                </select>
              </label>
            </div>
          </div>
          <div className="space-y-3">
            <div className="grid gap-2 sm:grid-cols-2">
              <Metric label="Sección didáctica" value={section ? `${section} mm²` : 'Fuera de tabla'} hint="Primero admisible, después caída" />
              <Metric label="Caída" value={`${drop.dropV.toFixed(2)} V · ${drop.dropPct.toFixed(2)}%`} hint={drop.acceptable ? `Entra en ${drop.limitPct}%` : `Supera ${drop.limitPct}%`} />
              <Metric label="Selectividad" value={SELECTIVITY_LABEL[thermalSelectivity(upstream, current)]} hint="Confirmá con la tabla del fabricante" />
            </div>
            <LabNote>
              Monofásica: ΔU = 2 ρ L I / S. Trifásica: ΔU = √3 ρ L I cosφ / S. ρ = 0,0225 Ω·mm²/m.
            </LabNote>
          </div>
        </div>
      )}
      {track === 'exam' && (
        <CatedraExamPanel
          storageKey="cent18_installations_modules_done"
          syllabus={INSTALLATIONS_SYLLABUS}
          problems={INSTALLATIONS_WORKED_PROBLEMS}
          quiz={INSTALLATIONS_QUIZ}
        />
      )}
    </div>
  );
}
