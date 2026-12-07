import { useMemo, useState } from 'react';
import {
  ARG_SECTOR_DEMAND_PCT,
  CO2_PER_CAPITA_BENCHMARK,
  HISTORICAL_WORLD_MATRIX,
  MATRIX_ARGENTINA_VS_WORLD,
  PILOT_LIGHT_BREAKDOWN,
  SADI_DAILY_CURVES,
} from '../../data/energyAuditBookData';
import {
  calculateElectricChainLosses,
  ChainMitigationState,
} from '../../utils/energyAuditEngine';

export function EnergyChainAndMatrixLab() {
  const [mitigations, setMitigations] = useState<ChainMitigationState>({
    combinedCycleGeneration: false,
    hvdcTransmission: false,
    distributionReinforcement: false,
    endUseEfficiency: false,
  });

  const [selectedHour, setSelectedHour] = useState<number>(20);
  const [matrixMode, setMatrixMode] = useState<'compare' | 'history'>('compare');
  const [pilotEliminated, setPilotEliminated] = useState<boolean>(false);

  const chainResult = useMemo(
    () => calculateElectricChainLosses(mitigations),
    [mitigations]
  );

  const activeSadiPoint =
    SADI_DAILY_CURVES.find((p) => p.hour === selectedHour) ??
    SADI_DAILY_CURVES.find((p) => p.hour === 20)!;

  const toggleMitigation = (key: keyof ChainMitigationState) => {
    setMitigations((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Build SVG polylines for SADI winter vs summer demand curve
  const sadiChart = useMemo(() => {
    const xMin = 48;
    const xMax = 550;
    const yTop = 26;
    const yBottom = 152;
    const minMw = 12000;
    const maxMw = 23500;

    const toX = (h: number) => xMin + (h / 23) * (xMax - xMin);
    const toY = (mw: number) =>
      yBottom - ((mw - minMw) / (maxMw - minMw)) * (yBottom - yTop);

    const winterPts = SADI_DAILY_CURVES.map(
      (p) => `${toX(p.hour).toFixed(1)},${toY(p.winterMw).toFixed(1)}`
    ).join(' ');
    const summerPts = SADI_DAILY_CURVES.map(
      (p) => `${toX(p.hour).toFixed(1)},${toY(p.summerMw).toFixed(1)}`
    ).join(' ');

    return { toX, toY, winterPts, summerPts };
  }, []);

  const summerGasTotal = pilotEliminated ? 1.55 : 2.05;

  return (
    <div className="space-y-6">
      {/* PANEL 1: Fossil Electric Chain Losses (ANDI Fig. 2) */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold text-emerald-700">
              ANDI / BCIE FIG. 2 · CASCADA DE PÉRDIDAS ELÉCTRICAS (100% PRIMARIA → TRABAJO ÚTIL)
            </p>
            <h4 className="mt-0.5 font-display text-base font-bold text-slate-900">
              Por qué ahorrar 1 kWh en uso final evita ~4,4 kWh de combustible primario
            </h4>
            <p className="mt-1 text-xs text-slate-600">
              Activá o desactivá medidas de mitigación en cada eslabón para comprobar cómo se recupera la energía útil respecto al escenario fósil convencional (22,8%).
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-right">
              <p className="text-[10.5px] font-medium text-slate-500">Energía Útil Final</p>
              <p className="font-mono text-lg font-bold text-emerald-700 tabular-nums">
                {chainResult.usefulEnergyPct.toFixed(1)}%
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-right">
              <p className="text-[10.5px] font-medium text-slate-500">Factor Multiplicador</p>
              <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                {chainResult.gainVsBaselineMultiplier.toFixed(2)}×
              </p>
            </div>
          </div>
        </div>

        {/* Mitigation checkboxes */}
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              {
                key: 'combinedCycleGeneration',
                title: 'Generación Ciclo Combinado',
                desc: 'Pérdida 60% → 42%',
              },
              {
                key: 'hvdcTransmission',
                title: 'Transmisión Alta Tensión',
                desc: 'Pérdida 5% → 3%',
              },
              {
                key: 'distributionReinforcement',
                title: 'Distribución Corta / Calibre',
                desc: 'Pérdida 25% → 12%',
              },
              {
                key: 'endUseEfficiency',
                title: 'Uso Final (LED + IE3 + VFD)',
                desc: 'Pérdida 20% → 10%',
              },
            ] as const
          ).map((item) => {
            const active = mitigations[item.key];
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={active}
                onClick={() => toggleMitigation(item.key)}
                className={`rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-emerald-600 bg-emerald-50 text-slate-900'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold">{item.title}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                      active
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {active ? 'ACTIVO' : 'BASE'}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[10.5px] text-slate-500">{item.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Interactive Loss Funnel SVG */}
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <svg
            viewBox="0 0 680 185"
            className="w-full h-auto"
            role="img"
            aria-label="Diagrama de cascada de pérdidas de energía eléctrica desde fuente primaria hasta trabajo útil"
          >
            <text
              x="16"
              y="18"
              fontSize="10.5"
              fontWeight="700"
              fill="#0F172A"
              fontFamily="IBM Plex Mono, sans-serif"
            >
              Cascada Energética por Eslabón (% de Energía Primaria Inicial = 100%)
            </text>

            {chainResult.stages.map((st, idx) => {
              const x = 16 + idx * 130;
              const barMaxH = 98;
              const usefulH = Math.max(8, (st.remainingUnits / 100) * barMaxH);
              const barY = 44 + (barMaxH - usefulH);
              const isLast = st.id === 'end-use';
              const fillColor = isLast
                ? '#059669'
                : idx === 0
                  ? '#334155'
                  : '#0284C7';

              return (
                <g key={st.id}>
                  {/* Ghost 100% baseline frame */}
                  <rect
                    x={x}
                    y={44}
                    width={106}
                    height={barMaxH}
                    rx="6"
                    fill="#E2E8F0"
                    fillOpacity="0.45"
                  />
                  {/* Remaining energy bar */}
                  <rect
                    x={x}
                    y={barY}
                    width={106}
                    height={usefulH}
                    rx="6"
                    fill={fillColor}
                  />
                  {/* Stage loss chip at top of ghost bar */}
                  {st.lossPctApplied > 0 && (
                    <text
                      x={x + 53}
                      y={37}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fill="#DC2626"
                      fontFamily="IBM Plex Mono, sans-serif"
                    >
                      −{st.lossPctApplied}% etapa (−{st.lossUnits.toFixed(1)})
                    </text>
                  )}
                  {/* Percentage value with halo above/inside bar */}
                  <text
                    x={x + 53}
                    y={Math.min(134, Math.max(60, barY + 18))}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill="#FFFFFF"
                    stroke={fillColor}
                    strokeWidth="2.5"
                    paintOrder="stroke"
                    fontFamily="IBM Plex Mono, sans-serif"
                  >
                    {st.remainingUnits.toFixed(1)}%
                  </text>
                  {/* Footer label */}
                  <text
                    x={x + 53}
                    y={159}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="700"
                    fill="#0F172A"
                    fontFamily="Inter, sans-serif"
                  >
                    {st.label.split(' ')[0]} {st.label.split(' ')[1] ?? ''}
                  </text>
                  <text
                    x={x + 53}
                    y={172}
                    textAnchor="middle"
                    fontSize="8.5"
                    fill="#64748B"
                    fontFamily="IBM Plex Mono, sans-serif"
                  >
                    {st.id === 'primary'
                      ? 'Entrada 100 u'
                      : isLast
                        ? 'Trabajo útil'
                        : `Quedan ${st.remainingUnits.toFixed(1)} u`}
                  </text>
                  {idx < chainResult.stages.length - 1 && (
                    <text
                      x={x + 118}
                      y={96}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fill="#64748B"
                    >
                      →
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* PANEL 2: Primary Energy Matrix Argentina vs World + CO2/capita */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold text-sky-700">
                MINEM / BEN ARGENTINA VS AIE MUNDIAL (PP. 26–28)
              </p>
              <h4 className="mt-0.5 font-display text-base font-bold text-slate-900">
                Matriz Primaria: Predominio del Gas en Argentina vs Carbón/Petróleo Global
              </h4>
            </div>

            <div className="flex rounded-lg border border-slate-200 bg-slate-100 p-0.5">
              <button
                type="button"
                onClick={() => setMatrixMode('compare')}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  matrixMode === 'compare'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600'
                }`}
              >
                AR vs Mundo
              </button>
              <button
                type="button"
                onClick={() => setMatrixMode('history')}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  matrixMode === 'history'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600'
                }`}
              >
                Evolución 1850–2040
              </button>
            </div>
          </div>

          {matrixMode === 'compare' ? (
            <div className="mt-4 space-y-2.5">
              {MATRIX_ARGENTINA_VS_WORLD.map((row) => (
                <div key={row.source} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">{row.source}</span>
                    <span className="font-mono text-[11px] text-slate-600 tabular-nums">
                      AR <strong className="text-sky-700">{row.argentinaPct}%</strong> · Mundo{' '}
                      <strong className="text-slate-900">{row.worldPct}%</strong>
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${Math.min(100, row.argentinaPct * 1.65)}%`,
                          backgroundColor: '#0284C7',
                        }}
                      />
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${Math.min(100, row.worldPct * 1.65)}%`,
                          backgroundColor: '#64748B',
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-4 pt-1 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-sky-600 inline-block" /> Argentina (Gas 55% + Petróleo 30% = 85% hidrocarburos)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-xs bg-slate-500 inline-block" /> Promedio Mundial (Petróleo 31% + Carbón 29%)
                </span>
              </div>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-mono text-[10.5px]">
                    <th className="py-2 pr-2">Año</th>
                    <th className="py-2 px-2">Biomasa</th>
                    <th className="py-2 px-2">Carbón</th>
                    <th className="py-2 px-2">Petróleo</th>
                    <th className="py-2 px-2">Gas</th>
                    <th className="py-2 pl-2">Nuclear + Renov.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                  {HISTORICAL_WORLD_MATRIX.map((h) => (
                    <tr key={h.year} className="hover:bg-slate-50">
                      <td className="py-2 pr-2 font-bold text-slate-900">{h.year}</td>
                      <td className="py-2 px-2 text-lime-700">{h.biomassPct}%</td>
                      <td className="py-2 px-2 text-slate-800">{h.coalPct}%</td>
                      <td className="py-2 px-2 text-slate-700">{h.oilPct}%</td>
                      <td className="py-2 px-2 text-sky-700">{h.gasPct}%</td>
                      <td className="py-2 pl-2 font-bold text-emerald-700">
                        {h.nuclearAndRenewPct}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-[11px] text-slate-500">
                *Proyección AIE citada en Manual MINEM p. 26: las transiciones energéticas toman décadas e implican convivir múltiples fuentes mientras crecen renovables + eficiencia.
              </p>
            </div>
          )}
        </div>

        {/* Sector Demand & CO2/capita + UNSAM Pilot Light */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="font-mono text-[11px] font-semibold text-amber-700">
              DEMANDA FINAL Y HUELLA CO₂ PER CÁPITA (MINEM P. 28)
            </p>
            <h4 className="mt-0.5 font-display text-sm font-bold text-slate-900">
              Consumo por Sector en Argentina y Emisiones Comparadas
            </h4>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {ARG_SECTOR_DEMAND_PCT.map((s) => (
                <div
                  key={s.sector}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2"
                >
                  <span className="block text-[11px] text-slate-600">{s.sector}</span>
                  <span className="font-mono text-base font-bold text-slate-900 tabular-nums">
                    {s.pct}%
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 space-y-1.5">
              {CO2_PER_CAPITA_BENCHMARK.map((c) => (
                <div key={c.country} className="flex items-center gap-2 text-xs">
                  <span className="w-36 shrink-0 truncate text-slate-700">{c.country}</span>
                  <div className="flex-1 h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(c.kgCo2PerCapita / 16500) * 100}%`,
                        backgroundColor: c.color,
                      }}
                    />
                  </div>
                  <span className="w-16 text-right font-mono text-[11px] font-bold text-slate-800 tabular-nums">
                    {(c.kgCo2PerCapita / 1000).toFixed(1)} t
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* UNSAM Standing Pilot Light Simulator */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] font-semibold text-rose-700">
                  DR. SALVADOR GIL (UNSAM · MINEM P. 19)
                </p>
                <h4 className="mt-0.5 font-display text-sm font-bold text-slate-900">
                  Consumo Estival de Gas Doméstico y Llama Piloto (24%)
                </h4>
              </div>
              <button
                type="button"
                aria-pressed={pilotEliminated}
                onClick={() => setPilotEliminated((v) => !v)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                  pilotEliminated
                    ? 'bg-emerald-700 text-white'
                    : 'bg-rose-700 text-white hover:bg-rose-800'
                }`}
              >
                {pilotEliminated ? 'Piloto Apagado (−24%)' : 'Apagar Piloto'}
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {PILOT_LIGHT_BREAKDOWN.map((item) => {
                const isPilot = item.label.includes('Piloto');
                const val = isPilot && pilotEliminated ? 0 : item.m3PerDay;
                return (
                  <div key={item.label} className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span
                        className={
                          isPilot && pilotEliminated
                            ? 'line-through text-slate-400'
                            : 'text-slate-700 font-medium'
                        }
                      >
                        {item.label}
                      </span>
                      <span className="font-mono font-bold tabular-nums text-slate-900">
                        {val.toFixed(2)} m³/día ({isPilot && pilotEliminated ? '0%' : `${item.pct}%`})
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${(val / 2.05) * 100}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700 font-mono tabular-nums">
              Total verano: <strong>{summerGasTotal.toFixed(2)} m³/día</strong>{' '}
              {pilotEliminated
                ? '→ Ahorra 182,5 m³/año solo eliminando la llama piloto permanente.'
                : '→ 0,50 m³/d se queman 24 h sin calentar agua útil.'}
            </p>
          </div>
        </div>
      </div>

      {/* PANEL 3: Argentine SADI Daily Curves (Winter vs Summer Peaks) */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold text-slate-500">
              RED ELÉCTRICA SADI · TRANSMISIÓN 500–132 kV Y CURVAS DE DEMANDA (MINEM PP. 32–35)
            </p>
            <h4 className="mt-0.5 font-display text-base font-bold text-slate-900">
              Curva Diaria Argentina: Pico Invernal (19–20 h) vs Pico Estival de Climatización (21–23 h)
            </h4>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-mono shrink-0">
            <span className="rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 font-semibold text-sky-800">
              Hora {String(selectedHour).padStart(2, '0')}:00 · Invierno{' '}
              {activeSadiPoint.winterMw.toLocaleString('es-AR')} MW
            </span>
            <span className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 font-semibold text-amber-800">
              Verano {activeSadiPoint.summerMw.toLocaleString('es-AR')} MW
            </span>
          </div>
        </div>

        <div className="mt-3">
          <label className="flex items-center justify-between text-xs text-slate-700">
            <span>Explorar hora del día (00:00 – 23:00 h):</span>
            <span className="font-mono font-bold text-slate-900">
              {String(selectedHour).padStart(2, '0')}:00 h
            </span>
          </label>
          <input
            type="range"
            min={0}
            max={23}
            step={1}
            value={selectedHour}
            onChange={(e) => {
              const raw = Number(e.target.value);
              const closest = SADI_DAILY_CURVES.reduce((prev, curr) =>
                Math.abs(curr.hour - raw) < Math.abs(prev.hour - raw) ? curr : prev
              );
              setSelectedHour(closest.hour);
            }}
            className="mt-1 w-full accent-slate-900 cursor-pointer"
          />
        </div>

        <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <svg
            viewBox="0 0 580 180"
            className="w-full h-auto"
            role="img"
            aria-label="Curvas horarias de demanda eléctrica del SADI en invierno y verano"
          >
            {[14000, 18000, 22000].map((mw) => {
              const y = sadiChart.toY(mw);
              return (
                <g key={mw}>
                  <line x1="48" y1={y} x2="552" y2={y} stroke="#CBD5E1" strokeDasharray="3 3" />
                  <text
                    x="42"
                    y={y + 3}
                    textAnchor="end"
                    fontSize="9"
                    fill="#64748B"
                    fontFamily="IBM Plex Mono, sans-serif"
                  >
                    {(mw / 1000).toFixed(0)}k
                  </text>
                </g>
              );
            })}

            {/* Winter line */}
            <polyline
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.5"
              points={sadiChart.winterPts}
            />
            {/* Summer line */}
            <polyline
              fill="none"
              stroke="#D97706"
              strokeWidth="2.5"
              points={sadiChart.summerPts}
            />

            {/* Selected Hour Vertical Marker */}
            <line
              x1={sadiChart.toX(activeSadiPoint.hour)}
              y1="20"
              x2={sadiChart.toX(activeSadiPoint.hour)}
              y2="156"
              stroke="#0F172A"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
            <circle
              cx={sadiChart.toX(activeSadiPoint.hour)}
              cy={sadiChart.toY(activeSadiPoint.winterMw)}
              r="4.5"
              fill="#0284C7"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <circle
              cx={sadiChart.toX(activeSadiPoint.hour)}
              cy={sadiChart.toY(activeSadiPoint.summerMw)}
              r="4.5"
              fill="#D97706"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />

            {/* Hour axis ticks */}
            {[0, 4, 8, 12, 16, 20, 23].map((h) => (
              <text
                key={h}
                x={sadiChart.toX(h)}
                y="170"
                textAnchor="middle"
                fontSize="9"
                fill="#475569"
                fontFamily="IBM Plex Mono, sans-serif"
              >
                {h}h
              </text>
            ))}

            {/* Legend */}
            <text
              x="54"
              y="16"
              fontSize="9.5"
              fontWeight="700"
              fill="#0284C7"
              fontFamily="IBM Plex Mono, sans-serif"
            >
              ● Invierno (pico iluminación/calefacción 19–20 h)
            </text>
            <text
              x="315"
              y="16"
              fontSize="9.5"
              fontWeight="700"
              fill="#D97706"
              fontFamily="IBM Plex Mono, sans-serif"
            >
              ● Verano (meseta diurna + pico A.A. 21–23 h)
            </text>
          </svg>
        </div>

        <p className="mt-2 text-xs text-slate-600">
          Infraestructura SADI (MINEM pp. 32–34): Generación ~64,7% fósil · 30,4% hidráulica · 4,6% nuclear · ~14.500 km de redes de alta tensión (500/330/220/132 kV) hasta distribución 380/220 V 50 Hz.
        </p>
      </div>
    </div>
  );
}
