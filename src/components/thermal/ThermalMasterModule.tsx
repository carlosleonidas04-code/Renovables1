import { useMemo, useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  THERMAL_QUIZ,
  THERMAL_REFERENCE,
  THERMAL_SYLLABUS,
  THERMAL_WORKED_PROBLEMS,
} from '../../data/thermalBookData';
import {
  COLLECTOR_CURVES,
  SAN_JUAN_LATITUDE_DEG,
  SUMMER_SOLSTICE_DECLINATION_DEG,
  WINTER_SOLSTICE_DECLINATION_DEG,
  collectorEfficiency,
  dailyConductionLoadKwh,
  overhangShadeFraction,
  solarNoonAltitudeDeg,
  windowSolarGainKwh,
} from '../../utils/thermalCampusEngine';
import { CatedraExamPanel } from '../campus/CatedraExamPanel';
import { LabNote, Metric, NumberField } from '../campus/CampusWidgets';
import { ThermalBioclimaticLab } from '../labs/ThermalBioclimaticLab';

export function ThermalMasterModule() {
  const [track, setTrack] = useState<'lab' | 'balance' | 'exam'>('balance');
  const [overhang, setOverhang] = useState(0.6);
  const [windowH, setWindowH] = useState(1.2);
  const [ua, setUa] = useState(80);
  const [outdoor, setOutdoor] = useState(8);
  const summerAlt = solarNoonAltitudeDeg(SAN_JUAN_LATITUDE_DEG, SUMMER_SOLSTICE_DECLINATION_DEG);
  const winterAlt = solarNoonAltitudeDeg(SAN_JUAN_LATITUDE_DEG, WINTER_SOLSTICE_DECLINATION_DEG);
  const summerShade = overhangShadeFraction(summerAlt, overhang, windowH);
  const winterShade = overhangShadeFraction(winterAlt, overhang, windowH);
  const load = dailyConductionLoadKwh(ua, 20, outdoor);
  const winterGain = windowSolarGainKwh(0.55, 700, 3, 5, winterShade);
  const flat = COLLECTOR_CURVES[0];
  const tube = COLLECTOR_CURVES[1];
  const hotFlat = useMemo(() => collectorEfficiency(flat, 600, 70, 20), [flat]);
  const hotTube = useMemo(() => collectorEfficiency(tube, 600, 70, 20), [tube]);

  return (
    <div className="space-y-4">
      <header className="rounded-xl border border-stone-200 bg-[#FAFAF8] p-4">
        <p className="font-mono text-[11px] font-semibold text-amber-800">
          FÍSICA · SOLAR TÉRMICA · ARQUITECTURA BIOCLIMÁTICA
        </p>
        <h3 className="font-display text-base font-bold text-stone-900">
          Sol de San Juan, alero y colector
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-stone-600">
          31,5° S. El alero se calcula; no se copia. El tubo evacuado no gana siempre.
        </p>
        <p className="mt-2 inline-flex items-center gap-2 text-[11px] text-stone-500">
          <BookOpen className="h-3.5 w-3.5" /> {THERMAL_REFERENCE}
        </p>
      </header>
      <div role="tablist" className="grid gap-1 rounded-xl border border-stone-200 bg-stone-100 p-1.5 sm:grid-cols-3">
        {(
          [
            ['balance', '1. Alero, pérdida y colector'],
            ['lab', '2. Termotanque del laboratorio'],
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
      {track === 'balance' && (
        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
          <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-4">
            <NumberField label="Profundidad del alero (m)" value={overhang} min={0} max={2} step={0.05} onChange={setOverhang} />
            <NumberField label="Alto de ventana (m)" value={windowH} min={0.4} max={3} step={0.05} onChange={setWindowH} />
            <NumberField label="UA de la envolvente (W/K)" value={ua} min={10} max={400} step={5} onChange={setUa} />
            <NumberField label="Exterior medio (°C)" value={outdoor} min={-5} max={18} step={1} onChange={setOutdoor} />
            <LabNote>Interior de balance fijo en 20 °C. Ventana de ganancia: 3 m², SHGC 0,55, 700 W/m², 5 h.</LabNote>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Metric label="Mediodía de diciembre" value={`${summerAlt.toFixed(1)}°`} hint={`Sombra del alero ${(summerShade * 100).toFixed(0)}%`} />
            <Metric label="Mediodía de junio" value={`${winterAlt.toFixed(1)}°`} hint={`Sombra del alero ${(winterShade * 100).toFixed(0)}%`} />
            <Metric label="Pérdida diaria" value={`${load.toFixed(1)} kWh`} hint="UA · ΔT · 24 h" />
            <Metric label="Ganancia de junio" value={`${winterGain.toFixed(2)} kWh`} hint="Ya descontada la sombra" />
            <Metric label="Plano a ΔT 50 K" value={`${(hotFlat * 100).toFixed(1)}%`} hint="600 W/m²" />
            <Metric label="Tubo evacuado" value={`${(hotTube * 100).toFixed(1)}%`} hint="Mismo punto. Acá gana el tubo." />
          </div>
        </div>
      )}
      {track === 'lab' && <ThermalBioclimaticLab />}
      {track === 'exam' && (
        <CatedraExamPanel
          storageKey="cent18_thermal_modules_done"
          syllabus={THERMAL_SYLLABUS}
          problems={THERMAL_WORKED_PROBLEMS}
          quiz={THERMAL_QUIZ}
        />
      )}
    </div>
  );
}
