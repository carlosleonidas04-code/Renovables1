import { useMemo, useState } from 'react';
import {
  SOLAR_FAULT_SCENARIOS,
  SOLAR_INSTRUMENT_GUIDE,
} from '../../data/solarManualBookData';
import {
  generatePreventiveMaintenancePlan,
  SystemCategory,
} from '../../utils/solarManualEngine';

export function SolarMaintenanceDiagnosticsLab() {
  const [category, setCategory] = useState<SystemCategory>('offgrid');
  const [installedPowerW, setInstalledPowerW] = useState(1500);
  const [capexUsd, setCapexUsd] = useState(4500);
  const [selectedFaultId, setSelectedFaultId] = useState<string>(SOLAR_FAULT_SCENARIOS[0].id);

  const plan = useMemo(
    () => generatePreventiveMaintenancePlan(category, installedPowerW, capexUsd),
    [category, installedPowerW, capexUsd]
  );

  const selectedFault =
    SOLAR_FAULT_SCENARIOS.find((f) => f.id === selectedFaultId) ?? SOLAR_FAULT_SCENARIOS[0];

  return (
    <div className="space-y-6">
      {/* PART 1: Preventive Maintenance Scheduler (§2.1.1, §2.9-2.10, §1.5.14) */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <p className="font-mono text-[11px] font-semibold text-emerald-700">
              BLOQUES 2.1–2.12 · PLANIFICADOR DE MANTENIMIENTO PREVENTIVO Y OPEX
            </p>
            <h4 className="font-display text-base font-bold text-slate-900">
              Frecuencias Obligatorias (6 vs 12 meses), Protocolos y Presupuesto Anual 1%–3%
            </h4>
          </div>
          <span
            className={`rounded-md border px-2.5 py-1 font-mono text-xs font-bold ${
              plan.generalInspectionMonths === 6
                ? 'border-amber-300 bg-amber-50 text-amber-900'
                : 'border-sky-300 bg-sky-50 text-sky-900'
            }`}
          >
            Inspección general: cada {plan.generalInspectionMonths} meses
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <div>
              <label htmlFor="om-cat" className="block text-xs font-medium text-slate-700">
                Tipología de instalación (§2.1.1)
              </label>
              <select
                id="om-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as SystemCategory)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800"
              >
                <option value="offgrid">Aislada FV (umbral 750 W)</option>
                <option value="offgrid-wind">Aislada Híbrida FV + Eólica</option>
                <option value="grid-tied">Conectada a Red (umbral 5.000 W)</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="om-pow">Potencia instalada</label>
                <span className="font-mono font-semibold tabular-nums">
                  {installedPowerW.toLocaleString('es-AR')} W
                </span>
              </div>
              <input
                id="om-pow"
                type="range"
                min={300}
                max={15000}
                step={150}
                value={installedPowerW}
                onChange={(e) => setInstalledPowerW(Number(e.target.value))}
                className="mt-1 w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="om-capex">Inversión inicial (CAPEX)</label>
                <span className="font-mono font-semibold tabular-nums">
                  USD {capexUsd.toLocaleString('es-AR')}
                </span>
              </div>
              <input
                id="om-capex"
                type="range"
                min={1000}
                max={30000}
                step={500}
                value={capexUsd}
                onChange={(e) => setCapexUsd(Number(e.target.value))}
                className="mt-1 w-full accent-slate-800 cursor-pointer"
              />
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-xs">
              <p className="font-semibold text-slate-900">{plan.classificationLabel}</p>
              <div className="flex items-baseline justify-between border-t border-slate-200 pt-2">
                <span className="text-slate-600">Presupuesto O&amp;M anual (1%–3%):</span>
                <span className="font-mono font-bold text-emerald-700 tabular-nums">
                  USD {plan.annualOmCostLowUsd}–{plan.annualOmCostHighUsd}/año
                </span>
              </div>
              <p className="text-[11px] text-amber-800">
                ▲ Lavar captadores solo con agua limpia: hasta {plan.soilingLossPctMax}% de pérdida por suciedad.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {plan.tasks.map((t) => (
              <div
                key={`${t.subsystem}-${t.intervalMonths}-${t.task.slice(0, 14)}`}
                className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">{t.subsystem}</span>
                  <span className="font-mono text-[11px] font-bold text-sky-700">
                    Cada {t.intervalMonths} m
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-700">{t.task}</p>
                <p className="text-[11px] leading-relaxed text-amber-900 font-medium">
                  ▸ {t.criticalRule}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PART 2: Corrective Maintenance & Fault Triage (§3.1–3.5) */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="border-b border-slate-100 pb-3">
          <p className="font-mono text-[11px] font-semibold text-rose-700">
            BLOQUES 3.1–3.5 · DIAGNÓSTICO SISTEMÁTICO DE AVERÍAS EN CAMPO
          </p>
          <h4 className="font-display text-base font-bold text-slate-900">
            Árbol de Triage por Síntoma del Usuario (Descarte Secuencial sin Cambios Ciegos)
          </h4>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-2">
            {SOLAR_FAULT_SCENARIOS.map((fault) => {
              const active = fault.id === selectedFault.id;
              return (
                <button
                  key={fault.id}
                  type="button"
                  onClick={() => setSelectedFaultId(fault.id)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-rose-600 bg-white ring-1 ring-rose-600'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <p className="font-mono text-[10.5px] font-semibold text-rose-700">
                    {fault.priority}
                  </p>
                  <h5 className="mt-0.5 text-xs font-bold leading-snug text-slate-900">
                    {fault.symptom}
                  </h5>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-4">
            <div className="border-b border-slate-200 pb-3">
              <span className="font-mono text-[11px] font-bold text-rose-700">
                {selectedFault.priority}
              </span>
              <h5 className="mt-1 font-display text-sm font-bold text-slate-900">
                {selectedFault.symptom}
              </h5>
              <p className="mt-1 text-xs text-slate-600">
                <strong className="text-slate-800">Instrumento principal:</strong>{' '}
                {selectedFault.primaryInstrument}
              </p>
            </div>

            <div>
              <h6 className="text-xs font-bold text-slate-900">Causas Probables</h6>
              <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                {selectedFault.probableCauses.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <span className="font-mono text-amber-700">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h6 className="text-xs font-bold text-slate-900">Metodología Secuencial de Ensayo</h6>
              <ol className="mt-1.5 space-y-1.5 text-xs text-slate-700">
                {selectedFault.diagnosticSteps.map((st, idx) => (
                  <li
                    key={st}
                    className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2"
                  >
                    <span className="font-mono font-bold text-sky-700">{idx + 1}.</span>
                    <span>{st}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs">
              <p className="font-mono text-[10px] font-bold text-emerald-800">
                ● ACCIÓN CORRECTIVA RECOMENDADA
              </p>
              <p className="mt-1 text-emerald-950">{selectedFault.correctiveAction}</p>
            </div>
          </div>
        </div>
      </div>

      {/* PART 3: Instrumentation & Safety Reference (§1.2.8 & §2.2.1) */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="border-b border-slate-100 pb-3">
          <p className="font-mono text-[11px] font-semibold text-sky-700">
            BLOQUES 1.2.8 &amp; 2.2.1 · INSTRUMENTACIÓN RADIOMÉTRICA Y ELÉCTRICA
          </p>
          <h4 className="font-display text-base font-bold text-slate-900">
            Reglas de Conexión y Tolerancias Normalizadas (OMM / CAT III)
          </h4>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SOLAR_INSTRUMENT_GUIDE.map((inst) => (
            <div
              key={inst.id}
              className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-1.5"
            >
              <span className="font-mono text-[10.5px] font-semibold text-amber-700">
                {inst.sectionRef}
              </span>
              <h5 className="text-xs font-bold text-slate-900">{inst.name}</h5>
              <p className="text-[11.5px] leading-relaxed text-slate-700">{inst.measures}</p>
              <p className="text-[11px] leading-relaxed text-sky-900 font-medium">
                Conexión: {inst.connectionRule}
              </p>
              <p className="text-[11px] text-slate-500">{inst.precisionOrLimit}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
