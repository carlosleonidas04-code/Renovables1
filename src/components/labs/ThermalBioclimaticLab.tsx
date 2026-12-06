import { useMemo, useState } from 'react';
import { calculateSolarThermal } from '../../utils/energyPhysics';

export function ThermalBioclimaticLab() {
  const [irradiance, setIrradiance] = useState(900);
  const [collectorAreaM2, setCollectorAreaM2] = useState(3.0);
  const [dailyLiters, setDailyLiters] = useState(200);
  const [ambientTempC, setAmbientTempC] = useState(22);
  const [season, setSeason] = useState<'winter' | 'summer'>('winter');

  const thermal = useMemo(
    () =>
      calculateSolarThermal(
        irradiance,
        collectorAreaM2,
        16,
        ambientTempC,
        dailyLiters
      ),
    [irradiance, collectorAreaM2, ambientTempC, dailyLiters]
  );

  // Southern hemisphere San Juan (~31.5° S): winter noon sun ~35°, summer noon sun ~82°
  const sunAngle = season === 'winter' ? 35 : 82;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Stage */}
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Termotanque Solar (ACS) y Geometría Bioclimática en San Juan
              </h3>
              <p className="text-xs text-slate-500">
                1° Año · Energía Solar Térmica + 3° Año · Arquitectura Bioclimática (31,5° S)
              </p>
            </div>
            <span
              className={`font-mono text-xs font-semibold ${
                thermal.solarFractionPct >= 75
                  ? 'text-emerald-700'
                  : 'text-amber-700'
              }`}
            >
              ● Fracción solar: {thermal.solarFractionPct}%
            </span>
          </div>

          {/* Animated Thermosiphon & Bioclimatic House SVG */}
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 lab-grid-bg">
            <svg
              viewBox="0 0 640 235"
              className="w-full h-auto"
              role="img"
              aria-label="Simulación animada de circuito termosifón y ángulo solar bioclimático"
            >
              {/* Ground */}
              <line x1="20" y1="200" x2="620" y2="200" stroke="#94A3B8" strokeWidth="2" />

              {/* Left Half: Solar Thermal Collector + Tank */}
              <text x="155" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
                Circuito Termosifón (ACS)
              </text>

              {/* Insulated Tank */}
              <rect
                x="155"
                y="45"
                width="108"
                height="44"
                rx="10"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="2"
              />
              <rect
                x="160"
                y="50"
                width="98"
                height="18"
                rx="4"
                fill={thermal.tankFinalTempC >= 55 ? '#DC2626' : '#F59E0B'}
                opacity="0.28"
              />
              <text
                x="209"
                y="64"
                textAnchor="middle"
                fontSize="11"
                fontFamily="IBM Plex Mono"
                fontWeight="700"
                fill="#0F172A"
              >
                Tanque: {thermal.tankFinalTempC} °C
              </text>
              <text
                x="209"
                y="81"
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="IBM Plex Mono"
                fill="#64748B"
              >
                {dailyLiters} L/día
              </text>

              {/* Flat Plate Collector */}
              <g transform="translate(80, 145) rotate(-32)">
                <rect
                  x="-48"
                  y="-12"
                  width="110"
                  height="24"
                  rx="4"
                  fill="#0F172A"
                  stroke="#334155"
                  strokeWidth="2"
                />
                <line x1="-35" y1="0" x2="50" y2="0" stroke="#EF4444" strokeWidth="3" />
              </g>

              {/* Hot riser pipe */}
              <path
                d="M 122 120 L 122 65 L 155 65"
                fill="none"
                stroke="#DC2626"
                strokeWidth="3"
                strokeDasharray="6 6"
                className="animate-flow"
              />
              {/* Cold return pipe */}
              <path
                d="M 185 89 L 185 162 L 70 162"
                fill="none"
                stroke="#0284C7"
                strokeWidth="3"
                strokeDasharray="6 6"
                className="animate-flow"
              />
              <text x="54" y="182" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#0284C7">
                Fría (16 °C)
              </text>
              <text x="108" y="58" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#DC2626">
                Caliente
              </text>

              {/* Divider */}
              <line x1="320" y1="20" x2="320" y2="192" stroke="#CBD5E1" strokeDasharray="4 4" />

              {/* Right Half: Bioclimatic House Cross-section (Facing North in San Juan) */}
              <text x="480" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
                Vivienda Bioclimática (Fachada Norte)
              </text>

              {/* House body */}
              <rect
                x="420"
                y="112"
                width="145"
                height="88"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="2"
              />
              {/* North-facing window */}
              <rect x="418" y="132" width="6" height="46" fill="#38BDF8" />
              {/* Roof with overhang (alero) */}
              <polygon
                points="390,112 492,74 574,112"
                fill="#E2E8F0"
                stroke="#0F172A"
                strokeWidth="2"
              />
              {/* Thermal mass floor */}
              <rect x="424" y="184" width="137" height="14" fill="#CBD5E1" />
              <text x="492" y="194" textAnchor="middle" fontSize="9" fontFamily="IBM Plex Mono" fill="#334155">
                Masa térmica
              </text>

              {/* Sun position based on Winter (35 deg) vs Summer (82 deg) */}
              {season === 'winter' ? (
                <g>
                  <circle cx="350" cy="118" r="11" fill="#D97706" />
                  <line
                    x1="362"
                    y1="126"
                    x2="482"
                    y2="184"
                    stroke="#F59E0B"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    className="animate-flow"
                  />
                  <text x="355" y="98" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#B45309">
                    Invierno 35° (Entra)
                  </text>
                </g>
              ) : (
                <g>
                  <circle cx="404" cy="48" r="11" fill="#D97706" />
                  <line
                    x1="404"
                    y1="62"
                    x2="395"
                    y2="110"
                    stroke="#F59E0B"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    className="animate-flow"
                  />
                  <text x="424" y="54" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#047857">
                    Verano 82° (Alero bloquea)
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Eficiencia colector</span>
              <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                {thermal.efficiencyPct} %
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Potencia térmica útil</span>
              <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                {thermal.usefulPowerW} <span className="text-xs font-normal text-slate-500">W</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Energía diaria ACS</span>
              <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                {thermal.dailyEnergyKwh}{' '}
                <span className="text-xs font-normal text-slate-500">kWh</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Altura solar mediodía</span>
              <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                {sunAngle}°
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Control Deck */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h4 className="font-display text-sm font-bold text-slate-900">
            Parámetros Térmicos y Estación
          </h4>

          <div className="mt-3 flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setSeason('winter');
                setAmbientTempC(12);
                setIrradiance(680);
              }}
              className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                season === 'winter'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Solsticio Invierno (21/06)
            </button>
            <button
              type="button"
              onClick={() => {
                setSeason('summer');
                setAmbientTempC(34);
                setIrradiance(1050);
              }}
              className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                season === 'summer'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Solsticio Verano (21/12)
            </button>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="therm-area">Área de captación solar</label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {collectorAreaM2.toFixed(1)} m²
                </span>
              </div>
              <input
                id="therm-area"
                type="range"
                min={1.5}
                max={6}
                step={0.5}
                value={collectorAreaM2}
                onChange={(e) => setCollectorAreaM2(Number(e.target.value))}
                className="mt-1.5 w-full accent-amber-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="therm-liters">Consumo diario de agua caliente</label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {dailyLiters} L/día
                </span>
              </div>
              <input
                id="therm-liters"
                type="range"
                min={80}
                max={400}
                step={20}
                value={dailyLiters}
                onChange={(e) => setDailyLiters(Number(e.target.value))}
                className="mt-1.5 w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="therm-irr">Irradiancia promedio</label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {irradiance} W/m²
                </span>
              </div>
              <input
                id="therm-irr"
                type="range"
                min={300}
                max={1150}
                step={50}
                value={irradiance}
                onChange={(e) => setIrradiance(Number(e.target.value))}
                className="mt-1.5 w-full accent-amber-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="therm-amb">Temperatura ambiente exterior</label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {ambientTempC} °C
                </span>
              </div>
              <input
                id="therm-amb"
                type="range"
                min={2}
                max={40}
                step={1}
                value={ambientTempC}
                onChange={(e) => setAmbientTempC(Number(e.target.value))}
                className="mt-1.5 w-full accent-slate-700 cursor-pointer"
              />
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
            <p className="font-semibold text-slate-900">Por qué importa en San Juan</p>
            <p className="mt-1">
              Un colector térmico alcanza ~65–72% de eficiencia (vs ~21% de un panel FV), por lo que
              calentar agua con solar térmica ocupa 3 veces menos techo. En arquitectura pasiva, un
              alero Norte bien calculado deja entrar calor gratuito en invierno y da sombra total en
              enero.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
