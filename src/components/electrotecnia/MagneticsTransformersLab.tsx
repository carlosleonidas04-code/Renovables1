import { useMemo, useState } from 'react';
import {
  CORE_MATERIALS,
  CoreMaterialId,
  computeAutotransformerAdvantage,
  computeCoreLossAnalysis,
  extractKappFromTests,
  solveHopkinsonToroid,
} from '../../utils/electrotecniaEngine';

const MATERIALS_LIST: CoreMaterialId[] = [
  'sife-go',
  'ferrite-mnzn',
  'powder-iron',
  'nanocrystalline',
];

export function MagneticsTransformersLab() {
  // Kapp Transformer Virtual Test Bench (Cap. 7)
  const [sNomKva, setSNomKva] = useState(15);
  const [w0W, setW0W] = useState(110);
  const [wccW, setWccW] = useState(240);
  const [vccV, setVccV] = useState(16.5);
  const [loadPct, setLoadPct] = useState(75);
  const [cosPhi, setCosPhi] = useState(0.85);

  // Hysteresis B-H & Steinmetz Core Loss (Ap. D)
  const [materialId, setMaterialId] = useState<CoreMaterialId>('sife-go');
  const [freqKhz, setFreqKhz] = useState(0.05);
  const [bAcPeakT, setBAcPeakT] = useState(1.2);
  const [bDcBiasRatio, setBDcBiasRatio] = useState(0.0);

  // Hopkinson Toroid & Autotransformer (Cap. 6)
  const [toroidCurrentA, setToroidCurrentA] = useState(1.2);
  const [autoV2, setAutoV2] = useState(110);

  const kapp = useMemo(
    () => extractKappFromTests(380, 220, sNomKva, 1.4, w0W, vccV, wccW, cosPhi, loadPct, 50),
    [sNomKva, w0W, vccV, wccW, cosPhi, loadPct]
  );

  const core = useMemo(
    () => computeCoreLossAnalysis(materialId, freqKhz, bAcPeakT, bDcBiasRatio),
    [materialId, freqKhz, bAcPeakT, bDcBiasRatio]
  );

  const toroid = useMemo(
    () => solveHopkinsonToroid(120, toroidCurrentA, 22, 4.5, 2200, 1.65),
    [toroidCurrentA]
  );

  const autoTx = useMemo(() => computeAutotransformerAdvantage(220, autoV2), [autoV2]);

  // Efficiency curve SVG points (10% to 125%)
  const effSvg = useMemo(() => {
    const minEta = 88;
    const maxEta = 100;
    const pts = kapp.loadCurve.map((pt) => {
      const x = 44 + ((pt.loadPct - 10) / 115) * 230;
      const clampedEta = Math.max(minEta, Math.min(maxEta, pt.etaPct));
      const y = 128 - ((clampedEta - minEta) / (maxEta - minEta)) * 102;
      return { ...pt, x, y };
    });
    return pts;
  }, [kapp.loadCurve]);

  // B-H Hysteresis loop SVG coordinates
  const bhSvg = useMemo(() => {
    const hMaxAbs = Math.max(80, ...core.bhUpper.map((p) => Math.abs(p.h)));
    const bMaxAbs = Math.max(0.5, core.material.bSatT * 1.15);
    const mapX = (h: number) => 415 + (h / hMaxAbs) * 95;
    const mapY = (b: number) => 78 - (b / bMaxAbs) * 58;
    const upper = core.bhUpper.map((p) => `${mapX(p.h).toFixed(1)},${mapY(p.b).toFixed(1)}`).join(' ');
    const lowerRev = [...core.bhLower]
      .reverse()
      .map((p) => `${mapX(p.h).toFixed(1)},${mapY(p.b).toFixed(1)}`)
      .join(' ');
    return { upper, lower: core.bhLower.map((p) => `${mapX(p.h).toFixed(1)},${mapY(p.b).toFixed(1)}`).join(' '), polygon: `${upper} ${lowerRev}` };
  }, [core]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Interactive Stage (7 cols) */}
      <div className="lg:col-span-7 space-y-4">
        {/* Kapp Circuit + Efficiency Curve + B-H Hysteresis Loop */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Circuito Equivalente L de Kapp (Cap. 7) y Lazo de Histéresis B–H (Ap. D)
              </h3>
              <p className="text-xs text-slate-500">
                Trafo {sNomKva} kVA · 380/220 V (n={kapp.turnsRatio}) · u_cc = {kapp.uCcPct}%
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-emerald-700">
              ● η({loadPct}%) = {kapp.etaAtSelectedLoadPct}% · reg = {kapp.regulationAtSelectedLoadPct}%
            </span>
          </div>

          {/* Kapp T/L Schematic */}
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 lab-grid-bg">
            <svg
              viewBox="0 0 560 166"
              className="w-full h-auto"
              role="img"
              aria-label="Curva de rendimiento de transformador y lazo de histéresis B-H del núcleo"
            >
              {/* Left Chart: Eta(c%) */}
              <text x="155" y="16" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">
                Rendimiento η(carga) · W₀ = c²W_CC
              </text>
              <line x1="44" y1="132" x2="278" y2="132" stroke="#94A3B8" strokeWidth="1.2" />
              <line x1="44" y1="30" x2="44" y2="132" stroke="#94A3B8" strokeWidth="1.2" />
              <polyline
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.5"
                points={effSvg.map((p) => `${p.x.toFixed(1)},${(p.y + 4).toFixed(1)}`).join(' ')}
              />
              {effSvg.map((p) => (
                <g key={p.loadPct}>
                  <circle
                    cx={p.x}
                    cy={p.y + 4}
                    r={p.loadPct === loadPct ? 5 : 3}
                    fill={p.loadPct === loadPct ? '#D97706' : '#0284C7'}
                    stroke="#FFF"
                    strokeWidth="1.5"
                  />
                  <text x={p.x} y="147" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono" fill="#64748B">
                    {p.loadPct}%
                  </text>
                </g>
              ))}
              <text x="39" y="34" textAnchor="end" fontSize="8.5" fontFamily="IBM Plex Mono" fill="#64748B">100%</text>
              <text x="39" y="132" textAnchor="end" fontSize="8.5" fontFamily="IBM Plex Mono" fill="#64748B">88%</text>

              {/* Divider */}
              <line x1="296" y1="14" x2="296" y2="152" stroke="#E2E8F0" strokeWidth="1.2" />

              {/* Right Chart: B-H Hysteresis Loop */}
              <text x="425" y="16" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">
                Lazo Histéresis B–H (M_CC = {core.dcBiasMultiplierM}×)
              </text>
              <line x1="312" y1="78" x2="538" y2="78" stroke="#94A3B8" strokeWidth="1" />
              <line x1="415" y1="22" x2="415" y2="138" stroke="#94A3B8" strokeWidth="1" />
              <polygon points={bhSvg.polygon} fill="#D97706" opacity="0.16" />
              <polyline fill="none" stroke="#D97706" strokeWidth="2.2" points={bhSvg.upper} />
              <polyline fill="none" stroke="#0F172A" strokeWidth="2.2" points={bhSvg.lower} />
              <text x="536" y="74" textAnchor="end" fontSize="9" fontFamily="IBM Plex Mono" fill="#64748B">H [A/m]</text>
              <text x="420" y="30" fontSize="9" fontFamily="IBM Plex Mono" fill="#64748B">B [T]</text>
            </svg>
          </div>

          {/* Kapp Parameters Readout */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Rama Hierro (Vacío)</span>
              <p className="mt-0.5 font-mono text-xs font-bold text-slate-900 tabular-nums">
                R_Fe = {kapp.rFeOhm} Ω<br />L_m = {kapp.lMagMh} mH
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Rama Serie (Corto)</span>
              <p className="mt-0.5 font-mono text-xs font-bold text-slate-900 tabular-nums">
                R_Cu = {kapp.rCuEqOhm} Ω<br />L_f = {kapp.lLeakEqMh} mH
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Steinmetz + Sesgo CC</span>
              <p className="mt-0.5 font-mono text-xs font-bold text-slate-900 tabular-nums">
                {core.effectiveLossKwM3} kW/m³<br />Eddy Sin/Cuad: {core.squareEddyFactor}×
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Toroide Hopkinson</span>
              <p className="mt-0.5 font-mono text-xs font-bold text-slate-900 tabular-nums">
                B = {toroid.fluxDensityT} T<br />
                {toroid.isSaturated ? '▲ SATURADO' : '● Lineal'}
              </p>
            </div>
          </div>
        </div>

        {/* Autotransformer & Hopkinson Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h4 className="font-display text-sm font-bold text-slate-900">
              Autotransformador 220 V → {autoV2} V (§6.10)
            </h4>
            <p className="mt-1 text-xs text-slate-600">
              Relación inductiva <code className="font-mono">S_TR / S_A = |V_P−V_S|/V_max = {autoTx.transformerToAutotransformerRatio}</code>
            </p>
            <div className="mt-3 h-4 w-full overflow-hidden rounded bg-slate-100 flex">
              <div
                className="bg-amber-600 h-full"
                style={{ width: `${autoTx.inductivePowerPct}%` }}
                title={`Potencia acoplada magnéticamente: ${autoTx.inductivePowerPct}%`}
              />
              <div
                className="bg-emerald-600 h-full"
                style={{ width: `${autoTx.conductivePowerPct}%` }}
                title={`Potencia directa conductiva: ${autoTx.conductivePowerPct}%`}
              />
            </div>
            <p className="mt-2 font-mono text-[11px] text-slate-700 tabular-nums">
              Magnética: {autoTx.inductivePowerPct}% · Conductiva (ahorro núcleo): {autoTx.conductivePowerPct}%
            </p>
            <input
              aria-label="Tensión secundaria del autotransformador"
              type="range"
              min={20}
              max={200}
              step={10}
              value={autoV2}
              onChange={(e) => setAutoV2(Number(e.target.value))}
              className="mt-2 w-full accent-emerald-600 cursor-pointer"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h4 className="font-display text-sm font-bold text-slate-900">
              Circuito Magnético de Hopkinson (§6.1)
            </h4>
            <p className="mt-1 font-mono text-xs text-slate-700 tabular-nums">
              f.m.m = {toroid.fmmAmpTurns} A·v · A_L = {toroid.alNhPerTurn2} nH/v² · L = {toroid.inductanceMh} mH
            </p>
            <div className="mt-3">
              <label htmlFor="hop-i" className="flex justify-between text-xs text-slate-700">
                <span>Corriente excitación I (N=120 esp.)</span>
                <span className="font-mono font-semibold tabular-nums">{toroidCurrentA} A</span>
              </label>
              <input
                id="hop-i"
                type="range"
                min={0.2}
                max={3.0}
                step={0.1}
                value={toroidCurrentA}
                onChange={(e) => setToroidCurrentA(Number(e.target.value))}
                className="mt-1 w-full accent-amber-600 cursor-pointer"
              />
            </div>
            <p className="mt-2 text-[11px] text-slate-600">
              {toroid.isSaturated
                ? '▲ Al superar B_sat = 1,65 T la permeabilidad μ_r colapsa y la inductancia cae.'
                : '● En zona lineal Φ = f.m.m / ℜ; los rectificadores con componente CC saturan el núcleo.'}
            </p>
          </div>
        </div>
      </div>

      {/* Right Control Deck (5 cols) */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h4 className="font-display text-sm font-bold text-slate-900">
            Banco Virtual de Ensayos (Vacío + Cortocircuito)
          </h4>
          <div className="mt-4 space-y-3 text-xs">
            <div>
              <div className="flex justify-between">
                <label htmlFor="k-snom">Potencia nominal S_nom</label>
                <span className="font-mono font-semibold tabular-nums">{sNomKva} kVA</span>
              </div>
              <input id="k-snom" type="range" min={5} max={50} step={5} value={sNomKva} onChange={(e) => setSNomKva(Number(e.target.value))} className="mt-1 w-full accent-slate-800 cursor-pointer" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="k-w0" className="block">Pérdida Hierro W₀: {w0W} W</label>
                <input id="k-w0" type="range" min={30} max={350} step={10} value={w0W} onChange={(e) => setW0W(Number(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
              </div>
              <div>
                <label htmlFor="k-wcc" className="block">Pérdida Cobre W_CC: {wccW} W</label>
                <input id="k-wcc" type="range" min={60} max={700} step={20} value={wccW} onChange={(e) => setWccW(Number(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
              </div>
              <div>
                <label htmlFor="k-vcc" className="block">Tensión Corto V_CC: {vccV} V</label>
                <input id="k-vcc" type="range" min={8} max={30} step={0.5} value={vccV} onChange={(e) => setVccV(Number(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
              </div>
              <div>
                <label htmlFor="k-cos" className="block">cos φ carga: {cosPhi}</label>
                <input id="k-cos" type="range" min={0.6} max={1.0} step={0.05} value={cosPhi} onChange={(e) => setCosPhi(Number(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
              </div>
            </div>
            <div>
              <div className="flex justify-between">
                <label htmlFor="k-load">Índice de carga seleccionado</label>
                <span className="font-mono font-semibold tabular-nums">{loadPct}%</span>
              </div>
              <select
                id="k-load"
                value={loadPct}
                onChange={(e) => setLoadPct(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs text-slate-900"
              >
                {[10, 25, 50, 75, 100, 125].map((pct) => (
                  <option key={pct} value={pct}>
                    {pct}% de carga nominal ({((sNomKva * pct) / 100).toFixed(1)} kVA)
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Core Materials & DC Bias Controls (Ap. D) */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h4 className="font-display text-sm font-bold text-slate-900">
            Material Magnético y Sesgo CC (Apéndice D)
          </h4>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            {MATERIALS_LIST.map((mId) => {
              const spec = CORE_MATERIALS[mId];
              return (
                <button
                  key={mId}
                  type="button"
                  onClick={() => {
                    setMaterialId(mId);
                    setBAcPeakT(Math.min(1.2, Number((spec.bSatT * 0.7).toFixed(2))));
                    setFreqKhz(mId === 'sife-go' ? 0.05 : mId === 'ferrite-mnzn' ? 40 : 10);
                  }}
                  className={`rounded-lg border p-2 text-left text-[11px] transition-colors cursor-pointer ${
                    materialId === mId
                      ? 'border-amber-600 bg-amber-50 font-semibold text-slate-900'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="block font-semibold">
                    {mId === 'sife-go'
                      ? 'Chapa Si-Fe G.O.'
                      : mId === 'ferrite-mnzn'
                      ? 'Ferrita MnZn'
                      : mId === 'powder-iron'
                      ? 'Núcleo de Polvo'
                      : 'Nanocristalino'}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    B_sat={spec.bSatT} T · μ_r={spec.muR}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 space-y-3 text-xs">
            <div>
              <div className="flex justify-between">
                <label htmlFor="m-freq">Frecuencia de excitación</label>
                <span className="font-mono font-semibold tabular-nums">{freqKhz} kHz</span>
              </div>
              <input id="m-freq" type="range" min={0.05} max={100} step={0.5} value={freqKhz} onChange={(e) => setFreqKhz(Number(e.target.value))} className="mt-1 w-full accent-sky-600 cursor-pointer" />
            </div>
            <div>
              <div className="flex justify-between">
                <label htmlFor="m-bac">Inducción pico ΔB/2</label>
                <span className="font-mono font-semibold tabular-nums">{bAcPeakT} T</span>
              </div>
              <input id="m-bac" type="range" min={0.1} max={1.7} step={0.05} value={bAcPeakT} onChange={(e) => setBAcPeakT(Number(e.target.value))} className="mt-1 w-full accent-amber-600 cursor-pointer" />
            </div>
            <div>
              <div className="flex justify-between">
                <label htmlFor="m-bdc">Sesgo CC (B_DC / B_sat) · Rectificador 1/2 onda</label>
                <span className="font-mono font-semibold tabular-nums">{(bDcBiasRatio * 100).toFixed(0)}%</span>
              </div>
              <input id="m-bdc" type="range" min={0} max={0.75} step={0.05} value={bDcBiasRatio} onChange={(e) => setBDcBiasRatio(Number(e.target.value))} className="mt-1 w-full accent-rose-600 cursor-pointer" />
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 leading-relaxed">
            <p className="font-semibold text-slate-900">{core.material.idealFreqLabel}</p>
            <p className="mt-1">
              El lazo desplazado por <code className="font-mono">B_DC</code> multiplica las pérdidas
              por <code className="font-mono font-bold">{core.dcBiasMultiplierM}×</code>. Además,
              las chapas con onda senoidal sufren <code className="font-mono">π²/8 = 1,234×</code> más
              pérdidas Eddy que con onda cuadrada de igual flujo máximo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
