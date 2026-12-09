import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  DOMOTICS_QUIZ,
  DOMOTICS_REFERENCE,
  DOMOTICS_SYLLABUS,
  DOMOTICS_WORKED_PROBLEMS,
} from '../../data/domoticsBookData';
import { divertPvSurplus, scheduleLoads } from '../../utils/domoticsEngine';
import { CatedraExamPanel } from '../campus/CatedraExamPanel';
import { LabNote, Metric, NumberField } from '../campus/CampusWidgets';

export function DomoticsMasterModule() {
  const [track, setTrack] = useState<'loads' | 'exam'>('loads');
  const [heaterStart, setHeaterStart] = useState(18);
  const [heaterHours, setHeaterHours] = useState(3);
  const [pv, setPv] = useState(3000);
  const [served, setServed] = useState(500);
  const [soc, setSoc] = useState(50);
  const day = scheduleLoads([
    { id: 'heater', watts: 2000, startHour: heaterStart, hours: heaterHours },
    { id: 'lights', watts: 100, startHour: 19, hours: 4 },
  ]);
  const relay = divertPvSurplus({
    pvW: pv,
    servedLoadW: served,
    chargerW: 1500,
    batterySocPct: soc,
    batterySocMaxPct: 100,
    heaterRatingW: 2000,
  });
  const maxHourly = Math.max(1, ...day.hourlyW);

  return (
    <div className="space-y-4">
      <header className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="font-mono text-[11px] font-semibold text-cyan-800">MATERIA 3.08 · INMÓTICA Y DOMÓTICA</p>
        <h3 className="font-display text-base font-bold text-slate-900">Coincidencia de cargas y excedente FV</h3>
        <p className="mt-1 text-xs text-slate-600">
          La energía se suma. El pico depende de la hora. El protocolo no decide la prioridad.
        </p>
        <p className="mt-2 inline-flex items-center gap-2 text-[11px] text-slate-500">
          <BookOpen className="h-3.5 w-3.5" /> {DOMOTICS_REFERENCE}
        </p>
      </header>
      <div role="tablist" className="grid gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1.5 sm:grid-cols-2">
        {(
          [
            ['loads', '1. Día tipo y relé'],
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
      {track === 'loads' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <h4 className="text-sm font-bold">Termotanque 2.000 W + luces 100 W desde las 19 por 4 h</h4>
            <NumberField label="Hora de inicio del termotanque" value={heaterStart} min={0} max={23} step={1} onChange={setHeaterStart} />
            <NumberField label="Horas del termotanque" value={heaterHours} min={0} max={8} step={1} onChange={setHeaterHours} />
            <div className="flex h-16 items-end gap-0.5">
              {day.hourlyW.map((value, hour) => (
                <div
                  key={hour}
                  title={`${hour} h · ${value.toFixed(0)} W`}
                  className="flex-1 rounded-sm bg-cyan-700"
                  style={{ height: `${(value / maxHourly) * 100}%` }}
                />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Metric label="Energía" value={`${day.energyKwhPerDay.toFixed(2)} kWh`} />
              <Metric label="Pico" value={`${day.peakW.toFixed(0)} W`} hint={`Hora ${day.peakHour}`} />
            </div>
          </section>
          <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <h4 className="text-sm font-bold">Relé de excedente · cargador 1.500 W · termotanque 2.000 W</h4>
            <NumberField label="FV (W)" value={pv} min={0} max={8000} step={100} onChange={setPv} />
            <NumberField label="Casa ahora (W)" value={served} min={0} max={5000} step={50} onChange={setServed} />
            <NumberField label="SOC batería (%)" value={soc} min={0} max={100} step={5} onChange={setSoc} />
            <div className="grid grid-cols-2 gap-2">
              <Metric label="A la batería" value={`${relay.chargeW.toFixed(0)} W`} />
              <Metric label="Al termotanque" value={`${relay.heaterW.toFixed(0)} W`} />
              <Metric label="Vertido" value={`${relay.curtailedW.toFixed(0)} W`} />
              <Metric label="Importación" value={`${relay.gridImportW.toFixed(0)} W`} />
            </div>
            <LabNote>Prioridad: la casa, después la batería si no está llena, después el agua. Modbus solo lleva la orden.</LabNote>
          </section>
        </div>
      )}
      {track === 'exam' && (
        <CatedraExamPanel
          storageKey="cent18_domotics_modules_done"
          syllabus={DOMOTICS_SYLLABUS}
          problems={DOMOTICS_WORKED_PROBLEMS}
          quiz={DOMOTICS_QUIZ}
        />
      )}
    </div>
  );
}
