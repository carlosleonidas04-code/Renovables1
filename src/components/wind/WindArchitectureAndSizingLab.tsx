import { useMemo, useState } from 'react';
import {
  calculateWindEconomicsAndFootprint,
  calculateWindHouseholdSizing,
  HouseholdApplianceItem,
} from '../../utils/windManualEngine';
import {
  BUNCA_COST_EVOLUTION,
  INTI_HOUSEHOLD_LOAD_TEMPLATE,
} from '../../data/windManualBookData';

type BosTopologyId = 'mech-pump' | 'offgrid-dump' | 'hybrid-pv' | 'ongrid-antiisland';

const TURBINE_SUBSYSTEMS = [
  {
    id: 'rotor',
    title: '1. Rotor multipala / PRFV (2–3 palas)',
    role: 'Palas en fibra de vidrio con epoxi/poliéster para evitar interferencia EM en TV/radio y soportar fatiga.',
    x: 92,
    y: 95,
  },
  {
    id: 'generator',
    title: '2. Generador eléctrico (PM / Asincrónico)',
    role: 'Imanes permanentes o jaula de ardilla; convierte par mecánico del rotor (directo o vía caja) en CA/CC.',
    x: 168,
    y: 88,
  },
  {
    id: 'furling',
    title: '3. Protección de sobrevelocidad (Furling / Freno)',
    role: 'Cola basculante lateral/vertical entre 15–20 m/s o freno eléctrico/mecánico manual de servicio.',
    x: 222,
    y: 72,
  },
  {
    id: 'vane',
    title: '4. Veleta de orientación + giro libre',
    role: 'Rodamiento en cabeza de torre orienta el rotor hacia la dirección del viento en 360°.',
    x: 268,
    y: 85,
  },
  {
    id: 'slipring',
    title: '5. Anillos rozantes y escobillas anti-torsión',
    role: 'Evita que el cable de bajada se retuerza dentro de la torre cuando el equipo gira con cambios de viento.',
    x: 168,
    y: 124,
  },
  {
    id: 'tower',
    title: '6. Torre arriostrada / autoportante',
    role: 'Tubular o reticulada con riendas/muertos rebatibles o cimiento fijo, más tendido cableado subterráneo.',
    x: 168,
    y: 166,
  },
  {
    id: 'controller',
    title: '7. Gabinete: Rectificador + Regulador + Carga Disipación',
    role: 'Si la batería llena o cae la carga, deriva potencia al banco de resistencias (dump load) para evitar embalamiento.',
    x: 404,
    y: 96,
  },
  {
    id: 'storage',
    title: '8. Banco de Baterías (12 / 24 / 48 V CC) o Red',
    role: 'Baterías estacionarias de ciclo profundo cubren días de calma eólica antes del inversor.',
    x: 492,
    y: 140,
  },
  {
    id: 'inverter',
    title: '9. Inversor 220 V / 50 Hz (Aislado o Anti-Isla)',
    role: 'Entrega corriente alterna estándar argentina con protección de picos inductivos o sincronismo anti-isla a red.',
    x: 574,
    y: 98,
  },
];

const BOS_TOPOLOGIES: {
  id: BosTopologyId;
  label: string;
  summary: string;
  specHighlight: string;
}[] = [
  {
    id: 'offgrid-dump',
    label: 'Aislada c/ Baterías + Dump Load',
    summary:
      'Turbina 0,3–10 kW → cableado subterráneo → rectificador y regulador con resistencia de disipación → baterías de ciclo profundo (12/24/48 V CC) → inversor 220 V / 50 Hz.',
    specHighlight: 'CAPEX ref. BUN-CA: US$ 2.000–4.000/kW completo · Baterías cada 3–5 años · O&M 3–5%.',
  },
  {
    id: 'hybrid-pv',
    label: 'Híbrida Eólica + Solar FV',
    summary:
      'Brisas nocturnas y de invierno cubren valles sin sol reduciendo tamaño del banco de baterías o respaldo diésel (caso Aguas Amargas, Malargüe: Bottino 1.500 W + agua potable).',
    specHighlight: 'Complementariedad diaria: reduce hasta 30–40% el requerimiento de almacenamiento.',
  },
  {
    id: 'mech-pump',
    label: 'Bombeo Mecánico vs Eléctrico',
    summary:
      'Aerobomba lenta (10–20 palas, bomba de mecate US$ 400–600) extrae agua directo sobre el pozo; bombeo eléctrico no usa baterías y permite montar la turbina lejos en la loma.',
    specHighlight: 'Bombeo mecánico US$ 2.5k–10k vs eléctrico US$ 8k–25k (ideal para caudales y altura remotos).',
  },
  {
    id: 'ongrid-antiisland',
    label: 'Conectada a Red / Granja Eólica',
    summary:
      'Sin banco de baterías: inversor sincronizado a 220/380 V 50 Hz con corte automático anti-isla ante falla de distribuidora; en parques (100–2.000 kW) la dispersión suaviza turbulencia.',
    specHighlight: 'Parques utility (BUN-CA): turbina+montaje 80% CAPEX · obra civil/red/terreno 20%.',
  },
];

