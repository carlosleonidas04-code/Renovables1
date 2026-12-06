import { useMemo, useState } from 'react';
import { simulateBessDispatch } from '../../utils/energyPhysics';

export function BessCentralLab() {
  const [bessCapacityMwh, setBessCapacityMwh] = useState(40);
  const [demandScale, setDemandScale] = useState(1.0);
  const [cloudDip, setCloudDip] = useState(false);
  const [selectedHour, setSelectedHour] = useState(13);

  // Interactive Year 3 O&M PR diagnostic challenge
  const [prAnswer, setPrAnswer] = useState('');
  const [prDecision, setPrDecision] = useState<'ok' | 'intervene' | ''>('');
  const [prChecked, setPrChecked] = useState<null | boolean>(null);

  const sim = useMemo(
    () => simulateBessDispatch(bessCapacityMwh, demandScale, cloudDip),
    [bessCapacityMwh, demandScale, cloudDip]
  );

  const activeHourData = sim.hourly[selectedHour] ?? sim.hourly[12];
  const maxMw = 50;

  const handleCheckPr = () => {
    const val = parseFloat(prAnswer.replace(',', '.'));
    // 5994 / (45 * 180) = 0.74 -> 74% (< 75% requires O&M intervention)
    const ok = !Number.isNaN(val) && Math.abs(val - 74) <= 0.5 && prDecision === 'intervene';
    setPrChecked(ok);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: 24h SCADA Dispatch Chart */}
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Despacho SCADA 24 h: Parque Solar 45 MW (Modelo Caucete) + BESS
              </h3>
              <p className="text-xs text-slate-500">
                3° Año · Gestión de Centrales de Energías Renovables e Inmótica
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
              PR efectivo: {sim.performanceRatioPct}%
            </span>
          </div>

          {/* 24h Dispatch SVG */}
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px] font-mono text-slate-600">
              <span>Límite de subestación: 32 MW</span>
              <span>
                Hora {String(activeHourData.hour).padStart(2, '0')}:00 · Solar{' '}
                {activeHourData.solarMw} MW · Inyectada {activeHourData.gridExportMw} MW · BESS{' '}
                {activeHourData.bessSocPct}%
              </span>
            </div>

            <svg
              viewBox="0 0 600 220"
              className="w-full h-auto cursor-crosshair"
              role="img"
              aria-label="Gráfica SCADA de 24 horas de generación solar, demanda, límite de red y estado de carga BESS"
            >
              {/* Grid lines */}
              <line x1="44" y1="184" x2="580" y2="184" stroke="#94A3B8" strokeWidth="1.2" />
              <line x1="44" y1="16" x2="44" y2="184" stroke="#94A3B8" strokeWidth="1.2" />

              {/* Grid Export Cap 32 MW */}
              {(() => {
                const capY = 184 - (32 / maxMw) * 160;
                return (
                  <g>
                    <line
                      x1="44"
                      y1={capY}
                      x2="580"
                      y2={capY}
                      stroke="#64748B"
                      strokeDasharray="4 4"
                      strokeWidth="1.2"
                    />
                    <text
                      x="576"
                      y={capY - 4}
                      textAnchor="end"
                      fontSize="9.5"
                      fontFamily="IBM Plex Mono"
                      fill="#475569"
                    >
                      Tope Red 32 MW
                    </text>
                  </g>
                );
              })()}

              {/* Hourly Solar & Grid Export Bars */}
              {sim.hourly.map((pt) => {
                const barW = 16;
                const x = 52 + pt.hour * 22;
                const solarH = (pt.solarMw / maxMw) * 160;
                const exportH = (pt.gridExportMw / maxMw) * 160;
                const isSel = pt.hour === selectedHour;

                return (
                  <g
                    key={pt.hour}
                    onMouseEnter={() => setSelectedHour(pt.hour)}
                    onClick={() => setSelectedHour(pt.hour)}
                    className="cursor-pointer"
                  >
                    {/* Solar generated bar */}
                    <rect
                      x={x}
                      y={184 - solarH}
                      width={barW}
                      height={solarH}
                      fill="#FCD34D"
                      opacity={isSel ? 1 : 0.75}
                    />
                    {/* Delivered to grid bar */}
                    <rect
                      x={x + 4}
                      y={184 - exportH}
                      width={barW - 8}
                      height={exportH}
                      fill="#059669"
                    />
                    {pt.hour % 3 === 0 && (
                      <text
                        x={x + barW / 2}
                        y="198"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontFamily="IBM Plex Mono"
                        fill="#64748B"
                      >
                        {pt.hour}h
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Demand line */}
              <polyline
                fill="none"
                stroke="#0F172A"
                strokeWidth="2"
                points={sim.hourly
                  .map((pt) => {
                    const x = 60 + pt.hour * 22;
                    const y = 184 - (pt.demandMw / maxMw) * 160;
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />

              {/* BESS SoC overlay line */}
              <polyline
                fill="none"
                stroke="#0284C7"
                strokeWidth="2"
                strokeDasharray="4 2"
                points={sim.hourly
                  .map((pt) => {
                    const x = 60 + pt.hour * 22;
                    const y = 184 - (pt.bessSocPct / 100) * 140;
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />

              <text x="16" y="100" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#64748B" transform="rotate(-90 16 100)">
                Potencia [MW]
              </text>
            </svg>

            <div className="mt-2 flex flex-wrap gap-4 text-[11px] text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-amber-300 inline-block" /> Solar generada
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-emerald-600 inline-block" /> Inyectada útil a red
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 bg-slate-900 inline-block" /> Demanda objetivo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 border-t-2 border-dashed border-sky-600 inline-block" /> SoC BESS (%)
              </span>
            </div>
          </div>

          {/* KPI Summary */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Solar total diaria</span>
              <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                {sim.totalSolarMwh} <span className="text-xs font-normal text-slate-500">MWh</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Entregada a red</span>
              <p className="mt-0.5 font-mono text-lg font-bold text-emerald-700 tabular-nums">
                {sim.totalDeliveredMwh}{' '}
                <span className="text-xs font-normal text-slate-500">MWh</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Energía vertida (Curtailment)</span>
              <p
                className={`mt-0.5 font-mono text-lg font-bold tabular-nums ${
                  sim.totalCurtailedMwh > 15 ? 'text-rose-700' : 'text-slate-900'
                }`}
              >
                {sim.totalCurtailedMwh}{' '}
                <span className="text-xs font-normal text-slate-500">MWh</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Estado BESS (hora {selectedHour}h)</span>
              <p className="mt-0.5 font-mono text-lg font-bold text-sky-700 tabular-nums">
                {activeHourData.bessSocPct} %
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Control Deck */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h4 className="font-display text-sm font-bold text-slate-900">
            Operación de Almacenamiento BESS y Demanda
          </h4>

          <div className="mt-4 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="bess-cap">Capacidad del banco BESS</label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {bessCapacityMwh} MWh
                </span>
              </div>
              <input
                id="bess-cap"
                type="range"
                min={0}
                max={100}
                step={5}
                value={bessCapacityMwh}
                onChange={(e) => setBessCapacityMwh(Number(e.target.value))}
                className="mt-1.5 w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="bess-demand">Factor de demanda nocturna/industrial</label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {Math.round(demandScale * 100)} %
                </span>
              </div>
              <input
                id="bess-demand"
                type="range"
                min={0.6}
                max={1.3}
                step={0.05}
                value={demandScale}
                onChange={(e) => setDemandScale(Number(e.target.value))}
                className="mt-1.5 w-full accent-slate-800 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <label htmlFor="cloud-dip" className="text-xs font-medium text-slate-700 cursor-pointer">
                Simular nube pasajera al mediodía (13–14 h)
              </label>
              <input
                id="cloud-dip"
                type="checkbox"
                checked={cloudDip}
                onChange={(e) => setCloudDip(e.target.checked)}
                className="h-4 w-4 accent-amber-600 cursor-pointer"
              />
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
            <p className="font-semibold text-slate-900">Por qué BESS es el gran nicho de 2026–2027</p>
            <p className="mt-1">
              Sin baterías (0 MWh), cuando el parque de 45 MW supera el tope de la subestación al
              mediodía se pierde energía limpia (vertimiento). Con un banco BESS de 40–60 MWh, ese
              excedente se almacena y se despacha entre las 19 y 22 h cuando cae el sol y sube la
              demanda residencial.
            </p>
          </div>
        </div>

        {/* Year 3 O&M Diagnostic Exercise */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h4 className="font-display text-sm font-bold text-slate-900">
            Diagnóstico O&M (3° Año Gestión de Centrales)
          </h4>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Un parque de <strong className="font-mono text-slate-900">45 MW</strong> recibió{' '}
            <strong className="font-mono text-slate-900">180 HSP</strong> este mes (referencia{' '}
            <span className="font-mono">8.100 MWh</span>) pero inyectó{' '}
            <strong className="font-mono text-slate-900">5.994 MWh</strong>. Calculá su{' '}
            <code className="font-mono">PR (%)</code> y decidí acción O&M:
          </p>

          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div>
              <label htmlFor="pr-calc" className="block text-[11px] font-medium text-slate-600">
                Performance Ratio (%)
              </label>
              <input
                id="pr-calc"
                type="number"
                placeholder="Ej: 74"
                value={prAnswer}
                onChange={(e) => {
                  setPrAnswer(e.target.value);
                  setPrChecked(null);
                }}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-900 focus:border-amber-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pr-decision" className="block text-[11px] font-medium text-slate-600">
                Decisión técnica (&lt; 75%)
              </label>
              <select
                id="pr-decision"
                value={prDecision}
                onChange={(e) => {
                  setPrDecision(e.target.value as 'ok' | 'intervene' | '');
                  setPrChecked(null);
                }}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 focus:border-amber-600 focus:bg-white focus:outline-none"
              >
                <option value="">Elegir acción...</option>
                <option value="ok">Normal (sin intervención)</option>
                <option value="intervene">Exige intervención O&amp;M</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCheckPr}
            className="mt-3 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            Evaluar PR
          </button>

          {prChecked === true && (
            <p className="mt-2.5 text-xs font-medium text-emerald-700 leading-relaxed">
              ● Correcto: PR = 5.994 / 8.100 = 74% (&lt; 75%). Exige inspección de suciedad,
              termografía en strings o verificación de trackers.
            </p>
          )}
          {prChecked === false && (
            <p className="mt-2.5 text-xs font-medium text-rose-700 leading-relaxed">
              ✖ Dividí 5.994 MWh por (45 MW × 180 h = 8.100 MWh) y recordá el umbral crítico de
              75%.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
