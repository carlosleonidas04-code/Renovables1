import { useMemo, useState } from 'react';
import {
  ARG_RESIDENTIAL_ELECTRIC_BREAKDOWN,
  AUDIT_FINANCIAL_PRESETS,
  IRAM_EFFICIENCY_SCALE,
} from '../../data/energyAuditBookData';
import {
  calculateFinancialMetrics,
  calculateHouseholdUreSavings,
  THERMAL_HEATING_KCAL_PER_H_M3,
} from '../../utils/energyAuditEngine';

export function HouseholdUreAndFinancialLab() {
  // Part A: MINEM Household URE & IRAM Label Audit
  const [lampCount, setLampCount] = useState(10);
  const [oldLampW, setOldLampW] = useState(60);
  const [newLampW, setNewLampW] = useState(18);
  const [lampHoursPerDay, setLampHoursPerDay] = useState(5);
  const [upgradeFridge, setUpgradeFridge] = useState(true);
  const [upgradeAc, setUpgradeAc] = useState(true);
  const [acSetpointC, setAcSetpointC] = useState(24);
  const [dirtyFilter, setDirtyFilter] = useState(false);
  const [eliminateStandby, setEliminateStandby] = useState(false);
  const [eliminatePilot, setEliminatePilot] = useState(true);
  const [roomM3, setRoomM3] = useState(56);

  // Part B: Financial VAN / TIR / Payback Evaluator (ANDI Manual)
  const [selectedPresetId, setSelectedPresetId] = useState<string>('luz-y-energia');
  const [capexUsd, setCapexUsd] = useState(13824.88);
  const [annualGrossUsd, setAnnualGrossUsd] = useState(4927.5);
  const [annualOmUsd, setAnnualOmUsd] = useState(0);
  const [years, setYears] = useState(10);
  const [discountRatePct, setDiscountRatePct] = useState(3);
  const [degradationPct, setDegradationPct] = useState(0);

  const ure = useMemo(
    () =>
      calculateHouseholdUreSavings({
        lampCount,
        oldLampW,
        newLampW,
        lampHoursPerDay,
        upgradeFridgeDtoA: upgradeFridge,
        upgradeAcDtoA: upgradeAc,
        acSetpointC,
        dirtyAcFilter: dirtyFilter,
        eliminateStandby,
        eliminateGasPilot: eliminatePilot,
        monthlyBaseElectricityKwh: 300,
      }),
    [
      lampCount,
      oldLampW,
      newLampW,
      lampHoursPerDay,
      upgradeFridge,
      upgradeAc,
      acSetpointC,
      dirtyFilter,
      eliminateStandby,
      eliminatePilot,
    ]
  );

  const fin = useMemo(
    () =>
      calculateFinancialMetrics({
        capexUsd,
        annualGrossSavingsUsd: annualGrossUsd,
        annualOmUsd,
        years,
        discountRatePct,
        annualDegradationPct: degradationPct,
      }),
    [capexUsd, annualGrossUsd, annualOmUsd, years, discountRatePct, degradationPct]
  );

  const activePreset = AUDIT_FINANCIAL_PRESETS.find(
    (p) => p.id === selectedPresetId
  );

  const applyPreset = (presetId: string) => {
    const p = AUDIT_FINANCIAL_PRESETS.find((item) => item.id === presetId);
    if (!p) return;
    setSelectedPresetId(p.id);
    setCapexUsd(p.capexUsd);
    setAnnualGrossUsd(p.annualGrossSavingsUsd);
    setAnnualOmUsd(p.annualOmUsd);
    setYears(p.years);
    setDiscountRatePct(p.discountRatePct);
    setDegradationPct(p.annualDegradationPct);
  };

  // Cumulative Discounted Cashflow SVG scaling
  const cashflowChart = useMemo(() => {
    const rows = fin.cashflows;
    const minVal = Math.min(...rows.map((r) => r.cumulativeDiscountedUsd), -1000);
    const maxVal = Math.max(...rows.map((r) => r.cumulativeDiscountedUsd), 1000);
    const span = Math.max(1, maxVal - minVal);
    const xStart = 54;
    const xEnd = 560;
    const yTop = 24;
    const yBottom = 154;
    const zeroY = yTop + ((maxVal - 0) / span) * (yBottom - yTop);
    const barW = Math.max(8, Math.min(26, (xEnd - xStart) / rows.length - 4));

    const toY = (v: number) => yTop + ((maxVal - v) / span) * (yBottom - yTop);
    return { rows, zeroY, barW, xStart, xEnd, toY };
  }, [fin.cashflows]);

  return (
    <div className="space-y-6">
      {/* PART A: MINEM Argentine Household URE & IRAM Label Audit */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold text-emerald-700">
                MINEM / FVSA / IAPG (PP. 46, 58–66)
              </p>
              <h4 className="mt-0.5 font-display text-base font-bold text-slate-900">
                Auditoría Domiciliaria Argentina e Impacto Etiqueta IRAM
              </h4>
              <p className="mt-0.5 text-xs text-slate-600">
                Base MINEM p. 60: 10 lámparas + heladera D→A + A.A. D→A a 24 °C = <strong>1.147 kWh/año y 610 kg CO₂/año</strong>.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <div className="flex justify-between text-xs">
                <span>Lámparas reemplazadas (60→18 W)</span>
                <span className="font-mono font-bold tabular-nums">{lampCount} u</span>
              </div>
              <input
                type="range"
                min={0}
                max={20}
                step={1}
                value={lampCount}
                onChange={(e) => setLampCount(Number(e.target.value))}
                className="mt-1 w-full accent-slate-900 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span>Encendido diario iluminación</span>
                <span className="font-mono font-bold tabular-nums">{lampHoursPerDay} h/d</span>
              </div>
              <input
                type="range"
                min={1}
                max={12}
                step={1}
                value={lampHoursPerDay}
                onChange={(e) => setLampHoursPerDay(Number(e.target.value))}
                className="mt-1 w-full accent-slate-900 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span>Consigna A.A. Verano (Ideal 24 °C)</span>
                <span
                  className={`font-mono font-bold tabular-nums ${
                    acSetpointC < 24 ? 'text-rose-700' : 'text-emerald-700'
                  }`}
                >
                  {acSetpointC} °C
                </span>
              </div>
              <input
                type="range"
                min={18}
                max={26}
                step={1}
                value={acSetpointC}
                onChange={(e) => setAcSetpointC(Number(e.target.value))}
                className="mt-1 w-full accent-amber-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span>Volumen ambiente calefacción</span>
                <span className="font-mono font-bold tabular-nums">
                  {roomM3} m³ ({roomM3 * THERMAL_HEATING_KCAL_PER_H_M3} kcal/h)
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={120}
                step={4}
                value={roomM3}
                onChange={(e) => setRoomM3(Number(e.target.value))}
                className="mt-1 w-full accent-slate-900 cursor-pointer"
              />
            </div>
          </div>

          {/* Toggle switches */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              {
                label: 'Heladera D → A (−290 kWh/a)',
                active: upgradeFridge,
                onClick: () => setUpgradeFridge((v) => !v),
              },
              {
                label: 'A.A. D → A (−90 kWh/a)',
                active: upgradeAc,
                onClick: () => setUpgradeAc((v) => !v),
              },
              {
                label: 'Apagar Standby (8% hogar)',
                active: eliminateStandby,
                onClick: () => setEliminateStandby((v) => !v),
              },
              {
                label: 'Sin piloto gas (24% verano)',
                active: eliminatePilot,
                onClick: () => setEliminatePilot((v) => !v),
              },
              {
                label: dirtyFilter ? 'Filtro sucio (+10% A.A.)' : 'Filtro A.A. limpio',
                active: dirtyFilter,
                danger: true,
                onClick: () => setDirtyFilter((v) => !v),
              },
              {
                label: 'Reset Preset MINEM (1.147 kWh)',
                active: false,
                onClick: () => {
                  setLampCount(10);
                  setOldLampW(60);
                  setNewLampW(18);
                  setLampHoursPerDay(5);
                  setUpgradeFridge(true);
                  setUpgradeAc(true);
                  setAcSetpointC(24);
                  setDirtyFilter(false);
                  setEliminateStandby(false);
                  setEliminatePilot(true);
                },
              },
            ].map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={btn.onClick}
                className={`rounded-lg border px-2.5 py-2 text-left font-semibold transition-colors cursor-pointer ${
                  btn.danger && btn.active
                    ? 'border-rose-400 bg-rose-50 text-rose-900'
                    : btn.active
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-1">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
              <span className="block text-[10.5px] font-medium text-emerald-800">
                Ahorro Eléctrico
              </span>
              <span className="font-mono text-base font-bold text-emerald-900 tabular-nums">
                {ure.totalElectricitySavedKwhYr.toFixed(0)} kWh/a
              </span>
            </div>
            <div className="rounded-lg border border-sky-200 bg-sky-50 p-3">
              <span className="block text-[10.5px] font-medium text-sky-800">
                CO₂ Evitado (0,532)
              </span>
              <span className="font-mono text-base font-bold text-sky-900 tabular-nums">
                {ure.co2AvoidedKgYr.toFixed(0)} kg/a
              </span>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
              <span className="block text-[10.5px] font-medium text-amber-800">
                Gas Piloto Evitado
              </span>
              <span className="font-mono text-base font-bold text-amber-900 tabular-nums">
                {ure.gasPilotSavedM3Yr.toFixed(0)} m³/a
              </span>
            </div>
          </div>

          {ure.acHabitPenaltyKwhYr > 0 && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-900">
              Alerta URE: bajar termostato de 24 °C (+7%/°C) o descuidar filtros (+10%) penaliza{' '}
              <strong>−{ure.acHabitPenaltyKwhYr.toFixed(0)} kWh/año</strong> de eficiencia. Recordá además que abrir el horno disipa 20% del calor acumulado.
            </p>
          )}
        </div>

        {/* Residential Breakdown & IRAM 7-Tier Label */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="font-mono text-[11px] font-semibold text-slate-500">
              USO FINAL RESIDENCIAL EN ARGENTINA (MINEM P. 46)
            </p>
            <h5 className="mt-0.5 font-display text-sm font-bold text-slate-900">
              Distribución Eléctrica Típica en Viviendas (32% Heladeras · 30% Luz · 8% Standby)
            </h5>
            <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
              {ARG_RESIDENTIAL_ELECTRIC_BREAKDOWN.map((item) => (
                <div
                  key={`seg-${item.label}`}
                  style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                  title={`${item.label}: ${item.pct}%`}
                />
              ))}
            </div>
            <div className="mt-3 space-y-2">
              {ARG_RESIDENTIAL_ELECTRIC_BREAKDOWN.map((item) => (
                <div key={item.label} className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-800">{item.label}</span>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {item.pct}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-500">{item.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="font-mono text-[11px] font-semibold text-emerald-700">
              ETIQUETA DE EFICIENCIA ENERGÉTICA ARGENTINA (IRAM 62404-2 / 2404-3 / 62406)
            </p>
            <div className="mt-2.5 space-y-1.5">
              {IRAM_EFFICIENCY_SCALE.map((tier) => (
                <div key={tier.grade} className="flex items-center gap-2 text-xs">
                  <div
                    className="h-5 rounded-r-md flex items-center justify-between px-2 font-mono text-[10.5px] font-bold text-white shrink-0"
                    style={{
                      width: `${Math.min(48, tier.widthPct * 0.48)}%`,
                      backgroundColor: tier.color,
                    }}
                  >
                    <span>{tier.grade}</span>
                  </div>
                  <span className="text-[11px] text-slate-600 truncate">{tier.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* PART B: Interactive VAN / TIR / Discounted Payback Financial Simulator */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold text-sky-700">
              ANDI FÓRMULA 1 · EVALUACIÓN FINANCIERA DE PROYECTOS EE (VAN, TIR Y PAYBACK)
            </p>
            <h4 className="mt-0.5 font-display text-base font-bold text-slate-900">
              Evaluador Financiero Interactivo con Casos Reales del Manual BCIE / ANDI
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {AUDIT_FINANCIAL_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                  selectedPresetId === preset.id
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {preset.name.split(' — ')[0]}
              </button>
            ))}
          </div>
        </div>

        {activePreset && (
          <p className="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700">
            <strong>{activePreset.manualRef}:</strong> {activePreset.description}{' '}
            <span className="text-slate-500">({activePreset.publishedSummary})</span>
          </p>
        )}

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-3">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="block">
                <span className="text-slate-600 font-medium">Inversión CAPEX (US$)</span>
                <input
                  type="number"
                  min={100}
                  step={100}
                  value={capexUsd}
                  onChange={(e) => setCapexUsd(Math.max(100, Number(e.target.value)))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-mono font-bold text-slate-900"
                />
              </label>

              <label className="block">
                <span className="text-slate-600 font-medium">Ahorro bruto anual (US$)</span>
                <input
                  type="number"
                  min={0}
                  step={50}
                  value={annualGrossUsd}
                  onChange={(e) => setAnnualGrossUsd(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-mono font-bold text-slate-900"
                />
              </label>

              <label className="block">
                <span className="text-slate-600 font-medium">O&amp;M anual (US$)</span>
                <input
                  type="number"
                  min={0}
                  step={25}
                  value={annualOmUsd}
                  onChange={(e) => setAnnualOmUsd(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-mono font-bold text-slate-900"
                />
              </label>

              <label className="block">
                <span className="text-slate-600 font-medium">Horizonte (años)</span>
                <input
                  type="number"
                  min={2}
                  max={30}
                  value={years}
                  onChange={(e) =>
                    setYears(Math.min(30, Math.max(2, Number(e.target.value))))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-mono font-bold text-slate-900"
                />
              </label>
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span>Tasa de descuento (r)</span>
                <span className="font-mono font-bold tabular-nums">
                  {discountRatePct.toFixed(1)}% anual
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={15}
                step={0.5}
                value={discountRatePct}
                onChange={(e) => setDiscountRatePct(Number(e.target.value))}
                className="mt-1 w-full accent-slate-900 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div
                className={`rounded-lg border p-3 ${
                  fin.viable
                    ? 'border-emerald-200 bg-emerald-50'
                    : 'border-rose-200 bg-rose-50'
                }`}
              >
                <span className="block text-[10.5px] font-medium text-slate-600">
                  VAN (NPV descontado)
                </span>
                <span
                  className={`font-mono text-base font-bold tabular-nums ${
                    fin.viable ? 'text-emerald-800' : 'text-rose-800'
                  }`}
                >
                  {fin.vanUsd >= 0 ? '+' : '−'}US$ {Math.abs(fin.vanUsd).toFixed(0)}
                </span>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="block text-[10.5px] font-medium text-slate-600">
                  TIR Exacta (IRR)
                </span>
                <span className="font-mono text-base font-bold text-slate-900 tabular-nums">
                  {fin.tirPct !== null ? `${fin.tirPct.toFixed(1)}%` : 'Negativa'}
                </span>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="block text-[10.5px] font-medium text-slate-600">
                  Payback Simple
                </span>
                <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                  {fin.simplePaybackYears !== null
                    ? `${fin.simplePaybackYears.toFixed(2)} años`
                    : 'No recupera'}
                </span>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="block text-[10.5px] font-medium text-slate-600">
                  Relación Beneficio/Costo
                </span>
                <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                  {fin.benefitCostRatio.toFixed(2)}×
                </span>
              </div>
            </div>
          </div>

          {/* Cumulative Discounted Cashflow SVG Chart */}
          <div className="lg:col-span-7 rounded-lg border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="font-mono text-xs font-bold text-slate-900">
                Flujo de Caja Acumulado Descontado (Año 0 → Año {years})
              </span>
              <span className="font-mono text-[11px] font-bold text-emerald-700">
                {fin.discountedPaybackYears !== null
                  ? `Equilibrio descontado: Año ${fin.discountedPaybackYears.toFixed(1)}`
                  : 'No cruza equilibrio en este horizonte'}
              </span>
            </div>

            <svg
              viewBox="0 0 580 170"
              className="w-full h-auto"
              role="img"
              aria-label="Flujo de caja acumulado descontado año por año hasta el punto de equilibrio"
            >
              {/* Bars */}
              {cashflowChart.rows.map((row, idx) => {
                const x =
                  cashflowChart.xStart +
                  idx *
                    ((cashflowChart.xEnd - cashflowChart.xStart) /
                      cashflowChart.rows.length);
                const yVal = cashflowChart.toY(row.cumulativeDiscountedUsd);
                const topY = Math.min(yVal, cashflowChart.zeroY);
                const h = Math.max(2, Math.abs(yVal - cashflowChart.zeroY));
                const positive = row.cumulativeDiscountedUsd >= 0;

                return (
                  <g key={row.year}>
                    <rect
                      x={x}
                      y={topY}
                      width={cashflowChart.barW}
                      height={h}
                      rx="2"
                      fill={positive ? '#059669' : '#DC2626'}
                    />
                    {(idx === 0 ||
                      idx === cashflowChart.rows.length - 1 ||
                      idx % Math.max(1, Math.floor(cashflowChart.rows.length / 6)) ===
                        0) && (
                      <text
                        x={x + cashflowChart.barW / 2}
                        y="165"
                        textAnchor="middle"
                        fontSize="8.5"
                        fill="#475569"
                        fontFamily="IBM Plex Mono, sans-serif"
                      >
                        A{row.year}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Zero breakeven line */}
              <line
                x1={cashflowChart.xStart - 6}
                y1={cashflowChart.zeroY}
                x2={cashflowChart.xEnd}
                y2={cashflowChart.zeroY}
                stroke="#0F172A"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text
                x={cashflowChart.xStart - 10}
                y={cashflowChart.zeroY + 3}
                textAnchor="end"
                fontSize="9"
                fontWeight="700"
                fill="#0F172A"
                fontFamily="IBM Plex Mono, sans-serif"
              >
                $0
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