export function WindArchitectureAndSizingLab() {
  const [selectedSubsystemId, setSelectedSubsystemId] = useState<string>('controller');
  const [activeTopology, setActiveTopology] = useState<BosTopologyId>('offgrid-dump');

  // Household load inventory & sizing state
  const [appliances, setAppliances] = useState<HouseholdApplianceItem[]>(
    () => INTI_HOUSEHOLD_LOAD_TEMPLATE.map((item) => ({ ...item }))
  );
  const [autonomyDays, setAutonomyDays] = useState(3);
  const [systemVoltageV, setSystemVoltageV] = useState<12 | 24 | 48>(24);
  const [dodFraction, setDodFraction] = useState(0.55);
  const [turbineRatedW, setTurbineRatedW] = useState(1500);

  // Economics & footprint sliders
  const [econMeanWindMs, setEconMeanWindMs] = useState(7.2);
  const [farmScaleMw, setFarmScaleMw] = useState(51);

  const selectedSubsystem =
    TURBINE_SUBSYSTEMS.find((s) => s.id === selectedSubsystemId) ?? TURBINE_SUBSYSTEMS[0];
  const selectedTopology =
    BOS_TOPOLOGIES.find((t) => t.id === activeTopology) ?? BOS_TOPOLOGIES[0];

  const householdSizing = useMemo(
    () =>
      calculateWindHouseholdSizing(
        appliances,
        autonomyDays,
        systemVoltageV,
        dodFraction,
        turbineRatedW
      ),
    [appliances, autonomyDays, systemVoltageV, dodFraction, turbineRatedW]
  );

  const econ = useMemo(
    () =>
      calculateWindEconomicsAndFootprint(
        Math.max(1, turbineRatedW / 1000),
        econMeanWindMs,
        farmScaleMw
      ),
    [turbineRatedW, econMeanWindMs, farmScaleMw]
  );

  const farmEcon = useMemo(
    () =>
      calculateWindEconomicsAndFootprint(
        farmScaleMw * 1000,
        econMeanWindMs,
        farmScaleMw
      ),
    [farmScaleMw, econMeanWindMs]
  );

  function updateQuantity(id: string, delta: number) {
    setAppliances((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(0, Math.min(20, item.quantity + delta)) }
          : item
      )
    );
  }

  return (
    <div className="space-y-6">
      {/* SECTION A: 9-Subsystem Cutaway Infographic & BOS Topology Switcher */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold text-sky-700">
              INTI CAP. 2 &amp; BUN-CA CAP. 4–5 · INFOGRAFÍA DE ARQUITECTURA Y PROTECCIÓN BOS
            </p>
            <h4 className="font-display text-base font-bold text-slate-900">
              Anatomía del Aerogenerador (9 Subsistemas) y Topologías Eléctricas / Hidráulicas
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {BOS_TOPOLOGIES.map((top) => (
              <button
                key={top.id}
                type="button"
                onClick={() => setActiveTopology(top.id)}
                className={`rounded-md border px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                  activeTopology === top.id
                    ? 'border-sky-600 bg-sky-50 text-sky-950'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                }`}
              >
                {top.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive SVG System Cutaway */}
          <div className="lg:col-span-8">
            <svg
              viewBox="0 0 600 230"
              className="w-full h-auto rounded-lg border border-slate-200 bg-slate-50 lab-grid-bg"
              role="img"
              aria-label="Infografía interactiva de los 9 subsistemas del aerogenerador y su tablero de control BOS"
            >
              {/* Ground */}
              <line x1="20" y1="196" x2="580" y2="196" stroke="#475569" strokeWidth="2" />

              {/* Guy wires / Tower */}
              <line x1="168" y1="128" x2="90" y2="196" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
              <line x1="168" y1="128" x2="246" y2="196" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
              <polygon points="160,196 176,196 172,92 164,92" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />

              {/* Nacelle & Tail Furling */}
              <rect x="148" y="76" width="52" height="22" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
              <line x1="200" y1="86" x2="262" y2="86" stroke="#334155" strokeWidth="2.5" />
              <polygon points="256,74 282,80 282,95 256,92" fill="#0284C7" />

              {/* Rotor Blades */}
              <g transform="translate(142, 87)">
                <path d="M 0,0 L -6,-56 C -2,-64 4,-62 4,-54 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                <path d="M 0,0 L -38,40 C -44,44 -39,50 -32,46 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                <circle r="6" fill="#0F172A" />
              </g>

              {/* Underground cable run */}
              <path
                d="M 168 196 L 168 208 L 365 208 L 365 152"
                fill="none"
                stroke="#D97706"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              <text x="266" y="222" textAnchor="middle" fontSize="9" fontFamily="IBM Plex Mono" fill="#B45309">
                Tendido subterráneo protegido → Gabinete de control
              </text>

              {/* Control Cabinet (Rectifier + Regulator + Dump Load) */}
              <rect x="330" y="96" width="76" height="58" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
              <text x="368" y="114" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">
                REGULADOR
              </text>
              <text x="368" y="128" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono" fill="#DC2626">
                + Dump Load
              </text>
              <text x="368" y="142" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono" fill="#475569">
                {activeTopology === 'ongrid-antiisland' ? 'Anti-Isla' : 'Rectif. CC'}
              </text>

              {/* Battery or Direct Connection */}
              {activeTopology !== 'ongrid-antiisland' && activeTopology !== 'mech-pump' && (
                <g>
                  <line x1="406" y1="138" x2="430" y2="158" stroke="#059669" strokeWidth="2" />
                  <rect x="424" y="140" width="68" height="44" rx="5" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
                  <text x="458" y="159" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#065F46">
                    BATERÍAS
                  </text>
                  <text x="458" y="172" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono" fill="#047857">
                    {systemVoltageV} V CC
                  </text>
                </g>
              )}

              {/* Hybrid PV badge inside SVG when Hybrid topology selected */}
              {activeTopology === 'hybrid-pv' && (
                <g>
                  <polygon points="300,66 346,54 358,72 312,84" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
                  <line x1="330" y1="78" x2="352" y2="96" stroke="#D97706" strokeWidth="2" />
                  <text x="328" y="46" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#B45309">
                    Apoyo Solar FV
                  </text>
                </g>
              )}

              {/* Inverter 220 V / 50 Hz */}
              <line x1="406" y1="122" x2="508" y2="122" stroke="#0284C7" strokeWidth="2" />
              <rect x="506" y="98" width="68" height="52" rx="6" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.5" />
              <text x="540" y="119" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0369A1">
                {activeTopology === 'mech-pump' ? 'POZO / BOMBA' : 'INVERSOR'}
              </text>
              <text x="540" y="134" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono" fill="#0369A1">
                {activeTopology === 'mech-pump' ? 'Sin baterías' : '220V · 50Hz'}
              </text>

              {/* Clickable numbered subsystem markers */}
              {TURBINE_SUBSYSTEMS.map((sub, idx) => {
                const isSelected = sub.id === selectedSubsystem.id;
                return (
                  <g
                    key={sub.id}
                    onClick={() => setSelectedSubsystemId(sub.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={sub.x}
                      cy={sub.y}
                      r={isSelected ? '11' : '9'}
                      fill={isSelected ? '#D97706' : '#0F172A'}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                    <text
                      x={sub.x}
                      y={sub.y + 3.5}
                      textAnchor="middle"
                      fontSize="9"
                      fontFamily="IBM Plex Mono"
                      fontWeight="700"
                      fill="#FFFFFF"
                    >
                      {idx + 1}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right Inspector Card */}
          <div className="lg:col-span-4 space-y-3.5">
            <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-4 text-xs">
              <p className="font-mono text-[10.5px] font-bold text-amber-800">
                SUBSISTEMA SELECCIONADO (TOCÁ LOS NÚMEROS 1–9)
              </p>
              <h5 className="mt-1 font-display text-sm font-bold text-slate-900">
                {selectedSubsystem.title}
              </h5>
              <p className="mt-1.5 leading-relaxed text-slate-700">{selectedSubsystem.role}</p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs space-y-2">
              <p className="font-mono text-[10.5px] font-bold text-sky-800">
                TOPOLOGÍA: {selectedTopology.label.toUpperCase()}
              </p>
              <p className="leading-relaxed text-slate-700">{selectedTopology.summary}</p>
              <p className="font-mono text-[11px] font-semibold text-slate-900">
                {selectedTopology.specHighlight}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION B: INTI 4-Person Household Load & Peak Surge Simulator */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <p className="font-mono text-[11px] font-semibold text-emerald-700">
              INTI §3.3 (P. 16) &amp; BUN-CA CAP. 5 · BALANCE DE CARGAS Y PICOS INDUCTIVOS
            </p>
            <h4 className="font-display text-base font-bold text-slate-900">
              Simulador de Consumo de Vivienda (5.020 Wh/día · Picos &gt; 5,2 kW) y Autonomía
            </h4>
          </div>
          <button
            type="button"
            onClick={() => setAppliances(INTI_HOUSEHOLD_LOAD_TEMPLATE.map((i) => ({ ...i })))}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            Restaurar hogar tipo INTI (4 personas)
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Editable Appliance Table */}
          <div className="lg:col-span-7 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-3 font-semibold">Artefacto eléctrico</th>
                  <th className="py-2 pr-3 font-semibold text-center">Cant.</th>
                  <th className="py-2 pr-3 font-semibold text-right">Nominal</th>
                  <th className="py-2 pr-3 font-semibold text-right">Pico arranque</th>
                  <th className="py-2 font-semibold text-right">Energía / día</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {appliances.map((item) => {
                  const rowWh = item.quantity * item.nominalW * item.hoursPerDay;
                  return (
                    <tr key={item.id}>
                      <td className="py-2.5 pr-3 font-medium text-slate-900">
                        {item.name}
                        <span className="ml-1.5 font-mono text-[10.5px] text-slate-500">
                          ({item.hoursPerDay} h/d)
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 text-center">
                        <div className="inline-flex items-center gap-1.5 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5">
                          <button
                            type="button"
                            aria-label={`Restar cantidad de ${item.name}`}
                            onClick={() => updateQuantity(item.id, -1)}
                            className="h-5 w-5 rounded bg-white text-xs font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
                          >
                            −
                          </button>
                          <span className="w-5 text-center font-mono font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Sumar cantidad de ${item.name}`}
                            onClick={() => updateQuantity(item.id, 1)}
                            className="h-5 w-5 rounded bg-white text-xs font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="py-2.5 pr-3 text-right font-mono tabular-nums">
                        {item.quantity * item.nominalW} W
                      </td>
                      <td className="py-2.5 pr-3 text-right font-mono font-semibold text-rose-700 tabular-nums">
                        {item.quantity * item.surgeW} W
                      </td>
                      <td className="py-2.5 text-right font-mono font-bold text-slate-900 tabular-nums">
                        {rowWh.toLocaleString('es-AR')} Wh
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Right Sizing Controls + KPI Grid */}
          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="wind-autonomy">Días de calma (autonomía)</label>
                  <span className="font-mono font-semibold tabular-nums">{autonomyDays} días</span>
                </div>
                <input
                  id="wind-autonomy"
                  type="range"
                  min={1}
                  max={7}
                  step={1}
                  value={autonomyDays}
                  onChange={(e) => setAutonomyDays(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <label htmlFor="wind-vcc" className="block text-xs font-medium text-slate-700">
                  Tensión del banco CC
                </label>
                <select
                  id="wind-vcc"
                  value={systemVoltageV}
                  onChange={(e) => setSystemVoltageV(Number(e.target.value) as 12 | 24 | 48)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800"
                >
                  <option value={12}>12 V CC</option>
                  <option value={24}>24 V CC</option>
                  <option value={48}>48 V CC</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="wind-dod" className="block text-xs font-medium text-slate-700">
                  Baterías (DoD útil)
                </label>
                <select
                  id="wind-dod"
                  value={dodFraction}
                  onChange={(e) => setDodFraction(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800"
                >
                  <option value={0.5}>Plomo-ácido (DoD 50%)</option>
                  <option value={0.55}>Estacionaria Pb-Sb (55%)</option>
                  <option value={0.8}>Litio LiFePO₄ (DoD 80%)</option>
                </select>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="wind-turb-w">Aerogenerador</label>
                  <span className="font-mono font-semibold tabular-nums">{turbineRatedW} W</span>
                </div>
                <input
                  id="wind-turb-w"
                  type="range"
                  min={500}
                  max={5000}
                  step={250}
                  value={turbineRatedW}
                  onChange={(e) => setTurbineRatedW(Number(e.target.value))}
                  className="mt-1 w-full accent-amber-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">Consumo diario / mensual</span>
                <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                  {householdSizing.dailyEnergyWh.toLocaleString('es-AR')} Wh/d
                </p>
                <span className="font-mono text-[10.5px] text-slate-500">
                  {householdSizing.monthlyEnergyKwh} kWh/mes
                </span>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">Inversor 220V / 50Hz</span>
                <p className="mt-0.5 font-mono text-lg font-bold text-rose-700 tabular-nums">
                  {householdSizing.inverterContinuousW} W cont.
                </p>
                <span className="font-mono text-[10.5px] text-slate-500">
                  Pico: {householdSizing.inverterSurgeW.toLocaleString('es-AR')} W
                </span>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">Banco baterías ({systemVoltageV} V)</span>
                <p className="mt-0.5 font-mono text-lg font-bold text-emerald-700 tabular-nums">
                  {householdSizing.batteryBankAh.toLocaleString('es-AR')} Ah
                </p>
                <span className="font-mono text-[10.5px] text-slate-500">
                  {householdSizing.batteryBankKwh} kWh totales
                </span>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">Resistencia Dump Load</span>
                <p className="mt-0.5 font-mono text-lg font-bold text-amber-700 tabular-nums">
                  ≥ {householdSizing.dumpLoadMinW} W
                </p>
                <span className="font-mono text-[10.5px] text-slate-500">
                  CAPEX ≈ US$ {econ.offGridCapexLowUsd.toLocaleString('es-AR')}–{econ.offGridCapexHighUsd.toLocaleString('es-AR')}
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
              {householdSizing.windVsPvRecommendation}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION C: LCOE Learning Curve, Water & Land Footprint Infographics */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="border-b border-slate-100 pb-3">
          <p className="font-mono text-[11px] font-semibold text-amber-700">
            BUN-CA CAP. 6–7 (TABLA 1 &amp; AWEA) · ECONOMÍA LCOE, HUELLA HÍDRICA Y USO DE SUELO
          </p>
          <h4 className="font-display text-base font-bold text-slate-900">
            Curva de Aprendizaje (1980–2000), Sensibilidad Eólica y Beneficio Ambiental Hídrico
          </h4>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* BUN-CA LCOE Evolution SVG */}
          <div className="lg:col-span-5 space-y-3">
            <h5 className="text-xs font-bold text-slate-900">
              Evolución Histórica Utility (BUN-CA Tabla 1: 30 → 4 c/kWh)
            </h5>
            <svg
              viewBox="0 0 380 185"
              className="w-full h-auto rounded-lg border border-slate-200 bg-slate-50"
              role="img"
              aria-label="Caída del costo nivelado LCOE eólico de 30 a 4 centavos por kWh entre 1980 y 2000 junto con aumento de disponibilidad al 98%"
            >
              <line x1="44" y1="146" x2="352" y2="146" stroke="#94A3B8" strokeWidth="1.2" />
              {BUNCA_COST_EVOLUTION.map((row, idx) => {
                const x = 76 + idx * 100;
                const lcoeH = (row.lcoeCentsKwh / 34) * 112;
                return (
                  <g key={row.year}>
                    <rect x={x} y={146 - lcoeH} width="34" height={lcoeH} rx="3" fill="#0284C7" />
                    <text x={x + 17} y={146 - lcoeH - 6} textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0369A1">
                      {row.lcoeCentsKwh} c/kWh
                    </text>
                    <text x={x + 17} y="162" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">
                      {row.year}
                    </text>
                    <text x={x + 17} y="175" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono" fill="#475569">
                      Disp. {row.availabilityPct}% · {row.avgSizeKw} kW
                    </text>
                  </g>
                );
              })}
            </svg>
            <p className="text-xs text-slate-600">
              Por cada duplicación global acumulada, el costo eólico bajó <strong>−15%</strong>; financiar proyectos a &gt;10 años reduce otro <strong>~40%</strong> el LCOE.
            </p>
          </div>

          {/* Interactive LCOE Sensitivity + Water/Land Footprint Infographic */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="econ-wind">Viento medio de parque</label>
                  <span className="font-mono font-semibold tabular-nums">{econMeanWindMs.toFixed(1)} m/s</span>
                </div>
                <input
                  id="econ-wind"
                  type="range"
                  min={5.5}
                  max={10.5}
                  step={0.3}
                  value={econMeanWindMs}
                  onChange={(e) => setEconMeanWindMs(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="econ-scale">Escala del parque eólico</label>
                  <span className="font-mono font-semibold tabular-nums">{farmScaleMw} MW</span>
                </div>
                <input
                  id="econ-scale"
                  type="range"
                  min={3}
                  max={60}
                  step={3}
                  value={farmScaleMw}
                  onChange={(e) => setFarmScaleMw(Number(e.target.value))}
                  className="mt-1 w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">LCOE estimado (AWEA)</span>
                <p className="mt-0.5 font-mono text-xl font-bold text-sky-700 tabular-nums">
                  {farmEcon.utilityLcoeCentsKwh}{' '}
                  <span className="text-xs font-normal text-slate-500">US¢/kWh</span>
                </p>
                <span className="font-mono text-[10px] text-slate-500">
                  7,2 m/s (4,8¢) → 9,3 m/s (2,6¢)
                </span>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">Agua ahorrada vs térmica</span>
                <p className="mt-0.5 font-mono text-xl font-bold text-emerald-700 tabular-nums">
                  {(farmEcon.waterSavedLitersYear / 1_000_000).toFixed(1)} M
                </p>
                <span className="font-mono text-[10px] text-slate-500">
                  litros/año (0,004 vs 1,5 L/kWh)
                </span>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">Uso real de suelo (1–5%)</span>
                <p className="mt-0.5 font-mono text-xl font-bold text-slate-900 tabular-nums">
                  {farmEcon.permanentLandHa} ha
                </p>
                <span className="font-mono text-[10px] text-slate-500">
                  vs {farmEcon.sharedAgroLandHa} ha p/ ganadería
                </span>
              </div>
            </div>

            {/* Land-share & Water Comparison Bar Infographic */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2.5 text-xs">
              <div>
                <div className="flex justify-between text-[11px] font-medium text-slate-700">
                  <span>Superficie compartida en parque eólico (&lt;8 ha/MW nominales)</span>
                  <span className="font-mono font-semibold text-emerald-700">97% Agro-Ganadero · 3% Zapatas</span>
                </div>
                <div className="mt-1 flex h-3 w-full overflow-hidden rounded-full bg-emerald-500">
                  <div className="h-full bg-slate-900" style={{ width: '3%' }} />
                </div>
              </div>
              <p className="text-slate-600">
                Nivel de ruido de una turbina grande a 250 m equivale al de una heladera doméstica; requiere monitoreo ambiental de rutas migratorias de aves y sombras móviles (<em>oscurecimiento</em>).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
