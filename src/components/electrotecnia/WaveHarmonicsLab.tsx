import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import {
  WaveformPresetId,
  analyzeWaveformAndPower,
  compareTransmissionCopper,
} from '../../utils/electrotecniaEngine';

const WAVE_PRESETS: { id: WaveformPresetId; label: string; badge: string }[] = [
  { id: 'sinusoidal-rl', label: 'Senoidal R-L (Cap. 2)', badge: 'Puro' },
  { id: 'diode-bridge-1ph', label: 'Puente Diodos 1φ', badge: 'FP=0,900' },
  { id: 'square-inverter-sin-i', label: 'Inversor Cuadrada', badge: 'F_V1=0,900' },
  { id: 'square-inverter-rl', label: 'Inversor + R-L', badge: 'Filtro L' },
  { id: 'third-harmonic-cap', label: 'Cap. + 3ª Armónica', badge: 'Ej. 3.1.3-d' },
  { id: 'thyristor-cycles', label: 'Tiristores Ráfaga', badge: 'FP=√D_U' },
  { id: 'custom', label: 'Personalizada THD', badge: 'Libre' },
];

export function WaveHarmonicsLab() {
  const [preset, setPreset] = useState<WaveformPresetId>('diode-bridge-1ph');
  const [vFundRms, setVFundRms] = useState(220);
  const [iFundRms, setIFundRms] = useState(10);
  const [phi1Deg, setPhi1Deg] = useState(25);
  const [v3Pct, setV3Pct] = useState(10);
  const [i3Pct, setI3Pct] = useState(30);
  const [i5Pct, setI5Pct] = useState(18);
  const [i7Pct, setI7Pct] = useState(10);
  const [thyristorDuty, setThyristorDuty] = useState(0.5);
  const [isPlaying, setIsPlaying] = useState(true);
  const [cursorDeg, setCursorDeg] = useState(60);

  // Cap. 1.7 Copper comparison slider
  const [txPowerKw, setTxPowerKw] = useState(30);
  const [txDistanceM, setTxDistanceM] = useState(120);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setCursorDeg((prev) => (prev + 6) % 360);
    }, 80);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const analysis = useMemo(
    () =>
      analyzeWaveformAndPower({
        preset,
        vFundRms,
        iFundRms,
        phi1Deg: preset === 'diode-bridge-1ph' ? 0 : phi1Deg,
        v3Pct,
        i3Pct,
        i5Pct,
        i7Pct,
        thyristorDuty,
      }),
    [preset, vFundRms, iFundRms, phi1Deg, v3Pct, i3Pct, i5Pct, i7Pct, thyristorDuty]
  );

  const copper = useMemo(
    () => compareTransmissionCopper(txPowerKw, 220, txDistanceM, 2, 3),
    [txPowerKw, txDistanceM]
  );

  // SVG Oscilloscope coordinates
  const svgW = 620;
  const svgH = 230;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 26;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const midY = padT + plotH / 2;

  const maxAbsV = Math.max(100, ...analysis.samples.map((s) => Math.abs(s.v)));
  const maxAbsI = Math.max(5, ...analysis.samples.map((s) => Math.abs(s.i)));
  const maxAbsP = Math.max(500, ...analysis.samples.map((s) => Math.abs(s.p)));

  const toX = (deg: number) => padL + (deg / 360) * plotW;
  const toYv = (v: number) => midY - (v / maxAbsV) * (plotH * 0.44);
  const toYi = (i: number) => midY - (i / maxAbsI) * (plotH * 0.4);
  const toYp = (p: number) => midY - (p / maxAbsP) * (plotH * 0.36);

  const vPoints = analysis.samples.map((s) => `${toX(s.deg).toFixed(1)},${toYv(s.v).toFixed(1)}`).join(' ');
  const iPoints = analysis.samples.map((s) => `${toX(s.deg).toFixed(1)},${toYi(s.i).toFixed(1)}`).join(' ');
  const pAreaPath = useMemo(() => {
    if (analysis.samples.length === 0) return '';
    const pts = analysis.samples.map((s) => `${toX(s.deg).toFixed(1)},${toYp(s.p).toFixed(1)}`);
    return `M ${padL},${midY} L ${pts.join(' L ')} L ${padL + plotW},${midY} Z`;
  }, [analysis.samples, maxAbsP]);

  const cursorSample = useMemo(() => {
    const idx = Math.min(
      analysis.samples.length - 1,
      Math.round((cursorDeg / 360) * (analysis.samples.length - 1))
    );
    return analysis.samples[idx] ?? { deg: 0, v: 0, i: 0, p: 0 };
  }, [analysis.samples, cursorDeg]);

  const harmonicBars = useMemo(() => {
    const orders = [1, 3, 5, 7, 9];
    const map = new Map(analysis.harmonics.map((h) => [h.order, h]));
    const baseI = Math.max(1, iFundRms);
    return orders.map((k) => {
      const h = map.get(k);
      const iPct = h ? (h.iMag / baseI) * 100 : 0;
      const vPct = h ? (h.vMag / Math.max(1, vFundRms)) * 100 : 0;
      return { order: k, iPct: Number(iPct.toFixed(1)), vPct: Number(vPct.toFixed(1)) };
    });
  }, [analysis.harmonics, iFundRms, vFundRms]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Interactive Stage (7 cols) */}
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Osciloscopio de Ondas, Potencia Instantánea p(t) y Distorsión
              </h3>
              <p className="text-xs text-slate-500">{analysis.presetLabel}</p>
            </div>
            <span className="font-mono text-xs font-semibold text-sky-700">
              ● FP = {analysis.powerFactor.toFixed(3)} · FPD = {analysis.displacementPf.toFixed(3)}
            </span>
          </div>

          {/* Oscilloscope SVG */}
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 lab-grid-bg">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-auto"
              role="img"
              aria-label="Osciloscopio de tensión v(t), corriente i(t) y potencia instantánea p(t)"
            >
              {/* Zero axis */}
              <line x1={padL} y1={midY} x2={padL + plotW} y2={midY} stroke="#94A3B8" strokeWidth="1.2" />
              <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#94A3B8" strokeWidth="1.2" />
              {[90, 180, 270, 360].map((d) => (
                <g key={d}>
                  <line
                    x1={toX(d)}
                    y1={padT}
                    x2={toX(d)}
                    y2={padT + plotH}
                    stroke="#CBD5E1"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                  <text
                    x={toX(d)}
                    y={svgH - 6}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="IBM Plex Mono"
                    fill="#64748B"
                  >
                    {d}°
                  </text>
                </g>
              ))}

              {/* Instantaneous power p(t) shaded fill */}
              <path d={pAreaPath} fill="#10B981" opacity="0.16" />

              {/* Voltage trace */}
              <polyline fill="none" stroke="#D97706" strokeWidth="2.4" points={vPoints} />
              {/* Current trace */}
              <polyline fill="none" stroke="#0284C7" strokeWidth="2.4" points={iPoints} />

              {/* Moving time cursor */}
              <line
                x1={toX(cursorSample.deg)}
                y1={padT}
                x2={toX(cursorSample.deg)}
                y2={padT + plotH}
                stroke="#0F172A"
                strokeWidth="1.2"
                strokeDasharray="2 2"
              />
              <circle cx={toX(cursorSample.deg)} cy={toYv(cursorSample.v)} r="4" fill="#D97706" stroke="#FFF" strokeWidth="1.5" />
              <circle cx={toX(cursorSample.deg)} cy={toYi(cursorSample.i)} r="4" fill="#0284C7" stroke="#FFF" strokeWidth="1.5" />

              {/* Legend top right */}
              <g transform={`translate(${padL + 8}, 6)`}>
                <line x1="0" y1="7" x2="14" y2="7" stroke="#D97706" strokeWidth="2.5" />
                <text x="18" y="10" fontSize="10" fontFamily="IBM Plex Mono" fill="#0F172A">
                  v(t): {cursorSample.v} V
                </text>
                <line x1="120" y1="7" x2="134" y2="7" stroke="#0284C7" strokeWidth="2.5" />
                <text x="138" y="10" fontSize="10" fontFamily="IBM Plex Mono" fill="#0F172A">
                  i(t): {cursorSample.i} A
                </text>
                <rect x="242" y="2" width="12" height="10" fill="#10B981" opacity="0.3" />
                <text x="258" y="10" fontSize="10" fontFamily="IBM Plex Mono" fill="#065F46">
                  p(t): {cursorSample.p} W
                </text>
              </g>
            </svg>
            <p className="mt-2 font-mono text-[11px] text-slate-600">
              Simetría detectada: {analysis.symmetryNote}
            </p>
          </div>

          {/* Numeric Readout Grid */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Activa P / Aparente S</span>
              <p className="mt-0.5 font-mono text-sm font-bold text-slate-900 tabular-nums">
                {analysis.pActiveW} W / {analysis.sApparentVa} VA
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Reactiva Q₁ / Distorsión D</span>
              <p className="mt-0.5 font-mono text-sm font-bold text-slate-900 tabular-nums">
                {analysis.q1Var} VAr / {analysis.dDistortionVad} VAd
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">THD_I / THD_V</span>
              <p className="mt-0.5 font-mono text-sm font-bold text-slate-900 tabular-nums">
                {analysis.thdiPct}% / {analysis.thdvPct}%
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Factor K Trafo / F_CR</span>
              <p className="mt-0.5 font-mono text-sm font-bold text-slate-900 tabular-nums">
                K={analysis.kFactor} · {analysis.crestFactorV}
              </p>
            </div>
          </div>
        </div>

        {/* Harmonic Spectrum + Budeanu vs Czarnecki + 1/4 Copper Theorem */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h4 className="font-display text-sm font-bold text-slate-900">
              Espectro Armónico (k = 1, 3, 5, 7, 9)
            </h4>
            <p className="mt-0.5 text-xs text-slate-500">
              Porcentaje respecto a fundamental ({iFundRms} A · {vFundRms} V)
            </p>
            <div className="mt-3 space-y-2">
              {harmonicBars.map((b) => (
                <div key={b.order} className="flex items-center gap-2 text-xs">
                  <span className="w-8 font-mono font-semibold text-slate-700 tabular-nums">
                    k={b.order}
                  </span>
                  <div className="flex-1 h-4 rounded bg-slate-100 overflow-hidden flex">
                    <div
                      className="h-full bg-sky-600 transition-all"
                      style={{ width: `${Math.min(100, b.iPct)}%` }}
                      title={`Corriente I_${b.order}: ${b.iPct}%`}
                    />
                  </div>
                  <span className="w-24 text-right font-mono text-[11px] text-slate-700 tabular-nums whitespace-nowrap">
                    I:{b.iPct}% · V:{b.vPct}%
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] font-mono text-slate-600 tabular-nums">
              Q_Budeanu: {analysis.qBudeanuVar} VAr · Q_Czarnecki: {analysis.qCzarneckiVar} VAr · P_NA (Fryze): {analysis.pNonActiveVar} VAr
            </div>
          </div>

          {/* Cap. 1.7: Copper Volume Theorem */}
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h4 className="font-display text-sm font-bold text-slate-900">
              Teorema Cap. 1.7: Ahorro 75% Cobre Polifásico
            </h4>
            <p className="mt-0.5 text-xs text-slate-500">
              Igual potencia ({txPowerKw} kW), distancia ({txDistanceM} m), 220 V fase y 2% pérdida Joule:
            </p>
            <div className="mt-3 space-y-2">
              <div>
                <div className="flex justify-between text-[11px] font-medium text-slate-700">
                  <span>Monofásica (2 hilos · {copper.singlePhaseConductorAreaMm2} mm²)</span>
                  <span className="font-mono tabular-nums">{copper.singlePhaseCopperVolCm3} cm³ Cu</span>
                </div>
                <div className="mt-1 h-3 w-full rounded bg-slate-100">
                  <div className="h-full w-full rounded bg-rose-500" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] font-medium text-slate-700">
                  <span>Trifásica (3 hilos · {copper.polyPhaseConductorAreaMm2} mm²)</span>
                  <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                    {copper.polyPhaseCopperVolCm3} cm³ Cu (1/4)
                  </span>
                </div>
                <div className="mt-1 h-3 w-full rounded bg-slate-100">
                  <div className="h-full w-1/4 rounded bg-emerald-600" />
                </div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div>
                <label htmlFor="cu-kw" className="block text-[11px] text-slate-600">
                  Potencia: {txPowerKw} kW
                </label>
                <input
                  id="cu-kw"
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={txPowerKw}
                  onChange={(e) => setTxPowerKw(Number(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>
              <div>
                <label htmlFor="cu-dist" className="block text-[11px] text-slate-600">
                  Distancia: {txDistanceM} m
                </label>
                <input
                  id="cu-dist"
                  type="range"
                  min={20}
                  max={300}
                  step={10}
                  value={txDistanceM}
                  onChange={(e) => setTxDistanceM(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Control & Intuition Deck (5 cols) */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-display text-sm font-bold text-slate-900">
              Casos Clásicos de Tacca (Caps. 1 y 3)
            </h4>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {isPlaying ? 'Pausar' : 'Animar'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPreset('diode-bridge-1ph');
                  setVFundRms(220);
                  setIFundRms(10);
                  setPhi1Deg(25);
                }}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {WAVE_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPreset(p.id)}
                className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                  preset === p.id
                    ? 'border-amber-600 bg-amber-50 font-semibold text-slate-900'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="truncate">{p.label}</span>
                <span className="ml-1.5 shrink-0 font-mono text-[10px] text-slate-500">
                  {p.badge}
                </span>
              </button>
            ))}
          </div>

          {/* Parameter Sliders */}
          <div className="mt-5 space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="w-v1">Tensión fundamental V₁ (RMS)</label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">{vFundRms} V</span>
              </div>
              <input
                id="w-v1"
                type="range"
                min={110}
                max={380}
                step={10}
                value={vFundRms}
                onChange={(e) => setVFundRms(Number(e.target.value))}
                className="mt-1 w-full accent-amber-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="w-i1">Corriente fundamental I₁ (RMS)</label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">{iFundRms} A</span>
              </div>
              <input
                id="w-i1"
                type="range"
                min={2}
                max={40}
                step={1}
                value={iFundRms}
                onChange={(e) => setIFundRms(Number(e.target.value))}
                className="mt-1 w-full accent-sky-600 cursor-pointer"
              />
            </div>

            {preset !== 'diode-bridge-1ph' && preset !== 'third-harmonic-cap' && preset !== 'thyristor-cycles' && (
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="w-phi">Ángulo fundamental φ₁ (Desfase)</label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">{phi1Deg}°</span>
                </div>
                <input
                  id="w-phi"
                  type="range"
                  min={-60}
                  max={80}
                  step={5}
                  value={phi1Deg}
                  onChange={(e) => setPhi1Deg(Number(e.target.value))}
                  className="mt-1 w-full accent-slate-800 cursor-pointer"
                />
              </div>
            )}

            {preset === 'thyristor-cycles' && (
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="w-du">Ciclo útil de ráfaga D_U = n_C / N</label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {(thyristorDuty * 100).toFixed(0)}% (FP = {Math.sqrt(thyristorDuty).toFixed(2)})
                  </span>
                </div>
                <input
                  id="w-du"
                  type="range"
                  min={0.15}
                  max={1}
                  step={0.05}
                  value={thyristorDuty}
                  onChange={(e) => setThyristorDuty(Number(e.target.value))}
                  className="mt-1 w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            )}

            {preset === 'custom' && (
              <div className="grid grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div>
                  <label htmlFor="w-i3" className="block text-[11px] text-slate-700">
                    3ª Armónica I₃: {i3Pct}%
                  </label>
                  <input
                    id="w-i3"
                    type="range"
                    min={0}
                    max={80}
                    step={5}
                    value={i3Pct}
                    onChange={(e) => setI3Pct(Number(e.target.value))}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                </div>
                <div>
                  <label htmlFor="w-i5" className="block text-[11px] text-slate-700">
                    5ª Armónica I₅: {i5Pct}%
                  </label>
                  <input
                    id="w-i5"
                    type="range"
                    min={0}
                    max={60}
                    step={5}
                    value={i5Pct}
                    onChange={(e) => setI5Pct(Number(e.target.value))}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                </div>
                <div>
                  <label htmlFor="w-i7" className="block text-[11px] text-slate-700">
                    7ª Armónica I₇: {i7Pct}%
                  </label>
                  <input
                    id="w-i7"
                    type="range"
                    min={0}
                    max={40}
                    step={5}
                    value={i7Pct}
                    onChange={(e) => setI7Pct(Number(e.target.value))}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                </div>
                <div>
                  <label htmlFor="w-v3" className="block text-[11px] text-slate-700">
                    3ª Tensión V₃: {v3Pct}%
                  </label>
                  <input
                    id="w-v3"
                    type="range"
                    min={0}
                    max={50}
                    step={5}
                    value={v3Pct}
                    onChange={(e) => setV3Pct(Number(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Contextual Formula & Physical Intuition Box */}
          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
            <p className="font-semibold text-slate-900">Lectura física del osciloscopio</p>
            {preset === 'diode-bridge-1ph' && (
              <p className="mt-1">
                Aunque la onda fundamental está en fase (<code className="font-mono">cos φ₁ = 1</code>),
                la corriente cuadrada contiene armónicas impares <code className="font-mono">1/k</code>.
                Eso reduce el factor de potencia a <code className="font-mono">2√2/π ≈ 0,900</code> por
                pura potencia de distorsión <code className="font-mono">D</code>, sin existir reactiva <code className="font-mono">Q</code>.
              </p>
            )}
            {preset === 'third-harmonic-cap' && (
              <p className="mt-1">
                Al caer la reactancia del capacitor <code className="font-mono">X_C3 = X_C1 / 3</code>, una
                tensión armónica del 60% dispara la corriente a 3ª frecuencia (<code className="font-mono">I₃ = 1,8·I₁</code>),
                elevando el calentamiento y mostrando por qué divergen <strong>Budeanu</strong> y <strong>Czarnecki</strong>.
              </p>
            )}
            {preset === 'thyristor-cycles' && (
              <p className="mt-1">
                Con control en ráfaga, el factor de potencia vale exactamente{' '}
                <code className="font-mono">FP = √D_U</code>. Un horno al 25% de ciclo útil tiene{' '}
                <code className="font-mono">FP = 0,50</code> y genera potencia aleatoria <code className="font-mono">D_R</code>.
              </p>
            )}
            {preset !== 'diode-bridge-1ph' && preset !== 'third-harmonic-cap' && preset !== 'thyristor-cycles' && (
              <p className="mt-1">
                Observá los lóbulos negativos de <code className="font-mono">p(t)</code> (bajo el eje cero):
                es energía devuelta a la red en cada semiciclo por reactivos (<code className="font-mono">Q</code>)
                o distorsión armónica (<code className="font-mono">D</code>). Además{' '}
                <code className="font-mono">Factor K = {analysis.kFactor}</code> indica cuánto hay que
                desclasificar térmicamente un transformador ante estas armónicas.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
