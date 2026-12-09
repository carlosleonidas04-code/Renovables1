import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  LEGAL_QUIZ,
  LEGAL_REFERENCE,
  LEGAL_SYLLABUS,
  LEGAL_WORKED_PROBLEMS,
} from '../../data/legalFrameworkBookData';
import {
  calculateNetBilling,
  classifyEnergyProject,
  ProjectPathwayId,
  RENEWABLE_TARGETS,
  targetForYear,
} from '../../utils/legalFrameworkEngine';
import { CatedraExamPanel } from '../campus/CatedraExamPanel';
import { LabNote, Metric, NumberField } from '../campus/CampusWidgets';

export function LegalFrameworkMasterModule() {
  const [track, setTrack] = useState<'case' | 'exam'>('case');
  const [pathway, setPathway] = useState<ProjectPathwayId>('user-generator');
  const [year, setYear] = useState(2026);
  const [selfKwh, setSelfKwh] = useState(250);
  const [exported, setExported] = useState(182);
  const [imported, setImported] = useState(140);
  const decision = classifyEnergyProject(pathway);
  const target = targetForYear(year);
  const bill = calculateNetBilling({
    selfConsumedKwh: selfKwh,
    exportedKwh: exported,
    importedKwh: imported,
    retailArsPerKwh: 80,
    injectionArsPerKwh: 40,
    fixedChargeArs: 2500,
  });

  return (
    <div className="space-y-4">
      <header className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="font-mono text-[11px] font-semibold text-violet-800">MATERIA 3.04 · MARCO JURÍDICO</p>
        <h3 className="font-display text-base font-bold text-slate-900">Qué ley habilita el proyecto</h3>
        <p className="mt-1 text-xs text-slate-600">
          27.191 pone metas sobre el consumo eléctrico. 27.424 paga la inyección: no canjea kWh uno a uno.
        </p>
        <p className="mt-2 inline-flex items-center gap-2 text-[11px] text-slate-500">
          <BookOpen className="h-3.5 w-3.5" /> {LEGAL_REFERENCE}
        </p>
      </header>
      <div role="tablist" className="grid gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1.5 sm:grid-cols-2">
        {(
          [
            ['case', '1. Encuadre y factura'],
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
      {track === 'case' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <label className="block text-xs font-medium text-slate-700">
              Tipo de proyecto
              <select
                value={pathway}
                onChange={(event) => setPathway(event.target.value as ProjectPathwayId)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
              >
                <option value="user-generator">Techo que inyecta excedente</option>
                <option value="wholesale">Parque o gran usuario</option>
                <option value="efficiency">Solo eficiencia, sin generar</option>
                <option value="water-rights">Minihidráulica en canal de riego</option>
              </select>
            </label>
            <NumberField label="Año de consulta de la meta" value={year} min={2010} max={2035} step={1} onChange={setYear} />
            <p className="text-sm font-semibold text-slate-900">{decision.statute}</p>
            <p className="text-xs leading-relaxed text-slate-600">{decision.why}</p>
            <LabNote>{decision.sanJuanNote}</LabNote>
            <p className="text-xs text-slate-500">
              Meta vigente en {year}: {target ? `${target.minimumSharePct}% (${target.law})` : 'aún no empieza la escala'}.
            </p>
            <ul className="font-mono text-[11px] text-slate-500">
              {RENEWABLE_TARGETS.map((item) => (
                <li key={item.year}>
                  {item.year}: {item.minimumSharePct}%
                </li>
              ))}
            </ul>
          </section>
          <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <h4 className="text-sm font-bold">Factura didáctica · tarifa 80 / inyección 40 / fijo 2.500</h4>
            <NumberField label="Autoconsumo (kWh)" value={selfKwh} min={0} max={5000} step={1} onChange={setSelfKwh} />
            <NumberField label="Exportado (kWh)" value={exported} min={0} max={5000} step={1} onChange={setExported} />
            <NumberField label="Importado (kWh)" value={imported} min={0} max={5000} step={1} onChange={setImported} />
            <div className="grid gap-2 sm:grid-cols-2">
              <Metric label="Generación" value={`${bill.generationKwh.toFixed(0)} kWh`} hint="Autoconsumo + exportación" />
              <Metric label="A pagar" value={`${bill.totalArs.toFixed(0)} ARS`} hint="Importado × tarifa − exportado × inyección + fijo" />
            </div>
          </section>
        </div>
      )}
      {track === 'exam' && (
        <CatedraExamPanel
          storageKey="cent18_legal_modules_done"
          syllabus={LEGAL_SYLLABUS}
          problems={LEGAL_WORKED_PROBLEMS}
          quiz={LEGAL_QUIZ}
        />
      )}
    </div>
  );
}
