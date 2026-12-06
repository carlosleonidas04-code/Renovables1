import { useMemo, useState } from 'react';
import { calculateHydroPower, calculateWindPower } from '../../utils/energyPhysics';

export function WindHydroLab() {
  const [mode, setMode] = useState<'wind' | 'hydro'>('wind');

  // Wind controls
  const [windSpeedMs, setWindSpeedMs] = useState(8.5);
  const [rotorRadiusM, setRotorRadiusM] = useState(20);
  const [cp, setCp] = useState(0.42);

  // Hydro controls (San Juan irrigation canal scale)
  const [flowM3s, setFlowM3s] = useState(2.5);
  const [headM, setHeadM] = useState(12);

  const wind = useMemo(
    () => calculateWindPower(windSpeedMs, rotorRadiusM, cp),
    [windSpeedMs, rotorRadiusM, cp]
  );

  const hydro = useMemo(
    () => calculateHydroPower(flowM3s, headM, 0.82),
    [flowM3s, headM]
  );

  // Power curve points from 0 to 28 m/s
  const windCurve = useMemo(() => {
    const pts: { v: number; p: number }[] = [];
    for (let v = 0; v <= 28; v += 1) {
      pts.push({ v, p: calculateWindPower(v, rotorRadiusM, cp).electricalPowerKw });
    }
    return pts;
  }, [rotorRadiusM, cp]);

  const maxCurveKw = useMemo(
    () => Math.max(100, ...windCurve.map((pt) => pt.p)) * 1.1,
    [windCurve]
  );

  const spinDurationSec =
    wind.rpmEstimate > 0 ? Math.max(0.5, 18 / wind.rpmEstimate) : 0;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Interactive Stage */}
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                {mode === 'wind'
                  ? 'Aerogenerador: Ley Cúbica (v³) y Límite de Betz'
                  : 'Minicentral Hidráulica en Canal de Riego (San Juan)'}
              </h3>
              <p className="text-xs text-slate-500">
                {mode === 'wind'
                  ? '2° Año · Energía Eólica (DTU Wind Energy)'
                  : '2° Año · Energía Minihidráulica (Turbinas de pasada)'}
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
              {mode === 'wind'
                ? wind.regimeLabel
                : `● ${hydro.electricalPowerKw} kW continuos`}
            </span>
          </div>

          {mode === 'wind' ? (
            <>
              {/* Animated Wind Turbine Stage */}
              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 lab-grid-bg">
                <svg
                  viewBox="0 0 640 220"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Animación de aerogenerador y vectores de viento"
                >
                  {/* Wind streamlines */}
                  {[45, 95, 145].map((y, idx) => (
                    <line
                      key={y}
                      x1="30"
                      y1={y}
                      x2="230"
                      y2={y}
                      stroke="#0284C7"
                      strokeWidth="2.5"
                      strokeDasharray="10 12"
                      opacity={Math.min(1, windSpeedMs / 15)}
                      style={{
                        animation:
                          windSpeedMs > 0.5
                            ? `flow-dash ${Math.max(0.25, 2.2 / (windSpeedMs / 5))}s linear infinite`
                            : 'none',
                        animationDelay: `${idx * 0.2}s`,
                      }}
                    />
                  ))}
                  <text
                    x="130"
                    y="175"
                    textAnchor="middle"
                    fontSize="11"
                    fontFamily="IBM Plex Mono"
                    fontWeight="600"
                    fill="#0369A1"
                  >
                    Viento v = {windSpeedMs.toFixed(1)} m/s
                  </text>

                  {/* Tower */}
                  <polygon points="354,196 366,196 363,92 357,92" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
                  <line x1="280" y1="196" x2="450" y2="196" stroke="#64748B" strokeWidth="2" />

                  {/* Rotating Blades */}
                  <g transform="translate(360, 92)">
                    <g
                      style={{
                        transformOrigin: '0px 0px',
                        animation:
                          spinDurationSec > 0
                            ? `spin ${spinDurationSec}s linear infinite`
                            : 'none',
                      }}
                    >
                      {[0, 120, 240].map((deg) => (
                        <g key={deg} transform={`rotate(${deg})`}>
                          <path
                            d="M -3,0 L -4,-62 C -2,-70 2,-70 4,-62 L 3,0 Z"
                            fill="#FFFFFF"
                            stroke="#0F172A"
                            strokeWidth="1.5"
                          />
                        </g>
                      ))}
                    </g>
                    <circle r="7" fill="#0F172A" />
                  </g>

                  {/* Live Output Box */}
                  <g transform="translate(465, 58)">
                    <rect width="150" height="92" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                    <text x="14" y="24" fontSize="10" fontFamily="IBM Plex Mono" fill="#64748B">
                      POTENCIA ELÉCTRICA
                    </text>
                    <text x="14" y="48" fontSize="18" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">
                      {wind.electricalPowerKw} kW
                    </text>
                    <text x="14" y="70" fontSize="10.5" fontFamily="IBM Plex Mono" fill="#0284C7">
                      Rotor: {wind.rpmEstimate} RPM · A={wind.sweptAreaM2} m²
                    </text>
                  </g>
                </svg>
              </div>

              {/* Wind Power Curve Chart */}
              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-sm font-semibold text-slate-900">
                    Curva de Potencia del Aerogenerador (Arranque 3 m/s · Nominal 12 m/s · Corte 25 m/s)
                  </h4>
                </div>
                <svg
                  viewBox="0 0 560 170"
                  className="mt-2 w-full h-auto"
                  role="img"
                  aria-label="Curva cúbica de potencia eólica según velocidad del viento"
                >
                  <line x1="48" y1="138" x2="530" y2="138" stroke="#94A3B8" strokeWidth="1.2" />
                  <line x1="48" y1="16" x2="48" y2="138" stroke="#94A3B8" strokeWidth="1.2" />

                  <polyline
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="2.5"
                    points={windCurve
                      .map((pt) => {
                        const x = 48 + (pt.v / 28) * 480;
                        const y = 138 - (pt.p / maxCurveKw) * 116;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />

                  {/* Current operating point */}
                  {(() => {
                    const cx = 48 + (windSpeedMs / 28) * 480;
                    const cy = 138 - (wind.electricalPowerKw / maxCurveKw) * 116;
                    return (
                      <g>
                        <circle cx={cx} cy={cy} r="5.5" fill="#D97706" stroke="#FFFFFF" strokeWidth="2" />
                        <text
                          x={Math.min(445, cx + 8)}
                          y={Math.max(24, cy - 8)}
                          fontSize="10"
                          fontFamily="IBM Plex Mono"
                          fontWeight="600"
                          fill="#0F172A"
                        >
                          {windSpeedMs} m/s → {wind.electricalPowerKw} kW
                        </text>
                      </g>
                    );
                  })()}

                  <text x="290" y="160" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fill="#64748B">
                    Velocidad del viento [m/s] (0 – 28 m/s)
                  </text>
                </svg>
              </div>
            </>
          ) : (
            /* Hydro Stage */
            <div className="mt-4 space-y-4">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 lab-grid-bg">
                <svg
                  viewBox="0 0 640 220"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Esquema animado de microcentral hidroeléctrica de pasada con tubería forzada"
                >
                  {/* Upper reservoir / canal */}
                  <rect x="30" y="34" width="140" height="36" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
                  <text x="100" y="56" textAnchor="middle" fontSize="10.5" fontFamily="IBM Plex Mono" fontWeight="600" fill="#0369A1">
                    Canal Q = {flowM3s.toFixed(1)} m³/s
                  </text>

                  {/* Penstock pipe */}
                  <line x1="170" y1="54" x2="410" y2="165" stroke="#334155" strokeWidth="14" strokeLinecap="round" />
                  <line
                    x1="170"
                    y1="54"
                    x2="410"
                    y2="165"
                    stroke="#38BDF8"
                    strokeWidth="6"
                    strokeDasharray="10 10"
                    className="animate-flow-fast"
                  />

                  {/* Head height indicator */}
                  <line x1="116" y1="70" x2="116" y2="165" stroke="#64748B" strokeDasharray="4 4" />
                  <line x1="116" y1="165" x2="405" y2="165" stroke="#CBD5E1" strokeDasharray="3 3" />
                  <text
                    x="124"
                    y="124"
                    fontSize="10.5"
                    fontFamily="IBM Plex Mono"
                    fontWeight="600"
                    fill="#0F172A"
                  >
                    Salto H = {headM} m
                  </text>

                  {/* Turbine house */}
                  <g transform="translate(405, 130)">
                    <rect width="110" height="68" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
                    <text x="55" y="22" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#64748B">
                      TURBINA + GEN
                    </text>
                    <text x="55" y="45" textAnchor="middle" fontSize="15" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0284C7">
                      {hydro.electricalPowerKw} kW
                    </text>
                  </g>

                  {/* Tailrace */}
                  <rect x="515" y="176" width="105" height="22" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
                </svg>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <span className="text-[11px] text-slate-500">Potencia hidráulica</span>
                  <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                    {hydro.hydraulicPowerKw} <span className="text-xs font-normal text-slate-500">kW</span>
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <span className="text-[11px] text-slate-500">Potencia eléctrica (η 82%)</span>
                  <p className="mt-0.5 font-mono text-lg font-bold text-sky-700 tabular-nums">
                    {hydro.electricalPowerKw} <span className="text-xs font-normal text-slate-500">kW</span>
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <span className="text-[11px] text-slate-500">Energía diaria (24 h)</span>
                  <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                    {hydro.dailyEnergyKwh.toLocaleString('es-AR')}{' '}
                    <span className="text-xs font-normal text-slate-500">kWh</span>
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <span className="text-[11px] text-slate-500">Hogares equivalentes</span>
                  <p className="mt-0.5 font-mono text-lg font-bold text-emerald-700 tabular-nums">
                    {hydro.homesPowered}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Controls */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setMode('wind')}
              className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'wind'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Energía Eólica (Betz)
            </button>
            <button
              type="button"
              onClick={() => setMode('hydro')}
              className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'hydro'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Minihidráulica (Riego)
            </button>
          </div>

          {mode === 'wind' ? (
            <div className="mt-5 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="wind-speed">Velocidad del viento (v)</label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {windSpeedMs.toFixed(1)} m/s ({Math.round(windSpeedMs * 3.6)} km/h)
                  </span>
                </div>
                <input
                  id="wind-speed"
                  type="range"
                  min={1}
                  max={28}
                  step={0.5}
                  value={windSpeedMs}
                  onChange={(e) => setWindSpeedMs(Number(e.target.value))}
                  className="mt-1.5 w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="wind-radius">Radio de pala (R)</label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {rotorRadiusM} m
                  </span>
                </div>
                <input
                  id="wind-radius"
                  type="range"
                  min={5}
                  max={45}
                  step={1}
                  value={rotorRadiusM}
                  onChange={(e) => setRotorRadiusM(Number(e.target.value))}
                  className="mt-1.5 w-full accent-slate-800 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="wind-cp">Coeficiente de potencia (Cp ≤ 0,593)</label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {cp.toFixed(2)}
                  </span>
                </div>
                <input
                  id="wind-cp"
                  type="range"
                  min={0.2}
                  max={0.55}
                  step={0.01}
                  value={cp}
                  onChange={(e) => setCp(Number(e.target.value))}
                  className="mt-1.5 w-full accent-amber-600 cursor-pointer"
                />
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                <p className="font-semibold text-slate-900">Experimento clave</p>
                <p className="mt-1">
                  Probá poner el viento en <strong>5,0 m/s</strong> y anotá la potencia; luego subí
                  al doble (<strong>10,0 m/s</strong>). Verás que la potencia no se duplica: se
                  multiplica por <strong>8 veces</strong> (2³ = 8). Superados los 25 m/s el rotor se
                  frena para proteger la estructura.
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="hydro-flow">Caudal del canal (Q)</label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {flowM3s.toFixed(1)} m³/s
                  </span>
                </div>
                <input
                  id="hydro-flow"
                  type="range"
                  min={0.5}
                  max={10}
                  step={0.5}
                  value={flowM3s}
                  onChange={(e) => setFlowM3s(Number(e.target.value))}
                  className="mt-1.5 w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="hydro-head">Salto hidráulico neto (H)</label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {headM} m
                  </span>
                </div>
                <input
                  id="hydro-head"
                  type="range"
                  min={2}
                  max={45}
                  step={1}
                  value={headM}
                  onChange={(e) => setHeadM(Number(e.target.value))}
                  className="mt-1.5 w-full accent-amber-600 cursor-pointer"
                />
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-slate-900">
                    Actividad de Prueba (2° Año Minihidráulica)
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFlowM3s(0.5);
                      setHeadM(20);
                    }}
                    className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    Cargar 500 L/s · 20 m
                  </button>
                </div>
                <p className="mt-1.5">
                  Un canal de riego de <strong className="font-mono">500 L/s</strong> (0,5 m³/s) con
                  un salto de <strong className="font-mono">20 m</strong> entrega{' '}
                  <strong className="font-mono">~98 kW brutos</strong> (~80 kW eléctricos con η=82%),
                  ideal para una turbina <strong className="text-slate-900">Francis o Pelton</strong>{' '}
                  con entrega continua las 24 h.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
