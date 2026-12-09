import { useMemo, useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  BIOMASS_QUIZ,
  BIOMASS_REFERENCE,
  BIOMASS_SYLLABUS,
  BIOMASS_WORKED_PROBLEMS,
} from '../../data/biomassBookData';
import {
  FEEDSTOCKS,
  FeedstockSpec,
  mixCarbonNitrogen,
  sizeRuralDigester,
  usefulBoilerHeatMj,
} from '../../utils/biomassEngine';
import { CatedraExamPanel } from '../campus/CatedraExamPanel';
import { LabNote, Metric, NumberField } from '../campus/CampusWidgets';

const CN_LABEL = {
  optimal: 'Ventana 20–30',
  'nitrogen-rich': 'Sobran nitrógeno: riesgo de amoníaco',
  'carbon-rich': 'Sobra carbono: digiere lento',
  undefined: 'Sin nitrógeno medible',
} as const;

export function BiomassMasterModule() {
  const [track, setTrack] = useState<'digester' | 'fuel' | 'exam'>('digester');
  const [feedstockId, setFeedstockId] = useState<FeedstockSpec['id']>('cattle');
  const [freshKg, setFreshKg] = useState(100);
  const [waterRatio, setWaterRatio] = useState(1);
  const [hrt, setHrt] = useState(30);
  const [cattleKg, setCattleKg] = useState(100);
  const [strawKg, setStrawKg] = useState(10);
  const [dryPci, setDryPci] = useState(18);
  const [moisture, setMoisture] = useState(0.2);
  const spec = FEEDSTOCKS.find((item) => item.id === feedstockId) ?? FEEDSTOCKS[0];

  const digester = useMemo(
    () =>
      sizeRuralDigester({
        feedstockId,
        freshKgPerDay: freshKg,
        waterToFreshRatio: waterRatio,
        hrtDays: hrt,
        methaneFraction: 0.6,
        thermalEfficiency: 0.55,
        electricalEfficiency: 0.3,
        vsDestruction: 0.5,
      }),
    [feedstockId, freshKg, waterRatio, hrt]
  );
  const mix = mixCarbonNitrogen([
    { feedstockId: 'cattle', freshKg: cattleKg },
    { feedstockId: 'straw', freshKg: strawKg },
  ]);
  const boiler = usefulBoilerHeatMj(100, dryPci, moisture, 0.8);

  return (
    <div className="space-y-4">
      <header className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="font-mono text-[11px] font-semibold text-lime-800">MATERIA 2.05 · BIOMASA</p>
        <h3 className="font-display text-base font-bold text-slate-900">
          Del residuo cuyano al metro cúbico de biogás
        </h3>
        <p className="mt-1 text-xs text-slate-600">
          Humedad, C/N y digestor rural. Los rendimientos son didácticos (FAO / INTA), no un ensayo del sustrato.
        </p>
        <p className="mt-2 inline-flex items-center gap-2 text-[11px] text-slate-500">
          <BookOpen className="h-3.5 w-3.5" /> {BIOMASS_REFERENCE}
        </p>
      </header>
      <div role="tablist" className="grid gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1.5 sm:grid-cols-3">
        {(
          [
            ['digester', '1. Digestor'],
            ['fuel', '2. Humedad y C/N'],
            ['exam', '3. Programa y examen'],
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

      {track === 'digester' && (
        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <label className="block text-xs font-medium text-slate-700">
              Sustrato
              <select
                value={feedstockId}
                onChange={(event) => setFeedstockId(event.target.value as FeedstockSpec['id'])}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
              >
                {FEEDSTOCKS.filter((item) => item.id !== 'straw').map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <NumberField label="kg frescos / día" value={freshKg} min={0} max={5000} step={10} onChange={setFreshKg} />
            <NumberField label="Agua : fresco" value={waterRatio} min={0} max={3} step={0.1} onChange={setWaterRatio} />
            <NumberField label="TRH (días)" value={hrt} min={5} max={60} step={1} onChange={setHrt} />
            <LabNote>{spec.regionalNote} Metano fijo en 60%, cocina 55%, grupo electrógeno 30%.</LabNote>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Metric label="Volumen del digestor" value={`${digester.digesterVolumeM3.toFixed(1)} m³`} hint="Caudal de mezcla × TRH" />
            <Metric label="Biogás" value={`${digester.biogasM3PerDay.toFixed(2)} m³/día`} />
            <Metric label="Calor útil" value={`${digester.thermalKwhPerDay.toFixed(2)} kWh/día`} hint="Después de la cocina" />
            <Metric label="Electricidad" value={`${digester.electricalKwhPerDay.toFixed(2)} kWh/día`} hint="Después del grupo" />
            <Metric label="Digestato" value={`${digester.digestateKgPerDay.toFixed(1)} kg/día`} hint="No es un residuo nulo" />
          </div>
        </div>
      )}

      {track === 'fuel' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <h4 className="text-sm font-bold">Leña o poda en caldera</h4>
            <NumberField label="PCI seco (MJ/kg)" value={dryPci} min={5} max={25} step={0.1} onChange={setDryPci} />
            <NumberField label="Humedad (fracción)" value={moisture} min={0} max={0.6} step={0.05} onChange={setMoisture} />
            <Metric
              label="Calor útil de 100 kg al 80%"
              value={`${boiler.usefulMj.toFixed(0)} MJ`}
              hint={`PCI tal cual ${boiler.pciAsReceivedMjPerKg.toFixed(2)} MJ/kg`}
            />
          </section>
          <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <h4 className="text-sm font-bold">Mezcla bovino + poda</h4>
            <NumberField label="Estiércol bovino (kg)" value={cattleKg} min={0} max={5000} step={10} onChange={setCattleKg} />
            <NumberField label="Poda seca (kg)" value={strawKg} min={0} max={500} step={1} onChange={setStrawKg} />
            <Metric
              label="C/N"
              value={mix.ratio === null ? '—' : mix.ratio.toFixed(1)}
              hint={CN_LABEL[mix.band]}
            />
            <LabNote>No se promedian los C/N. Se suman los carbonos y se dividen por los nitrógenos.</LabNote>
          </section>
        </div>
      )}

      {track === 'exam' && (
        <CatedraExamPanel
          storageKey="cent18_biomass_modules_done"
          syllabus={BIOMASS_SYLLABUS}
          problems={BIOMASS_WORKED_PROBLEMS}
          quiz={BIOMASS_QUIZ}
        />
      )}
    </div>
  );
}
