import { useMemo, useState } from 'react';
import {
  AUDIT_INSTRUMENTS,
  DiagnosticInstrumentCard,
} from '../../data/energyAuditBookData';
import {
  calculateMotorAndVfdPerformance,
  calculatePowerFactorCorrection,
} from '../../utils/energyAuditEngine';

export function MotorTransformerAndPfLab() {
  // Power Factor Compensation state (ABB 300 kW @ 480 V preset)
  const [activePowerKw, setActivePowerKw] = useState(300);
  const [voltageV, setVoltageV] = useState<380 | 480>(480);
  const [cosPhi1, setCosPhi1] = useState(0.8);
  const [cosPhi2, setCosPhi2] = useState(0.93);

  // Motor + VFD state (Esperanza / IE3)
  const [motorKw, setMotorKw] = useState(15);
  const [poles, setPoles] = useState<2 | 4 | 6>(4);
  const [freqHz, setFreqHz] = useState<50 | 60>(50);
  const [loadPct, setLoadPct] = useState(85);
  const [vfdSpeedPct, setVfdSpeedPct] = useState(89);
  const [poorlyRewound, setPoorlyRewound] = useState(false);

  // Diagnostic instrument inspector
  const [instrumentId, setInstrumentId] =
    useState<DiagnosticInstrumentCard['id']>('vna');

  const pf = useMemo(
    () =>
      calculatePowerFactorCorrection({
        activePowerKw,
        voltageV,
        cosPhiInitial: cosPhi1,
        cosPhiTarget: cosPhi2,
        feederResistanceOhmPerPhase: 0.04,
        annualOperatingHours: 3600,
        tariffUsdPerKwh: 0.22,
      }),
    [activePowerKw, voltageV, cosPhi1, cosPhi2]
  );

  const motor = useMemo(
    () =>
      calculateMotorAndVfdPerformance({
        ratedPowerKw: motorKw,
        poles,
        frequencyHz: freqHz,
        loadPct,
        vfdSpeedPct,
        poorlyRewound,
        annualHours: 4000,
        tariffUsdPerKwh: 0.22,
      }),
    [motorKw, poles, freqHz, loadPct, vfdSpeedPct, poorlyRewound]
  );

  const activeInstrument =
    AUDIT_INSTRUMENTS.find((ins) => ins.id === instrumentId) ??
    AUDIT_INSTRUMENTS[0];

  // Phasor SVG geometry
  const phasorGeom = useMemo(() => {
    const ox = 56;
    const oy = 178;
    const maxW = 240;
    const scale = maxW / Math.max(activePowerKw, pf.apparentInitialKva);
    const px = ox + activePowerKw * scale;
    const yQ1 = Math.max(24, oy - pf.reactiveInitialKvar * scale);
    const yQ2 = Math.max(24, oy - pf.reactiveTargetKvar * scale);
    return { ox, oy, px, yQ1, yQ2 };
  }, [activePowerKw, pf]);

  return (
    <div className="space-y-6">
      {/* SECTION 1: Power Factor Correction Phasor Triangle + ABB Calculator */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <p className="font-mono text-[11px] font-semibold text-amber-700">
              ANDI §3.3.4 / EJEMPLO ABB (PP. 53–56)
            </p>
            <h4 className="mt-0.5 font-display text-base font-bold text-slate-900">
              Banco de Capacitores y Corrección de Factor de Potencia
            </h4>
            <p className="mt-1 text-xs text-slate-600">
              Probá el caso ABB (300 kW · 480 V · 0,80 → 0,93) o cambiá a red argentina 380 V.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setActivePowerKw(300);
                setVoltageV(480);
                setCosPhi1(0.8);
                setCosPhi2(0.93);
              }}
              className="rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-800 hover:bg-amber-100 cursor-pointer"
            >
              Preset ABB (300 kW · 480 V)
            </button>
            <button
              type="button"
              onClick={() => setVoltageV(voltageV === 480 ? 380 : 480)}
              className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
            >
              Red: {voltageV} V 3φ
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs">
                <span>Potencia Activa P</span>
                <span className="font-mono font-bold tabular-nums">{activePowerKw} kW</span>
              </div>
              <input
                type="range"
                min={50}
                max={600}
                step={10}
                value={activePowerKw}
                onChange={(e) => setActivePowerKw(Number(e.target.value))}
                className="mt-1 w-full accent-slate-900 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span>cos φ₁ inicial (antes)</span>
                <span className="font-mono font-bold text-rose-700 tabular-nums">
                  {cosPhi1.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min={0.55}
                max={0.89}
                step={0.01}
                value={cosPhi1}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setCosPhi1(val);
                  if (cosPhi2 < val) setCosPhi2(val);
                }}
                className="mt-1 w-full accent-rose-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span>cos φ₂ objetivo (después)</span>
                <span className="font-mono font-bold text-emerald-700 tabular-nums">
                  {cosPhi2.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min={0.85}
                max={0.99}
                step={0.01}
                value={cosPhi2}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setCosPhi2(Math.max(cosPhi1, val));
                }}
                className="mt-1 w-full accent-emerald-700 cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
              <span className="block text-[11px] font-medium text-amber-800">
                Banco Qc Requerido
              </span>
              <span className="font-mono text-lg font-bold text-amber-900 tabular-nums">
                {pf.capacitorBankKvar.toFixed(1)} kVAr
              </span>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
              <span className="block text-[11px] font-medium text-emerald-800">
                Caída Pérdidas I²·R
              </span>
              <span className="font-mono text-lg font-bold text-emerald-900 tabular-nums">
                −{pf.lineLossReductionPct.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        {/* Phasor SVG Diagram + Current / Feeder impact */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h5 className="font-display text-sm font-bold text-slate-900">
              Triángulo de Potencias S–P–Q y Alivio de Corriente en Alimentador
            </h5>
            <span className="font-mono text-xs font-bold text-slate-700 tabular-nums">
              {pf.lineCurrentInitialA.toFixed(0)} A → {pf.lineCurrentTargetA.toFixed(0)} A (−
              {pf.currentReductionPct.toFixed(1)}%)
            </span>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <svg
              viewBox="0 0 430 210"
              className="w-full h-auto"
              role="img"
              aria-label="Diagrama fasorial de corrección de factor de potencia Qc = P por (tan phi1 - tan phi2)"
            >
              {/* Active power horizontal vector P */}
              <line
                x1={phasorGeom.ox}
                y1={phasorGeom.oy}
                x2={phasorGeom.px}
                y2={phasorGeom.oy}
                stroke="#0F172A"
                strokeWidth="3"
              />
              {/* Initial S1 hypotenuse */}
              <line
                x1={phasorGeom.ox}
                y1={phasorGeom.oy}
                x2={phasorGeom.px}
                y2={phasorGeom.yQ1}
                stroke="#DC2626"
                strokeWidth="2.5"
                strokeDasharray="5 3"
              />
              {/* Target S2 hypotenuse */}
              <line
                x1={phasorGeom.ox}
                y1={phasorGeom.oy}
                x2={phasorGeom.px}
                y2={phasorGeom.yQ2}
                stroke="#059669"
                strokeWidth="3"
              />
              {/* Target Q2 vertical leg */}
              <line
                x1={phasorGeom.px}
                y1={phasorGeom.oy}
                x2={phasorGeom.px}
                y2={phasorGeom.yQ2}
                stroke="#0284C7"
                strokeWidth="3"
              />
              {/* Compensation capacitor vector Qc */}
              <line
                x1={phasorGeom.px + 6}
                y1={phasorGeom.yQ1}
                x2={phasorGeom.px + 6}
                y2={phasorGeom.yQ2}
                stroke="#D97706"
                strokeWidth="4"
              />

              {/* Labels */}
              <text
                x={(phasorGeom.ox + phasorGeom.px) / 2}
                y={phasorGeom.oy + 18}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#0F172A"
                fontFamily="IBM Plex Mono, sans-serif"
              >
                Potencia Activa P = {activePowerKw} kW
              </text>

              <text
                x={phasorGeom.ox + (phasorGeom.px - phasorGeom.ox) * 0.44 - 14}
                y={phasorGeom.oy - (phasorGeom.oy - phasorGeom.yQ1) * 0.56 - 12}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#DC2626"
                stroke="#F8FAFC"
                strokeWidth="4"
                paintOrder="stroke"
                fontFamily="IBM Plex Mono, sans-serif"
              >
                S₁ = {pf.apparentInitialKva.toFixed(0)} kVA (φ₁)
              </text>

              <text
                x={phasorGeom.ox + (phasorGeom.px - phasorGeom.ox) * 0.54 + 6}
                y={phasorGeom.oy - (phasorGeom.oy - phasorGeom.yQ2) * 0.42 + 16}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#059669"
                stroke="#F8FAFC"
                strokeWidth="4"
                paintOrder="stroke"
                fontFamily="IBM Plex Mono, sans-serif"
              >
                S₂ = {pf.apparentTargetKva.toFixed(0)} kVA (φ₂)
              </text>

              <text
                x={phasorGeom.px + 14}
                y={(phasorGeom.yQ1 + phasorGeom.yQ2) / 2 + 3}
                fontSize="10"
                fontWeight="800"
                fill="#B45309"
                stroke="#F8FAFC"
                strokeWidth="3"
                paintOrder="stroke"
                fontFamily="IBM Plex Mono, sans-serif"
              >
                Qc = {pf.capacitorBankKvar.toFixed(1)} kVAr
              </text>

              <text
                x={phasorGeom.px + 14}
                y={(phasorGeom.oy + phasorGeom.yQ2) / 2 + 3}
                fontSize="9.5"
                fontWeight="700"
                fill="#0284C7"
                stroke="#F8FAFC"
                strokeWidth="3"
                paintOrder="stroke"
                fontFamily="IBM Plex Mono, sans-serif"
              >
                Q₂ = {pf.reactiveTargetKvar.toFixed(0)} kVAr
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-slate-500">Capacidad liberada en trafo</span>
              <p className="mt-0.5 font-mono font-bold text-slate-900 tabular-nums">
                +{pf.kvaFreed.toFixed(1)} kVA disponibles
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-slate-500">Ahorro directo en cableado</span>
              <p className="mt-0.5 font-mono font-bold text-emerald-700 tabular-nums">
                {pf.annualKwhSavedInFeeder.toFixed(0)} kWh/año (US${' '}
                {pf.annualUsdSavedInFeeder.toFixed(0)})
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-slate-500">Multa distribuidora (&lt; 0,90)</span>
              <p className="mt-0.5 font-mono font-bold text-slate-900">
                {pf.penaltyAvoided
                  ? 'Eliminada por corrección'
                  : cosPhi2 >= 0.9
                    ? 'Cumple ≥ 0,90'
                    : 'Riesgo de penalidad'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: 10-Yr Motor Lifecycle (95/3/1/1) + VFD Speed Simulator */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <p className="font-mono text-[11px] font-semibold text-sky-700">
              ANDI §3.2.1.4.4 · CICLO DE VIDA DE MOTORES (10 AÑOS)
            </p>
            <h4 className="mt-0.5 font-display text-base font-bold text-slate-900">
              Costo Total (TCO): 95% Electricidad vs 1% Precio de Compra
            </h4>
          </div>

          {/* 95 / 3 / 1 / 1 visual stacked bar */}
          <div className="space-y-2">
            <div className="flex h-8 w-full overflow-hidden rounded-lg border border-slate-200 font-mono text-[10.5px] font-bold text-white">
              <div
                style={{ width: '95%' }}
                className="bg-sky-700 flex items-center justify-center"
                title="Electricidad 95%"
              >
                95% Electricidad consumida
              </div>
              <div
                style={{ width: '3%' }}
                className="bg-amber-600"
                title="Mantenimiento 3%"
              />
              <div
                style={{ width: '1%' }}
                className="bg-emerald-600"
                title="Compra motor 1%"
              />
              <div
                style={{ width: '1%' }}
                className="bg-slate-600"
                title="Ingeniería y logística 1%"
              />
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-700">
              <span>• 95% Electricidad operativa</span>
              <span>• 3% Mantenimiento mecánico</span>
              <span>• 1% Compra del motor nuevo</span>
              <span>• 1% Ingeniería y logística</span>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-3 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setFreqHz(freqHz === 50 ? 60 : 50)}
                className="rounded-lg border border-slate-300 bg-slate-50 px-2 py-1.5 font-mono text-xs font-bold text-slate-900 cursor-pointer"
              >
                {freqHz} Hz {freqHz === 50 ? '(AR)' : '(60 Hz)'}
              </button>
              <button
                type="button"
                onClick={() => setPoles(poles === 2 ? 4 : poles === 4 ? 6 : 2)}
                className="rounded-lg border border-slate-300 bg-slate-50 px-2 py-1.5 font-mono text-xs font-bold text-slate-900 cursor-pointer"
              >
                {poles} Polos
              </button>
              <button
                type="button"
                onClick={() => setPoorlyRewound((v) => !v)}
                className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold cursor-pointer ${
                  poorlyRewound
                    ? 'border-rose-300 bg-rose-50 text-rose-800'
                    : 'border-slate-300 bg-slate-50 text-slate-700'
                }`}
              >
                {poorlyRewound ? 'Mal rebobinado (−3%)' : 'Bobinado sano'}
              </button>
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span>Potencia nominal motor</span>
                <span className="font-mono font-bold tabular-nums">{motorKw} kW</span>
              </div>
              <input
                type="range"
                min={3}
                max={75}
                step={2}
                value={motorKw}
                onChange={(e) => setMotorKw(Number(e.target.value))}
                className="mt-1 w-full accent-slate-900 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span>Factor de carga (% sobre placa)</span>
                <span className="font-mono font-bold tabular-nums">{loadPct}%</span>
              </div>
              <input
                type="range"
                min={40}
                max={105}
                step={5}
                value={loadPct}
                onChange={(e) => setLoadPct(Number(e.target.value))}
                className="mt-1 w-full accent-slate-900 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span>Velocidad por Variador VFD (%)</span>
                <span className="font-mono font-bold text-emerald-700 tabular-nums">
                  {vfdSpeedPct}% ({motor.vfdOperatingRpm.toFixed(0)} rpm)
                </span>
              </div>
              <input
                type="range"
                min={60}
                max={100}
                step={1}
                value={vfdSpeedPct}
                onChange={(e) => setVfdSpeedPct(Number(e.target.value))}
                className="mt-1 w-full accent-emerald-700 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Motor metrics + Instruments Inspector & Trafo lesson */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h5 className="font-display text-sm font-bold text-slate-900">
              Desempeño Sincrónico, Estado de Carga y Ahorro Cúbico VFD (4.000 h/año)
            </h5>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">Velocidad sincrónica</span>
                <p className="mt-0.5 font-mono text-base font-bold text-slate-900 tabular-nums">
                  {motor.synchronousRpm} rpm
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">Eficiencia real</span>
                <p className="mt-0.5 font-mono text-base font-bold text-slate-900 tabular-nums">
                  {motor.efficiencyPct.toFixed(1)}%
                </p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                <span className="text-[11px] text-emerald-800">Ahorro VFD anual</span>
                <p className="mt-0.5 font-mono text-base font-bold text-emerald-900 tabular-nums">
                  {motor.annualKwhSaved.toFixed(0)} kWh
                </p>
              </div>
              <div className="rounded-lg border border-sky-200 bg-sky-50 p-3">
                <span className="text-[11px] text-sky-800">Gasto eléctrico 10 a</span>
                <p className="mt-0.5 font-mono text-base font-bold text-sky-900 tabular-nums">
                  US$ {(motor.tenYearElectricityUsd / 1000).toFixed(1)}k
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
              <span>
                Diagnóstico de dimensionado:{' '}
                <strong
                  className={
                    motor.oversizingStatus.includes('óptimo')
                      ? 'text-emerald-700'
                      : 'text-rose-700'
                  }
                >
                  {motor.oversizingStatus}
                </strong>
              </span>
              <span className="font-mono text-slate-600">
                P_sin_VFD {motor.baselinePowerKw.toFixed(1)} kW → P_con_VFD{' '}
                {motor.vfdPowerKw.toFixed(1)} kW
              </span>
            </div>

            <p className="mt-2.5 text-xs text-slate-600">
              Criterio ANDI IE3 (repago 2–3 años): justificado en motores de 10–75 HP con ≥ 2.500 h/año o &lt;10 / &gt;75 HP con ≥ 4.500 h/año; mantener tensión dentro de ±5%.
            </p>
          </div>

          {/* Diagnostic Instruments Inspector (ANDI §1.1.8) + Transformer Lesson */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] font-semibold text-slate-500">
                  ANDI §1.1.8 · INSTRUMENTAL DE AUDITORÍA EN CAMPO
                </p>
                <h5 className="mt-0.5 font-display text-sm font-bold text-slate-900">
                  Inspección Termográfica, Analizador Vectorial VNA y Luxómetro (Ley 19.587)
                </h5>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {AUDIT_INSTRUMENTS.map((ins) => (
                <button
                  key={ins.id}
                  type="button"
                  onClick={() => setInstrumentId(ins.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    instrumentId === ins.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {ins.title}
                </button>
              ))}
            </div>

            <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-2">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="font-bold text-slate-900">{activeInstrument.title}</span>
                <span className="font-mono text-[11px] text-amber-700 font-semibold">
                  {activeInstrument.modelRef}
                </span>
              </div>
              <p className="text-slate-700">{activeInstrument.spectralOrPhysicalPrinciple}</p>
              <ul className="space-y-1 text-slate-700">
                {activeInstrument.whatItDetects.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>
              <p className="rounded border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-amber-900">
                <strong>Cuidado de campo:</strong> {activeInstrument.fieldCaution}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
