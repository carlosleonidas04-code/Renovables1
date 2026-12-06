import { useMemo, useState } from 'react';
import {
  calculatePvModulePoint,
  calculatePvResidentialSizing,
  generateIvCurve,
} from '../../utils/energyPhysics';

const CITIES = [
  { name: 'San Juan (5,8 HSP)', hsp: 5.8 },
  { name: 'Mendoza (5,2 HSP)', hsp: 5.2 },
  { name: 'Córdoba (4,7 HSP)', hsp: 4.7 },
  { name: 'Buenos Aires (4,2 HSP)', hsp: 4.2 },
];

export function PvSolarLab() {
  const [irradiance, setIrradiance] = useState(1000);
  const [cellTempC, setCellTempC] = useState(45);
  const [tiltDeg, setTiltDeg] = useState(30);
  const [seriesCount, setSeriesCount] = useState(6);

  // Sizing calculator state (Day 4 star activity)
  const [monthlyKwh, setMonthlyKwh] = useState(350);
  const [selectedHsp, setSelectedHsp] = useState(5.8);
  const [panelWp, setPanelWp] = useState(550);

  // Interactive hover index on I-V curve
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const pv = useMemo(
    () => calculatePvModulePoint(irradiance, cellTempC, tiltDeg, seriesCount, 1),
    [irradiance, cellTempC, tiltDeg, seriesCount]
  );

  const curve = useMemo(
    () => generateIvCurve(pv.vocV, pv.iscA, pv.vmpV, pv.impA, 32),
    [pv.vocV, pv.iscA, pv.vmpV, pv.impA]
  );

  const sizing = useMemo(
    () => calculatePvResidentialSizing(monthlyKwh, selectedHsp, panelWp, 0.78),
    [monthlyKwh, selectedHsp, panelWp]
  );

  const hoveredPoint = hoverIdx !== null ? curve[hoverIdx] : null;
  const maxP = Math.max(600, pv.pmpW * 1.15);

  return (
    <div className="space-y-6">
      {/* Part A: Physical Cell/String Sandbox + Live I-V / P-V Curves */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Laboratorio Fotovoltaico: Curvas I-V, P-V y Efecto Térmico
                </h3>
                <p className="text-xs text-slate-500">
                  2° Año · Energía Solar Fotovoltaica (Módulo monocristalino 550 Wp)
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-amber-700 tabular-nums">
                ● MPPT: {pv.pmpW} W / módulo
              </span>
            </div>

            {/* Animated Solar Tilt & Photon Array SVG */}
            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 lab-grid-bg">
              <svg
                viewBox="0 0 640 205"
                className="w-full h-auto"
                role="img"
                aria-label="Esquema interactivo de radiación solar sobre arreglo fotovoltaico e inversor"
              >
                {/* Sun & Dynamic Rays */}
                <circle
                  cx="82"
                  cy="46"
                  r={18 + (irradiance / 1200) * 8}
                  fill="#F59E0B"
                  opacity={0.25 + (irradiance / 1200) * 0.75}
                />
                <circle cx="82" cy="46" r="14" fill="#D97706" />
                {[0, 1, 2].map((ray) => (
                  <line
                    key={ray}
                    x1={105 + ray * 18}
                    y1={56 - ray * 6}
                    x2={215 + ray * 26}
                    y2={110 - ray * 4}
                    stroke="#F59E0B"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    opacity={Math.max(0.2, irradiance / 1200)}
                    className="animate-flow"
                  />
                ))}
                <text
                  x="82"
                  y="90"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontFamily="IBM Plex Mono"
                  fontWeight="600"
                  fill="#B45309"
                >
                  {irradiance} W/m²
                </text>

                {/* Tilted PV Panel */}
                <g transform={`translate(245, 130) rotate(${-tiltDeg})`}>
                  <rect
                    x="-55"
                    y="-10"
                    width="110"
                    height="16"
                    rx="2"
                    fill="#1E3A8A"
                    stroke="#0F172A"
                    strokeWidth="1.5"
                  />
                  <line x1="-25" y1="-10" x2="-25" y2="6" stroke="#60A5FA" strokeWidth="1" />
                  <line x1="5" y1="-10" x2="5" y2="6" stroke="#60A5FA" strokeWidth="1" />
                  <line x1="35" y1="-10" x2="35" y2="6" stroke="#60A5FA" strokeWidth="1" />
                </g>
                {/* Mounting pedestal */}
                <line x1="245" y1="135" x2="245" y2="178" stroke="#475569" strokeWidth="4" />
                <line x1="170" y1="178" x2="590" y2="178" stroke="#94A3B8" strokeWidth="2" />
                <text
                  x="245"
                  y="196"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="IBM Plex Mono"
                  fill="#475569"
                >
                  Inclinación β = {tiltDeg}° ({seriesCount} en serie)
                </text>

                {/* DC Bus to Inverter */}
                <line
                  x1="285"
                  y1="148"
                  x2="395"
                  y2="148"
                  stroke="#D97706"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                  className={irradiance > 50 ? 'animate-flow' : ''}
                />
                <text
                  x="340"
                  y="138"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono"
                  fill="#B45309"
                >
                  CC {pv.arrayVocV} V max
                </text>

                {/* Inverter Box */}
                <g transform="translate(395, 114)">
                  <rect
                    width="104"
                    height="62"
                    rx="8"
                    fill="#FFFFFF"
                    stroke="#0F172A"
                    strokeWidth="2"
                  />
                  <text
                    x="52"
                    y="20"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="IBM Plex Mono"
                    fill="#64748B"
                  >
                    INVERSOR MPPT
                  </text>
                  <text
                    x="52"
                    y="42"
                    textAnchor="middle"
                    fontSize="13.5"
                    fontFamily="IBM Plex Mono"
                    fontWeight="700"
                    fill="#0F172A"
                  >
                    {pv.arrayPmpW} W
                  </text>
                </g>

                {/* AC output */}
                <line
                  x1="499"
                  y1="148"
                  x2="585"
                  y2="148"
                  stroke="#059669"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                  className={irradiance > 50 ? 'animate-flow' : ''}
                />
                <text
                  x="542"
                  y="138"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono"
                  fill="#047857"
                >
                  CA 220 V
                </text>
              </svg>
            </div>

            {/* Live Dual I-V and P-V Curve */}
            <div className="mt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-sm font-semibold text-slate-900">
                  Curva Característica I-V (Azul) y Potencia P-V (Ámbar)
                </h4>
                <span className="font-mono text-xs text-slate-600 tabular-nums">
                  {hoveredPoint
                    ? `Probe: ${hoveredPoint.v} V · ${hoveredPoint.i} A · ${hoveredPoint.p} W`
                    : `MPPT: Vmp ${pv.vmpV} V · Imp ${pv.impA} A · Voc ${pv.vocV} V`}
                </span>
              </div>

              <svg
                viewBox="0 0 560 190"
                className="mt-2 w-full h-auto cursor-crosshair"
                role="img"
                aria-label="Curvas I-V y P-V interactivas del módulo fotovoltaico"
                onMouseLeave={() => setHoverIdx(null)}
              >
                <line x1="48" y1="156" x2="512" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
                <line x1="48" y1="18" x2="48" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
                <line x1="512" y1="18" x2="512" y2="156" stroke="#94A3B8" strokeWidth="1.2" />

                {/* I-V Curve */}
                <polyline
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="2.5"
                  points={curve
                    .map((pt) => {
                      const x = 48 + (pt.v / 56) * 464;
                      const y = 156 - (pt.i / 18) * 132;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />

                {/* P-V Curve */}
                <polyline
                  fill="none"
                  stroke="#D97706"
                  strokeWidth="2.5"
                  strokeDasharray="5 3"
                  points={curve
                    .map((pt) => {
                      const x = 48 + (pt.v / 56) * 464;
                      const y = 156 - (pt.p / maxP) * 132;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />

                {/* MPPT dot */}
                {(() => {
                  const mx = 48 + (pv.vmpV / 56) * 464;
                  const my = 156 - (pv.pmpW / maxP) * 132;
                  return (
                    <g>
                      <line
                        x1={mx}
                        y1={my}
                        x2={mx}
                        y2={156}
                        stroke="#D97706"
                        strokeDasharray="2 3"
                        opacity="0.7"
                      />
                      <circle cx={mx} cy={my} r="5" fill="#D97706" stroke="#FFFFFF" strokeWidth="2" />
                    </g>
                  );
                })()}

                {/* Interactive hover slices */}
                {curve.map((pt, idx) => {
                  const x = 48 + (pt.v / 56) * 464;
                  return (
                    <rect
                      key={idx}
                      x={x - 7}
                      y={18}
                      width="14"
                      height="138"
                      fill="transparent"
                      onMouseEnter={() => setHoverIdx(idx)}
                    />
                  );
                })}

                <text x="280" y="178" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fill="#64748B">
                  Tensión de módulo V [V] (0 – 56 V)
                </text>
                <text x="16" y="88" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fill="#0284C7" transform="rotate(-90 16 88)">
                  I [A]
                </text>
                <text x="544" y="88" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fill="#D97706" transform="rotate(-90 544 88)">
                  P [W]
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* Right: Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h4 className="font-display text-sm font-bold text-slate-900">
              Variables Ambientales y String
            </h4>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="pv-irr">Irradiancia solar (G)</label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {irradiance} W/m²
                  </span>
                </div>
                <input
                  id="pv-irr"
                  type="range"
                  min={150}
                  max={1200}
                  step={25}
                  value={irradiance}
                  onChange={(e) => setIrradiance(Number(e.target.value))}
                  className="mt-1.5 w-full accent-amber-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="pv-temp">Temperatura de celda (T)</label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {cellTempC} °C
                  </span>
                </div>
                <input
                  id="pv-temp"
                  type="range"
                  min={5}
                  max={75}
                  step={1}
                  value={cellTempC}
                  onChange={(e) => setCellTempC(Number(e.target.value))}
                  className="mt-1.5 w-full accent-rose-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="pv-tilt">Inclinación del módulo (β)</label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {tiltDeg}°
                  </span>
                </div>
                <input
                  id="pv-tilt"
                  type="range"
                  min={0}
                  max={60}
                  step={5}
                  value={tiltDeg}
                  onChange={(e) => setTiltDeg(Number(e.target.value))}
                  className="mt-1.5 w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="pv-series">Paneles en serie (String)</label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {seriesCount} paneles
                  </span>
                </div>
                <input
                  id="pv-series"
                  type="range"
                  min={2}
                  max={14}
                  step={1}
                  value={seriesCount}
                  onChange={(e) => setSeriesCount(Number(e.target.value))}
                  className="mt-1.5 w-full accent-slate-800 cursor-pointer"
                />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
              <div>
                <span className="text-[11px] text-slate-500">Tensión Voc del String</span>
                <p className="font-mono text-base font-bold text-slate-900 tabular-nums">
                  {pv.arrayVocV} V
                </p>
              </div>
              <div>
                <span className="text-[11px] text-slate-500">Eficiencia de celda</span>
                <p className="font-mono text-base font-bold text-slate-900 tabular-nums">
                  {pv.efficiencyPct} %
                </p>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              Observá: aunque en San Juan hay radiación alta, cuando la celda sube de 25 °C a 65 °C
              cae su tensión <code className="font-mono">Voc</code> y pierde ~13% de potencia. Por
              eso es clave dejar ventilación detrás de los módulos.
            </p>
          </div>
        </div>
      </div>

      {/* Part B: Day 4 Star Activity — Residential Sizing Calculator */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="font-display text-base font-bold text-slate-900">
              Actividad Estrella Día 4: Dimensionador Solar Residencial
            </h4>
            <p className="text-xs text-slate-600">
              Ingresá el consumo mensual de tu boleta eléctrica (kWh/mes) y calculá el sistema real.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500">PR estándar = 78%</span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="sizing-kwh">Consumo mensual de tu vivienda</label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {monthlyKwh} kWh/mes
                </span>
              </div>
              <input
                id="sizing-kwh"
                type="range"
                min={100}
                max={1200}
                step={25}
                value={monthlyKwh}
                onChange={(e) => setMonthlyKwh(Number(e.target.value))}
                className="mt-1.5 w-full accent-amber-600 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sizing-city"
                  className="block text-xs font-medium text-slate-700"
                >
                  Recurso solar (HSP)
                </label>
                <select
                  id="sizing-city"
                  value={selectedHsp}
                  onChange={(e) => setSelectedHsp(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-amber-600 focus:outline-none"
                >
                  {CITIES.map((c) => (
                    <option key={c.name} value={c.hsp}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="sizing-wp"
                  className="block text-xs font-medium text-slate-700"
                >
                  Potencia del panel
                </label>
                <select
                  id="sizing-wp"
                  value={panelWp}
                  onChange={(e) => setPanelWp(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-amber-600 focus:outline-none"
                >
                  <option value={450}>450 Wp</option>
                  <option value={550}>550 Wp (Estándar)</option>
                  <option value={600}>600 Wp (Bifacial)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <span className="text-[11px] text-slate-500">Paneles necesarios</span>
              <p className="mt-1 font-mono text-2xl font-bold text-amber-700 tabular-nums">
                {sizing.panelCount}
              </p>
              <span className="text-[11px] text-slate-500">de {panelWp} Wp c/u</span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <span className="text-[11px] text-slate-500">Potencia instalada</span>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {sizing.installedKwp}{' '}
                <span className="text-xs font-normal text-slate-500">kWp</span>
              </p>
              <span className="text-[11px] text-slate-500">
                Demanda: {sizing.dailyDemandKwh} kWh/día
              </span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <span className="text-[11px] text-slate-500">Inversor sugerido</span>
              <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {sizing.inverterKw}{' '}
                <span className="text-xs font-normal text-slate-500">kW</span>
              </p>
              <span className="text-[11px] text-slate-500">On-Grid / Híbrido</span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <span className="text-[11px] text-slate-500">Superficie en techo</span>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
                {sizing.roofAreaM2}{' '}
                <span className="text-xs font-normal text-slate-500">m²</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <span className="text-[11px] text-slate-500">Generación anual</span>
              <p className="mt-1 font-mono text-xl font-bold text-emerald-700 tabular-nums">
                {sizing.annualGenerationKwh.toLocaleString('es-AR')}{' '}
                <span className="text-xs font-normal text-slate-500">kWh</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <span className="text-[11px] text-slate-500">CO₂ evitado / año</span>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
                {sizing.annualCo2SavedKg.toLocaleString('es-AR')}{' '}
                <span className="text-xs font-normal text-slate-500">kg</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
