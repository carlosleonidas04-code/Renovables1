import { useMemo, useState } from 'react';
import {
  calculateRayleighAnnualEnergy,
  calculateWindResourcePhysics,
  evaluateObstacleTurbulence,
} from '../../utils/windManualEngine';
import {
  INTI_MEASURED_POWER_CURVE,
  INTI_RAYLEIGH_BENCHMARK,
  VEGETATION_INDEX_SCALE,
} from '../../data/windManualBookData';

export function WindResourceAndSitingLab() {
  // Block A: Ehrlich 2H x 20H Wake + Altitude Air Density
  const [obstacleHeightM, setObstacleHeightM] = useState(10);
  const [distanceDownwindM, setDistanceDownwindM] = useState(80);
  const [towerHeightM, setTowerHeightM] = useState(14);
  const [baseWindMs, setBaseWindMs] = useState(6.2);
  const [elevationM, setElevationM] = useState(640); // San Juan ~640 m
  const [ambientTempC, setAmbientTempC] = useState(18);
  const [rotorDiameterM, setRotorDiameterM] = useState(7); // 10 kW reference

  // Block B: Vegetation Index & Wind Rose Sector
  const [selectedVegCode, setSelectedVegCode] = useState('03');
  const [dominantSector, setDominantSector] = useState<'SSE' | 'S' | 'OSO' | 'NNO'>('SSE');

  // Block C: Rayleigh EAP & INTI Cutral Có Power Curve
  const [siteMeanWindMs, setSiteMeanWindMs] = useState(6.0);
  const [turbineRatedW, setTurbineRatedW] = useState(750);

  const wake = useMemo(
    () =>
      evaluateObstacleTurbulence({
        obstacleHeightM,
        distanceDownwindM,
        towerHubHeightM: towerHeightM,
        baseWindSpeedMs: baseWindMs,
      }),
    [obstacleHeightM, distanceDownwindM, towerHeightM, baseWindMs]
  );

  const physics = useMemo(
    () =>
      calculateWindResourcePhysics(
        wake.adjustedWindSpeedMs,
        rotorDiameterM,
        elevationM,
        ambientTempC,
        0.35
      ),
    [wake.adjustedWindSpeedMs, rotorDiameterM, elevationM, ambientTempC]
  );

  const selectedVeg =
    VEGETATION_INDEX_SCALE.find((v) => v.code === selectedVegCode) ??
    VEGETATION_INDEX_SCALE[3];

  const rayleigh = useMemo(
    () => calculateRayleighAnnualEnergy(siteMeanWindMs, turbineRatedW),
    [siteMeanWindMs, turbineRatedW]
  );

  const rayleighSeries = useMemo(
    () =>
      [4, 5, 6, 7, 8, 9, 10].map((v) => ({
        v,
        ...calculateRayleighAnnualEnergy(v, turbineRatedW),
      })),
    [turbineRatedW]
  );

  const maxSeriesKwh = Math.max(2500, ...rayleighSeries.map((r) => r.annualEnergyKwh));

  // Wind rose directional frequencies based on dominant sector
  const roseDirections = useMemo(() => {
    const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'];
    return dirs.map((d, i) => {
      const domIdx = dirs.indexOf(dominantSector);
      const diff = Math.min(Math.abs(i - domIdx), 16 - Math.abs(i - domIdx));
      const freqPct = diff === 0 ? 28 : diff === 1 ? 16 : diff === 2 ? 9 : 2.5 + (i % 3) * 1.2;
      const stormGust = d === 'ONO' || d === 'NO' ? 21 : 12;
      return { dir: d, angleDeg: i * 22.5, freqPct, stormGust };
    });
  }, [dominantSector]);

  // SVG layout helpers for Ehrlich 2H x 20H wake diagram
  const obstacleScreenX = 115;
  const maxMeterSpan = 180;
  const pxPerM = 460 / maxMeterSpan;
  const treeHpx = Math.min(64, obstacleHeightM * 3.5);
  const wakeHpx = Math.min(112, wake.wakeHeightM * 3.4);
  const wakeEndX = Math.min(585, obstacleScreenX + wake.downwindZoneM * pxPerM);
  const towerX = Math.min(575, obstacleScreenX + distanceDownwindM * pxPerM);
  const towerHpx = Math.min(144, towerHeightM * 3.7);

  return (
    <div className="space-y-6">
      {/* SECTION A: Ehrlich 2H x 20H Wake Turbulence Infographic */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <p className="font-mono text-[11px] font-semibold text-sky-700">
              INTI §4.3 &amp; BUN-CA ANEXO 4 · INFOGRAFÍA DE TURBULENCIA Y DENSIDAD POR ALTITUD
            </p>
            <h4 className="font-display text-base font-bold text-slate-900">
              Burbuja de Obstáculo (2H × 20H de Ehrlich), Altura de Torre y Densidad ρ(T, h)
            </h4>
          </div>
          <button
            type="button"
            onClick={() => {
              setTowerHeightM(Math.min(36, Math.max(towerHeightM, Math.ceil(wake.recommendedMinTowerM))));
            }}
            className="rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-900 transition-colors hover:bg-sky-100 cursor-pointer"
          >
            Elevar torre sobre estela (≥ {wake.recommendedMinTowerM} m)
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 lab-grid-bg">
              <svg
                viewBox="0 0 610 220"
                className="w-full h-auto"
                role="img"
                aria-label="Infografía de zona de turbulencia 2H por 20H detrás de un obstáculo y altura segura de torre eólica"
              >
                {/* Ground line */}
                <line x1="20" y1="185" x2="592" y2="185" stroke="#475569" strokeWidth="2" />

                {/* Turbulent Wake Dome (2H height, 2H upwind, 20H downwind) */}
                {!wake.ignoredByDistance && (
                  <path
                    d={`M ${Math.max(24, obstacleScreenX - wake.upwindZoneM * pxPerM)} 185 Q ${obstacleScreenX} ${
                      185 - wakeHpx * 1.45
                    } ${obstacleScreenX + 55} ${185 - wakeHpx} Q ${(obstacleScreenX + wakeEndX) / 2} ${
                      185 - wakeHpx * 0.72
                    } ${wakeEndX} 185 Z`}
                    fill="#F59E0B"
                    fillOpacity="0.18"
                    stroke="#D97706"
                    strokeWidth="1.6"
                    strokeDasharray="5 4"
                  />
                )}

                {/* Obstacle (Tree / Barn silhouette of height H) */}
                <g transform={`translate(${obstacleScreenX}, 185)`}>
                  <rect x="-16" y={-treeHpx * 0.55} width="20" height={treeHpx * 0.55} fill="#64748B" />
                  <circle cx="8" cy={-treeHpx * 0.65} r={Math.max(10, treeHpx * 0.38)} fill="#334155" />
                  <text x="0" y="16" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">
                    Obstáculo H={obstacleHeightM}m
                  </text>
                </g>

                {/* Laminar vs eddy wind streamlines */}
                {[36, 62].map((yPos) => (
                  <path
                    key={yPos}
                    d={`M 24 ${yPos} Q 180 ${yPos - 6} 580 ${yPos}`}
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="1.8"
                    strokeDasharray="8 6"
                  />
                ))}
                <text x="28" y="25" fontSize="9.5" fontFamily="IBM Plex Mono" fontWeight="600" fill="#0369A1">
                  Flujo laminar libre (sin perturbación) →
                </text>

                {/* Tower & Rotor at user distance */}
                <g transform={`translate(${towerX}, 185)`}>
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2={-towerHpx}
                    stroke={wake.insideTurbulentBubble ? '#DC2626' : '#059669'}
                    strokeWidth="4"
                  />
                  {/* Rotor blades */}
                  <circle cx="0" cy={-towerHpx} r="5" fill="#0F172A" />
                  <line x1="0" y1={-towerHpx} x2="-13" y2={-towerHpx - 18} stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="0" y1={-towerHpx} x2="18" y2={-towerHpx + 6} stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="0" y1={-towerHpx} x2="-6" y2={-towerHpx + 20} stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
                  <text
                    x="0"
                    y="16"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="IBM Plex Mono"
                    fontWeight="700"
                    fill={wake.insideTurbulentBubble ? '#DC2626' : '#059669'}
                  >
                    Torre {towerHeightM}m ({distanceDownwindM}m)
                  </text>
                </g>

                {/* 2H Elevation Marker */}
                {!wake.ignoredByDistance && (
                  <g>
                    <line
                      x1={obstacleScreenX + 28}
                      y1={185 - wakeHpx}
                      x2={obstacleScreenX + 120}
                      y2={185 - wakeHpx}
                      stroke="#B45309"
                      strokeWidth="1"
                      strokeDasharray="3 2"
                    />
                    <text
                      x={obstacleScreenX + 75}
                      y={185 - wakeHpx - 6}
                      textAnchor="middle"
                      fontSize="9"
                      fontFamily="IBM Plex Mono"
                      fontWeight="700"
                      fill="#B45309"
                    >
                      Altura estela = 2H ({wake.wakeHeightM} m)
                    </text>
                  </g>
                )}

                <text x="305" y="213" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#475569">
                  Alcance teórico sotavento: 20H = {wake.downwindZoneM} m · Tope de influencia INTI: 150 m
                </text>
              </svg>
            </div>

            <div
              className={`rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                wake.insideTurbulentBubble
                  ? 'border-rose-200 bg-rose-50 text-rose-950'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-950'
              }`}
            >
              {wake.verdictLabel}
              {wake.insideTurbulentBubble && (
                <span className="ml-2 font-mono font-bold tabular-nums">
                  (Pérdida estimada de potencia: −{wake.powerPenaltyPct}%)
                </span>
              )}
            </div>

            {/* Live Physics & Air Density KPI Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">Densidad aire (ρ)</span>
                <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                  {physics.airDensityKgM3} <span className="text-[11px] font-normal">kg/m³</span>
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">Viento efectivo buje</span>
                <p className="mt-0.5 font-mono text-lg font-bold text-sky-700 tabular-nums">
                  {physics.windSpeedMs} <span className="text-[11px] font-normal">m/s</span>
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">Potencia eólica útil (35%)</span>
                <p className="mt-0.5 font-mono text-lg font-bold text-emerald-700 tabular-nums">
                  {(physics.modernSystemPowerW / 1000).toFixed(2)}{' '}
                  <span className="text-[11px] font-normal">kW</span>
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">Tope teórico Betz</span>
                <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                  {(physics.betzMaxPowerW / 1000).toFixed(2)}{' '}
                  <span className="text-[11px] font-normal">kW</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Sliders */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="siting-h">Obstáculo (H)</label>
                  <span className="font-mono font-semibold tabular-nums">{obstacleHeightM} m</span>
                </div>
                <input
                  id="siting-h"
                  type="range"
                  min={3}
                  max={18}
                  step={1}
                  value={obstacleHeightM}
                  onChange={(e) => setObstacleHeightM(Number(e.target.value))}
                  className="mt-1 w-full accent-amber-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="siting-dist">Distancia sotavento</label>
                  <span className="font-mono font-semibold tabular-nums">{distanceDownwindM} m</span>
                </div>
                <input
                  id="siting-dist"
                  type="range"
                  min={10}
                  max={170}
                  step={5}
                  value={distanceDownwindM}
                  onChange={(e) => setDistanceDownwindM(Number(e.target.value))}
                  className="mt-1 w-full accent-amber-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="siting-tower">Altura de torre</label>
                  <span className="font-mono font-semibold tabular-nums">{towerHeightM} m</span>
                </div>
                <input
                  id="siting-tower"
                  type="range"
                  min={6}
                  max={36}
                  step={1}
                  value={towerHeightM}
                  onChange={(e) => setTowerHeightM(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="siting-wind">Viento a 10 m</label>
                  <span className="font-mono font-semibold tabular-nums">
                    {baseWindMs} m/s ({Math.round(baseWindMs * 3.6)} km/h)
                  </span>
                </div>
                <input
                  id="siting-wind"
                  type="range"
                  min={3}
                  max={12}
                  step={0.2}
                  value={baseWindMs}
                  onChange={(e) => setBaseWindMs(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="siting-elev">Altitud del sitio</label>
                  <span className="font-mono font-semibold tabular-nums">{elevationM} m s.n.m.</span>
                </div>
                <input
                  id="siting-elev"
                  type="range"
                  min={0}
                  max={3500}
                  step={100}
                  value={elevationM}
                  onChange={(e) => setElevationM(Number(e.target.value))}
                  className="mt-1 w-full accent-slate-800 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="siting-diam">Diámetro rotor (D)</label>
                  <span className="font-mono font-semibold tabular-nums">Ø {rotorDiameterM} m</span>
                </div>
                <input
                  id="siting-diam"
                  type="range"
                  min={2}
                  max={24}
                  step={1}
                  value={rotorDiameterM}
                  onChange={(e) => setRotorDiameterM(Number(e.target.value))}
                  className="mt-1 w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="siting-temp">Temperatura ambiente</label>
                <span className="font-mono font-semibold tabular-nums">{ambientTempC} °C</span>
              </div>
              <input
                id="siting-temp"
                type="range"
                min={-5}
                max={42}
                step={1}
                value={ambientTempC}
                onChange={(e) => setAmbientTempC(Number(e.target.value))}
                className="mt-1 w-full accent-rose-600 cursor-pointer"
              />
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
              <p className="font-semibold text-slate-900">Criterio BUN-CA / Cuyo (Altitud y Energía)</p>
              <p className="mt-1">
                Al nivel del mar a 15 °C la densidad estándar es{' '}
                <strong className="font-mono">1,225 kg/m³</strong>. En valles cordilleranos (ej. 2.500 m),
                el aire menos denso reduce la energía cinética disponible{' '}
                <strong className="font-mono">({physics.kineticEnergyJm3} J/m³)</strong> en un 25%.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION B: Vegetation Deformation Index (00–07) & Polar Wind Rose */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Vegetation Index (UFLO 2009 / INTI p. 22) */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5">
          <div className="border-b border-slate-100 pb-3">
            <p className="font-mono text-[11px] font-semibold text-emerald-700">
              INTI §4.2 (UFLO 2009) · INDICADOR BIOLÓGICO EN CAMPO
            </p>
            <h4 className="font-display text-base font-bold text-slate-900">
              Índice de Deformación de Vegetación (Códigos 00 – 07)
            </h4>
            <p className="mt-0.5 text-xs text-slate-600">
              Cuando no hay anemómetro previo, la morfología de los árboles expuestos estima la velocidad media anual del viento.
            </p>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8">
            {VEGETATION_INDEX_SCALE.map((item) => {
              const active = item.code === selectedVeg.code;
              const bendPx = (item.crownTiltDeg / 72) * 18;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setSelectedVegCode(item.code)}
                  className={`flex flex-col items-center rounded-lg border p-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600'
                      : 'border-slate-200 bg-slate-50 hover:bg-white'
                  }`}
                >
                  <svg viewBox="0 0 56 64" className="h-14 w-12" aria-hidden="true">
                    <line x1="6" y1="58" x2="50" y2="58" stroke="#94A3B8" strokeWidth="1.5" />
                    {/* Trunk */}
                    <path
                      d={`M 22 58 Q ${22 + bendPx * 0.3} 40 ${22 + bendPx * 0.75} 28`}
                      fill="none"
                      stroke="#78350F"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    {/* Deformed Canopy */}
                    <ellipse
                      cx={23 + bendPx}
                      cy={22 + item.crownTiltDeg * 0.14}
                      rx={11 + bendPx * 0.38}
                      ry={Math.max(5.5, 13 - bendPx * 0.35)}
                      fill={
                        item.viability === 'No viable'
                          ? '#94A3B8'
                          : item.viability === 'Límite'
                          ? '#D97706'
                          : '#059669'
                      }
                      opacity="0.85"
                    />
                  </svg>
                  <span className="mt-1 font-mono text-[11px] font-bold text-slate-900">
                    {item.code}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    {item.speedRangeLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-display text-sm font-bold text-slate-900">
                Código {selectedVeg.code} · {selectedVeg.label} ({selectedVeg.speedRangeLabel})
              </h5>
              <span
                className={`font-mono font-bold ${
                  selectedVeg.viability === 'No viable'
                    ? 'text-rose-700'
                    : selectedVeg.viability === 'Límite'
                    ? 'text-amber-700'
                    : 'text-emerald-700'
                }`}
              >
                {selectedVeg.viability === 'No viable'
                  ? '✖ '
                  : selectedVeg.viability === 'Límite'
                  ? '▲ '
                  : '● '}
                {selectedVeg.viability}
              </span>
            </div>
            <p className="mt-1.5 leading-relaxed text-slate-700">{selectedVeg.morphologyNote}</p>
            <p className="mt-2 font-mono text-[11px] text-slate-500">
              Jerarquía oficial de fuentes (INTI §4.2): 1° Mástil ≥ 1 año → 2° Mapa Eólico SIG (CREE) → 3° SMN → 4° Agro-estaciones → 5° Vegetación.
            </p>
          </div>
        </div>

        {/* Polar Wind Rose Infographic */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5">
          <div className="border-b border-slate-100 pb-3">
            <p className="font-mono text-[11px] font-semibold text-sky-700">
              INTI §3.2 &amp; §4.3 · DIRECCIÓN FRECUENTE VS RÁFAGAS
            </p>
            <h4 className="font-display text-base font-bold text-slate-900">
              Rosa de los Vientos Interactiva
            </h4>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {(['SSE', 'S', 'OSO', 'NNO'] as const).map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setDominantSector(sec)}
                className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold cursor-pointer ${
                  dominantSector === sec
                    ? 'border-sky-600 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                }`}
              >
                Sector dominante {sec}
              </button>
            ))}
          </div>

          <svg
            viewBox="0 0 280 220"
            className="mt-3 w-full max-w-[280px] mx-auto h-auto"
            role="img"
            aria-label="Rosa polar de frecuencias del viento comparando dirección predominante frente a ráfagas ocasionales"
          >
            {/* Concentric frequency rings */}
            {[25, 50, 75].map((r) => (
              <circle
                key={r}
                cx="140"
                cy="110"
                r={r}
                fill="none"
                stroke="#E2E8F0"
                strokeDasharray="3 3"
              />
            ))}
            <line x1="140" y1="22" x2="140" y2="198" stroke="#CBD5E1" strokeWidth="1" />
            <line x1="52" y1="110" x2="228" y2="110" stroke="#CBD5E1" strokeWidth="1" />

            {/* Cardinal labels */}
            <text x="140" y="16" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">N</text>
            <text x="140" y="212" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">S</text>
            <text x="236" y="114" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">E</text>
            <text x="36" y="114" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">O</text>

            {/* Rose petals */}
            {roseDirections.map((d) => {
              const rad = ((d.angleDeg - 90) * Math.PI) / 180;
              const len = Math.min(72, d.freqPct * 2.5);
              const x2 = 140 + len * Math.cos(rad);
              const y2 = 110 + len * Math.sin(rad);
              const isDom = d.dir === dominantSector;
              return (
                <line
                  key={d.dir}
                  x1="140"
                  y1="110"
                  x2={x2}
                  y2={y2}
                  stroke={isDom ? '#0284C7' : '#94A3B8'}
                  strokeWidth={isDom ? '7' : '3'}
                  strokeLinecap="round"
                  opacity={isDom ? 0.95 : 0.6}
                />
              );
            })}
            <circle cx="140" cy="110" r="4" fill="#0F172A" />
          </svg>

          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Despejá obstáculos en el rumbo de <strong>vientos más frecuentes ({dominantSector})</strong>: las ráfagas extremas ocasionales duran horas al año, mientras el sector dominante entrega la energía anual.
          </p>
        </div>
      </div>

      {/* SECTION C: INTI Cutral Có Measured Power Curve + Rayleigh EAP Chart */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <p className="font-mono text-[11px] font-semibold text-amber-700">
              INTI §3.4–3.5 (LABORATORIO CUTRAL CÓ) · CURVA DE POTENCIA Y ENERGÍA ANUAL PROBABLE
            </p>
            <h4 className="font-display text-base font-bold text-slate-900">
              Ensayo Normalizado INTI (con Incertidumbre y Plegado/Furling) y Distribución Rayleigh
            </h4>
          </div>
          <span className="font-mono text-xs font-bold text-slate-900 tabular-nums">
            EAP ({turbineRatedW} W @ {siteMeanWindMs} m/s): {rayleigh.annualEnergyKwh.toLocaleString('es-AR')} kWh/año · FC {rayleigh.capacityFactorPct}%
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Chart: INTI Measured Curve + Uncertainty Band */}
          <div className="lg:col-span-6 space-y-3">
            <h5 className="text-xs font-bold text-slate-900">
              Curva de Potencia Medida INTI (Arranque 3 m/s · Pico ~9,5 m/s · Furling ≥ 12 m/s)
            </h5>
            <svg
              viewBox="0 0 520 210"
              className="w-full h-auto rounded-lg border border-slate-200 bg-slate-50"
              role="img"
              aria-label="Curva de potencia medida por INTI en Cutral Có con banda de incertidumbre y regulación pasiva por plegado"
            >
              <line x1="46" y1="176" x2="495" y2="176" stroke="#94A3B8" strokeWidth="1.2" />
              <line x1="46" y1="20" x2="46" y2="176" stroke="#94A3B8" strokeWidth="1.2" />

              {[250, 500, 750].map((w) => {
                const y = 176 - (w / 850) * 145;
                return (
                  <g key={w}>
                    <line x1="46" y1={y} x2="495" y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
                    <text x="40" y={y + 3} textAnchor="end" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#64748B">
                      {w} W
                    </text>
                  </g>
                );
              })}

              {/* Furling protection zone background */}
              <rect
                x={46 + ((12 - 2) / 18) * 430}
                y="20"
                width={430 - ((12 - 2) / 18) * 430}
                height="156"
                fill="#F59E0B"
                fillOpacity="0.08"
              />
              <text
                x={46 + ((15.5 - 2) / 18) * 430}
                y="34"
                textAnchor="middle"
                fontSize="8.5"
                fontFamily="IBM Plex Mono"
                fontWeight="700"
                fill="#B45309"
              >
                Regulación Furling / Cola
              </text>

              {/* Uncertainty Band Polygon */}
              <polygon
                fill="#0284C7"
                fillOpacity="0.18"
                points={[
                  ...INTI_MEASURED_POWER_CURVE.map((pt) => {
                    const x = 46 + ((pt.v - 2) / 18) * 430;
                    const y = 176 - ((pt.pW + pt.uncW) / 850) * 145;
                    return `${x},${y}`;
                  }),
                  ...[...INTI_MEASURED_POWER_CURVE].reverse().map((pt) => {
                    const x = 46 + ((pt.v - 2) / 18) * 430;
                    const y = 176 - (Math.max(0, pt.pW - pt.uncW) / 850) * 145;
                    return `${x},${y}`;
                  }),
                ].join(' ')}
              />

              {/* Nominal Curve */}
              <polyline
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.6"
                points={INTI_MEASURED_POWER_CURVE.map((pt) => {
                  const x = 46 + ((pt.v - 2) / 18) * 430;
                  const y = 176 - (pt.pW / 850) * 145;
                  return `${x},${y}`;
                }).join(' ')}
              />

              {[4, 8, 12, 16, 20].map((v) => (
                <text
                  key={v}
                  x={46 + ((v - 2) / 18) * 430}
                  y="194"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono"
                  fill="#475569"
                >
                  {v} m/s
                </text>
              ))}
            </svg>
            <p className="text-xs leading-relaxed text-slate-600">
              A diferencia de la curva teórica cúbica infinita, las turbinas de baja potencia con cola pivotante (furling) regulan la entrega entre 11 y 20 m/s para proteger el generador y no quemar los bobinados.
            </p>
          </div>

          {/* Right Chart: Rayleigh EAP + Controls */}
          <div className="lg:col-span-6 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="text-xs font-bold text-slate-900">
                Energía Anual Probable (Rayleigh · Tope 2.000 kWh/año)
              </h5>
              <button
                type="button"
                onClick={() => {
                  setTurbineRatedW(750);
                  setSiteMeanWindMs(6.0);
                }}
                className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Cargar ref. INTI 750 W
              </button>
            </div>

            <svg
              viewBox="0 0 520 175"
              className="w-full h-auto rounded-lg border border-slate-200 bg-slate-50"
              role="img"
              aria-label="Barras de energía anual probable Rayleigh según velocidad media del viento"
            >
              <line x1="46" y1="142" x2="495" y2="142" stroke="#94A3B8" strokeWidth="1.2" />

              {rayleighSeries.map((bar, i) => {
                const x = 68 + i * 60;
                const h = Math.min(115, (bar.annualEnergyKwh / maxSeriesKwh) * 115);
                const selected = Math.abs(bar.v - siteMeanWindMs) < 0.55;
                return (
                  <g key={bar.v}>
                    <rect
                      x={x}
                      y={142 - h}
                      width="36"
                      height={h}
                      rx="3"
                      fill={bar.viableOver2000Kwh ? '#059669' : '#94A3B8'}
                      stroke={selected ? '#0F172A' : 'none'}
                      strokeWidth={selected ? '2' : '0'}
                    />
                    <text x={x + 18} y={142 - h - 5} textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">
                      {bar.annualEnergyKwh}
                    </text>
                    <text x={x + 18} y="159" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#475569">
                      {bar.v} m/s
                    </text>
                  </g>
                );
              })}

              {/* 2,000 kWh viability line rendered on top of bars */}
              {(() => {
                const y2k = 142 - Math.min(115, (2000 / maxSeriesKwh) * 115);
                return (
                  <g>
                    <line x1="46" y1={y2k} x2="495" y2={y2k} stroke="#DC2626" strokeDasharray="4 3" strokeWidth="1.5" />
                    <text
                      x="54"
                      y={y2k - 6}
                      textAnchor="start"
                      fontSize="9"
                      fontFamily="IBM Plex Mono"
                      fontWeight="700"
                      fill="#DC2626"
                      paintOrder="stroke"
                      stroke="#F8FAFC"
                      strokeWidth="4"
                    >
                      Demanda hogar tipo: 2.000 kWh/año
                    </text>
                  </g>
                );
              })()}
            </svg>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="rayleigh-wind">Velocidad media anual del sitio</label>
                  <span className="font-mono font-semibold tabular-nums">{siteMeanWindMs.toFixed(1)} m/s</span>
                </div>
                <input
                  id="rayleigh-wind"
                  type="range"
                  min={3.5}
                  max={10.5}
                  step={0.5}
                  value={siteMeanWindMs}
                  onChange={(e) => setSiteMeanWindMs(Number(e.target.value))}
                  className="mt-1 w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="rayleigh-pwr">Potencia nominal de turbina</label>
                  <span className="font-mono font-semibold tabular-nums">{turbineRatedW} W</span>
                </div>
                <input
                  id="rayleigh-pwr"
                  type="range"
                  min={300}
                  max={5000}
                  step={150}
                  value={turbineRatedW}
                  onChange={(e) => setTurbineRatedW(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
              <strong className="text-slate-900">Tabla Oficial INTI p. 17:</strong> Un equipo clase Cutral Có entrega{' '}
              <span className="font-mono font-semibold">
                {INTI_RAYLEIGH_BENCHMARK[0].aepKwhYr} kWh/año a 4 m/s
              </span>{' '}
              y salta a{' '}
              <span className="font-mono font-semibold text-emerald-700">
                {INTI_RAYLEIGH_BENCHMARK[2].aepKwhYr} kWh/año a 6 m/s
              </span>
              . Exigí siempre certificación estructural contra ráfaga de 50 años y garantía local.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
