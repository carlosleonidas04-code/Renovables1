import { useMemo, useState } from 'react';
import {
  computeSymmetricalAndSpaceTransforms,
  computeThreePhaseMeasurementBench,
  solveKennellyDeltaToStar,
  solveSecuencimetro,
} from '../../utils/electrotecniaEngine';

type LoadPreset = 'balanced' | 'unbalanced' | 'high-angle' | 'single-phase';

export function ThreePhaseTransformsLab() {
  // 3-phase currents & phase angles
  const [iR, setIR] = useState(12);
  const [iS, setIS] = useState(12);
  const [iT, setIT] = useState(12);
  const [phiR, setPhiR] = useState(25);
  const [phiS, setPhiS] = useState(25);
  const [phiT, setPhiT] = useState(25);
  const [thetaPark, setThetaPark] = useState(30);

  // Secuencimetro state (Cap. 2 Ej. 2.4.1)
  const [sequence, setSequence] = useState<'RST' | 'RTS'>('RST');
  const [capUf, setCapUf] = useState(1.5);

  // Kennelly Delta->Star state
  const [zDeltaOhm, setZDeltaOhm] = useState(30);

  const applyPreset = (p: LoadPreset) => {
    if (p === 'balanced') {
      setIR(12); setIS(12); setIT(12);
      setPhiR(25); setPhiS(25); setPhiT(25);
    } else if (p === 'unbalanced') {
      setIR(16); setIS(7); setIT(11);
      setPhiR(10); setPhiS(55); setPhiT(30);
    } else if (p === 'high-angle') {
      setIR(10); setIS(10); setIT(10);
      setPhiR(70); setPhiS(70); setPhiT(70);
    } else {
      setIR(18); setIS(0); setIT(0);
      setPhiR(15); setPhiS(0); setPhiT(0);
    }
  };

  const bench = useMemo(
    () => computeThreePhaseMeasurementBench(220, iR, iS, iT, phiR, phiS, phiT),
    [iR, iS, iT, phiR, phiS, phiT]
  );

  const transforms = useMemo(
    () =>
      computeSymmetricalAndSpaceTransforms(
        iR,
        0 - phiR,
        iS,
        -120 - phiS,
        iT,
        120 - phiT,
        thetaPark,
        220
      ),
    [iR, iS, iT, phiR, phiS, phiT, thetaPark]
  );

  const secuencimetro = useMemo(
    () => solveSecuencimetro(1210, capUf, 50, sequence, 220),
    [capUf, sequence]
  );

  const kennelly = useMemo(
    () =>
      solveKennellyDeltaToStar(
        { re: zDeltaOhm, im: 0 },
        { re: zDeltaOhm, im: 0 },
        { re: zDeltaOhm, im: 0 }
      ),
    [zDeltaOhm]
  );

  // Phasor vector helper
  const maxMag = Math.max(10, iR, iS, iT);
  const scale = 68 / maxMag;
  const vecEnd = (mag: number, deg: number, cx: number, cy: number) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x: cx + mag * scale * Math.cos(rad),
      y: cy - mag * scale * Math.sin(rad),
    };
  };

  const pR = vecEnd(iR, 0 - phiR, 120, 110);
  const pS = vecEnd(iS, -120 - phiS, 120, 110);
  const pT = vecEnd(iT, 120 - phiT, 120, 110);

  // Space vector (alpha, beta) projection
  const spaceMag = Math.hypot(transforms.iAlpha, transforms.iBeta);
  const spaceScale = 64 / Math.max(12, spaceMag);
  const svX = 360 + transforms.iAlpha * spaceScale;
  const svY = 110 - transforms.iBeta * spaceScale;
  const dRad = (thetaPark * Math.PI) / 180;
  const dAxisX = 360 + 68 * Math.cos(dRad);
  const dAxisY = 110 - 68 * Math.sin(dRad);
  const qAxisX = 360 - 68 * Math.sin(dRad);
  const qAxisY = 110 - 68 * Math.cos(dRad);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Interactive Stage (7 cols) */}
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Diagrama Fasorial R-S-T, Fortescue y Transformación Clarke / Park / Akagi
              </h3>
              <p className="text-xs text-slate-500">
                Caps. 2, 4 y 5 · Red 380/220 V · Desequilibrio I₋ / I₊ = {transforms.unbalanceFactorPct}%
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-emerald-700">
              ● I_N = {bench.iNeutralA} A
            </span>
          </div>

          {/* Dual SVG: Phasors R-S-T & Clarke-Park Frame */}
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 lab-grid-bg">
            <svg
              viewBox="0 0 500 220"
              className="w-full h-auto"
              role="img"
              aria-label="Diagrama fasorial trifásico R-S-T y plano de transformación Clarke-Park"
            >
              {/* Left circle: RST Phasors */}
              <circle cx="120" cy="110" r="72" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
              <line x1="42" y1="110" x2="198" y2="110" stroke="#E2E8F0" strokeWidth="1" />
              <line x1="120" y1="32" x2="120" y2="188" stroke="#E2E8F0" strokeWidth="1" />
              <text x="120" y="20" textAnchor="middle" fontSize="10.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">
                Fasores R-S-T (A)
              </text>

              {/* R, S, T voltage dashed reference */}
              <line x1="120" y1="110" x2="190" y2="110" stroke="#D97706" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.6" />
              <line x1="120" y1="110" x2={120 - 35} y2={110 + 60.6} stroke="#0284C7" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.6" />
              <line x1="120" y1="110" x2={120 - 35} y2={110 - 60.6} stroke="#059669" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.6" />

              {/* Current vectors */}
              <line x1="120" y1="110" x2={pR.x} y2={pR.y} stroke="#D97706" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx={pR.x} cy={pR.y} r="3.5" fill="#D97706" />
              <text x={pR.x + 6} y={pR.y + 3} fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" fill="#B45309">
                I_R
              </text>

              <line x1="120" y1="110" x2={pS.x} y2={pS.y} stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx={pS.x} cy={pS.y} r="3.5" fill="#0284C7" />
              <text x={pS.x - 18} y={pS.y + 10} fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0369A1">
                I_S
              </text>

              <line x1="120" y1="110" x2={pT.x} y2={pT.y} stroke="#059669" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx={pT.x} cy={pT.y} r="3.5" fill="#059669" />
              <text x={pT.x - 16} y={pT.y - 6} fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" fill="#047857">
                I_T
              </text>

              {/* Right circle: Clarke alpha-beta + Park d-q */}
              <circle cx="360" cy="110" r="72" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
              <line x1="282" y1="110" x2="438" y2="110" stroke="#94A3B8" strokeWidth="1" />
              <line x1="360" y1="32" x2="360" y2="188" stroke="#94A3B8" strokeWidth="1" />
              <text x="360" y="20" textAnchor="middle" fontSize="10.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">
                Plano α-β y Marco d-q (θ={thetaPark}°)
              </text>
              <text x="441" y="113" fontSize="10" fontFamily="IBM Plex Mono" fill="#64748B">α</text>
              <text x="364" y="38" fontSize="10" fontFamily="IBM Plex Mono" fill="#64748B">β</text>

              {/* Rotating Park axes d, q */}
              <line x1="360" y1="110" x2={dAxisX} y2={dAxisY} stroke="#E11D48" strokeDasharray="4 3" strokeWidth="1.6" />
              <text x={dAxisX + 4} y={dAxisY} fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" fill="#BE123C">d</text>
              <line x1="360" y1="110" x2={qAxisX} y2={qAxisY} stroke="#7C3AED" strokeDasharray="4 3" strokeWidth="1.6" />
              <text x={qAxisX - 8} y={qAxisY} fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" fill="#6D28D9">q</text>

              {/* Resultant space vector I_vec */}
              <line x1="360" y1="110" x2={svX} y2={svY} stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
              <circle cx={svX} cy={svY} r="4.5" fill="#D97706" stroke="#0F172A" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Fortescue / Clarke / Park / Akagi Readout */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
              <span className="text-[11px] text-slate-500">Fortescue I₊ / I₋ / I₀</span>
              <p className="mt-0.5 font-mono text-xs font-bold text-slate-900 tabular-nums">
                {transforms.iPosMag} / {transforms.iNegMag} / {transforms.iZeroMag} A
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
              <span className="text-[11px] text-slate-500">Clarke (i_α, i_β)</span>
              <p className="mt-0.5 font-mono text-xs font-bold text-slate-900 tabular-nums">
                {transforms.iAlpha} A, {transforms.iBeta} A
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
              <span className="text-[11px] text-slate-500">Park (i_d, i_q)</span>
              <p className="mt-0.5 font-mono text-xs font-bold text-slate-900 tabular-nums">
                {transforms.iD} A, {transforms.iQ} A
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
              <span className="text-[11px] text-slate-500">Akagi p / q instant.</span>
              <p className="mt-0.5 font-mono text-xs font-bold text-slate-900 tabular-nums">
                {transforms.akagiP_W} W / {transforms.akagiQ_Var} VAr
              </p>
            </div>
          </div>
        </div>

        {/* Aaron vs Boucherot + Buchholtz Comparison Bench */}
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-display text-sm font-bold text-slate-900">
              Banco de Medición Cap. 4: Aaron (2 Vatímetros) vs Boucherot vs Buchholtz
            </h4>
            <span
              className={`font-mono text-xs font-semibold ${
                bench.qAaronErrorPct > 2 ? 'text-rose-700' : 'text-emerald-700'
              }`}
            >
              {bench.qAaronErrorPct > 2
                ? `▲ Error Q Aaron por desequilibrio: ${bench.qAaronErrorPct}%`
                : '● Q Aaron y Q Boucherot coinciden'}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="font-semibold text-slate-900">Método de Aaron (3 hilos)</p>
              <p className="mt-1 font-mono text-slate-700 tabular-nums">
                W_A = {bench.wAaronA_W} W
                <br />
                W_B = {bench.wAaronB_W} W
              </p>
              <p className="mt-1.5 font-mono font-bold text-slate-900 tabular-nums">
                P = W_A+W_B = {bench.pAaronW} W
                <br />
                Q_Aaron = {bench.qAaronApproxVar} VAr
              </p>
              {bench.wAaronB_W < 0 && (
                <p className="mt-1 text-[11px] font-medium text-amber-800">
                  ▲ W_B negativo (φ &gt; 60°): invertir bobina voltimétrica y restar.
                </p>
              )}
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="font-semibold text-slate-900">Método de Boucherot (Q Exacta)</p>
              <p className="mt-1 font-mono text-slate-700 tabular-nums">
                W_R={bench.wBouchR_W} · W_S={bench.wBouchS_W}
                <br />
                W_T={bench.wBouchT_W} W
              </p>
              <p className="mt-1.5 font-mono font-bold text-emerald-700 tabular-nums">
                Q_Bouch = {bench.qBoucherotVar} VAr
                <br />
                Q_real = {bench.qTotalVar} VAr
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="font-semibold text-slate-900">Buchholtz / IEEE 1459</p>
              <p className="mt-1 font-mono text-slate-700 tabular-nums">
                S_V = {bench.sVectorVa} VA (FP_V={bench.fpVector})
                <br />
                S_A = {bench.sArithmeticVa} VA
              </p>
              <p className="mt-1.5 font-mono font-bold text-sky-700 tabular-nums">
                S_eq = {bench.sEquivalentVa} VA
                <br />
                FP_eq = {bench.fpEquivalent}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Controls + Secuencímetro + Kennelly (5 cols) */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h4 className="font-display text-sm font-bold text-slate-900">
            Control de Carga Trifásica (R, S, T) y Rotor Park
          </h4>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {(
              [
                { id: 'balanced', label: 'Equilibrada cos φ=0,9' },
                { id: 'unbalanced', label: 'Desequilibrada' },
                { id: 'high-angle', label: 'Ángulo 70° (W_B < 0)' },
                { id: 'single-phase', label: 'Solo Fase R' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => applyPreset(btn.id)}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div>
              <label htmlFor="t-ir" className="block text-slate-700">I_R: {iR} A</label>
              <input id="t-ir" type="range" min={0} max={25} value={iR} onChange={(e) => setIR(Number(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
            </div>
            <div>
              <label htmlFor="t-pr" className="block text-slate-700">φ_R: {phiR}°</label>
              <input id="t-pr" type="range" min={-60} max={85} step={5} value={phiR} onChange={(e) => setPhiR(Number(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
            </div>
            <div>
              <label htmlFor="t-is" className="block text-slate-700">I_S: {iS} A</label>
              <input id="t-is" type="range" min={0} max={25} value={iS} onChange={(e) => setIS(Number(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
            </div>
            <div>
              <label htmlFor="t-ps" className="block text-slate-700">φ_S: {phiS}°</label>
              <input id="t-ps" type="range" min={-60} max={85} step={5} value={phiS} onChange={(e) => setPhiS(Number(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
            </div>
            <div>
              <label htmlFor="t-it" className="block text-slate-700">I_T: {iT} A</label>
              <input id="t-it" type="range" min={0} max={25} value={iT} onChange={(e) => setIT(Number(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
            </div>
            <div>
              <label htmlFor="t-pt" className="block text-slate-700">φ_T: {phiT}°</label>
              <input id="t-pt" type="range" min={-60} max={85} step={5} value={phiT} onChange={(e) => setPhiT(Number(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
            </div>
          </div>

          <div className="mt-3">
            <div className="flex justify-between text-xs font-medium text-slate-700">
              <label htmlFor="t-park">Ángulo de marco rotante Park (θ)</label>
              <span className="font-mono font-semibold tabular-nums">{thetaPark}°</span>
            </div>
            <input
              id="t-park"
              type="range"
              min={0}
              max={360}
              step={10}
              value={thetaPark}
              onChange={(e) => setThetaPark(Number(e.target.value))}
              className="mt-1 w-full accent-slate-800 cursor-pointer"
            />
          </div>
        </div>

        {/* Interactive Secuencimetro Ej. 2.4.1 & Kennelly */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-display text-sm font-bold text-slate-900">
                Secuencímetro Analógico (Tacca Ej. 2.4.1)
              </h4>
              <div className="flex rounded-md border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setSequence('RST')}
                  className={`rounded px-2 py-0.5 cursor-pointer ${sequence === 'RST' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
                >
                  R-S-T
                </button>
                <button
                  type="button"
                  onClick={() => setSequence('RTS')}
                  className={`rounded px-2 py-0.5 cursor-pointer ${sequence === 'RTS' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
                >
                  R-T-S
                </button>
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2.5 text-xs">
              <div
                className={`rounded-lg border p-2.5 ${
                  secuencimetro.brighterPhase === 'R'
                    ? 'border-amber-400 bg-amber-50'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <p className="font-mono text-[11px] font-bold text-slate-900">Lámpara R: {secuencimetro.iR_mA} mA</p>
                <p className="text-[11px] text-slate-600">{secuencimetro.lampRStatus}</p>
              </div>
              <div
                className={`rounded-lg border p-2.5 ${
                  secuencimetro.brighterPhase === 'T'
                    ? 'border-amber-400 bg-amber-50'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <p className="font-mono text-[11px] font-bold text-slate-900">Lámpara T: {secuencimetro.iT_mA} mA</p>
                <p className="text-[11px] text-slate-600">{secuencimetro.lampTStatus}</p>
              </div>
            </div>
            <div className="mt-2">
              <label htmlFor="sec-cap" className="flex justify-between text-[11px] text-slate-600">
                <span>Capacitor en fase S (X_C = {secuencimetro.xcOhm} Ω)</span>
                <span className="font-mono font-semibold tabular-nums">{capUf} µF</span>
              </label>
              <input
                id="sec-cap"
                type="range"
                min={0.5}
                max={4.0}
                step={0.1}
                value={capUf}
                onChange={(e) => setCapUf(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-display font-bold text-slate-900">Kennelly Δ → Y</span>
              <span className="font-mono text-slate-700 tabular-nums">
                Z_Δ = {zDeltaOhm} Ω → Z_Y = {kennelly.zR.re.toFixed(1)} Ω
              </span>
            </div>
            <input
              aria-label="Impedancia triángulo Z_Delta en Ohmios"
              type="range"
              min={6}
              max={90}
              step={3}
              value={zDeltaOhm}
              onChange={(e) => setZDeltaOhm(Number(e.target.value))}
              className="mt-1 w-full accent-slate-700 cursor-pointer"
            />
          </div>

          <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3 text-xs text-rose-950">
            <p className="font-mono text-[10px] font-bold text-rose-800">
              ▲ PROTOCOLO CRÍTICO CON TI (CAP. 4)
            </p>
            <p className="mt-1 leading-relaxed">
              Nunca abras el secundario de un Transformador de Intensidad (TI) con corriente primaria:
              cortocircuitá siempre S1–S2 antes de desconectar el amperímetro o vatímetro.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
