import { useMemo, useState } from 'react';
import {
  calculateInclinedSurfaceRadiation,
  calculateMechanicsAndThermalExpansion,
  calculateOffGridAndHybridSizing,
  getOptimalTiltRecommendation,
  SeasonMode,
  StructureMaterialId,
  THERMAL_EXPANSION_MATERIALS,
} from '../../utils/solarManualEngine';

export function SolarSizingAndMechanicsLab() {
  // Block A: Inclined Plane & Solar Geometry (§1.1.2)
  const [latitudeDeg, setLatitudeDeg] = useState(31.5);
  const [season, setSeason] = useState<SeasonMode>('annual');
  const [hasSnowRisk, setHasSnowRisk] = useState(false);
  const [sHorizontal, setSHorizontal] = useState(5.2);
  const [solarAlpha, setSolarAlpha] = useState(45);
  const [tiltBeta, setTiltBeta] = useState(41);
  const [azimuthOffset, setAzimuthOffset] = useState(0);

  // Block B: Off-Grid & Hybrid Sizing (§1.3.2 & §1.3.6)
  const [dailyDemandWh, setDailyDemandWh] = useState(4200);
  const [autonomyDays, setAutonomyDays] = useState(5);
  const [systemVoltageV, setSystemVoltageV] = useState<12 | 24 | 48>(24);
  const [dodFraction, setDodFraction] = useState(0.55);
  const [nonMpptMismatch, setNonMpptMismatch] = useState(false);
  const [moduleIscA, setModuleIscA] = useState(10.5);
  const [parallelStrings, setParallelStrings] = useState(3);
  const [dcLoadW, setDcLoadW] = useState(180);
  const [acLoadW, setAcLoadW] = useState(1600);
  const [gensetHeavyDuty, setGensetHeavyDuty] = useState(true);

  // Block C: Wind Load & Linear Thermal Expansion (§1.2.2 & §1.5.13)
  const [windSpeedKmh, setWindSpeedKmh] = useState(150);
  const [arrayAreaM2, setArrayAreaM2] = useState(16);
  const [materialId, setMaterialId] = useState<StructureMaterialId>('aluminum');
  const [railLengthM, setRailLengthM] = useState(12);
  const [deltaTC, setDeltaTC] = useState(50);

  const optimalTilt = useMemo(
    () => getOptimalTiltRecommendation(latitudeDeg, season, hasSnowRisk, 'south'),
    [latitudeDeg, season, hasSnowRisk]
  );

  const radiation = useMemo(
    () => calculateInclinedSurfaceRadiation(sHorizontal, solarAlpha, tiltBeta, azimuthOffset),
    [sHorizontal, solarAlpha, tiltBeta, azimuthOffset]
  );

  const sizing = useMemo(
    () =>
      calculateOffGridAndHybridSizing({
        dailyDemandWh,
        autonomyDays,
        systemVoltageV,
        dodFraction,
        nonMpptMismatchLoss: nonMpptMismatch,
        moduleShortCircuitIscA: moduleIscA,
        parallelStrings,
        dcLoadPowerW: dcLoadW,
        acLoadPowerW: acLoadW,
        acVoltageV: 220,
        gensetHeavyDuty,
      }),
    [
      dailyDemandWh,
      autonomyDays,
      systemVoltageV,
      dodFraction,
      nonMpptMismatch,
      moduleIscA,
      parallelStrings,
      dcLoadW,
      acLoadW,
      gensetHeavyDuty,
    ]
  );

  const mechanics = useMemo(
    () =>
      calculateMechanicsAndThermalExpansion(
        windSpeedKmh,
        arrayAreaM2,
        tiltBeta,
        materialId,
        railLengthM,
        deltaTC
      ),
    [windSpeedKmh, arrayAreaM2, tiltBeta, materialId, railLengthM, deltaTC]
  );

  return (
    <div className="space-y-6">
      {/* SECTION A: Solar Geometry & Inclined Surface (§1.1.2) */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <p className="font-mono text-[11px] font-semibold text-amber-700">
              BLOQUE 1.1.2 · GEOMETRÍA SOLAR Y PLANO INCLINADO
            </p>
            <h4 className="font-display text-base font-bold text-slate-900">
              Inclinación Óptima por Latitud y Conversión S<sub>módulo</sub> = S<sub>hor</sub> · sen(α + β) / sen(α)
            </h4>
          </div>
          <button
            type="button"
            onClick={() => setTiltBeta(Math.round(optimalTilt.recommendedTiltDeg))}
            className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 cursor-pointer"
          >
            Aplicar β óptima ({optimalTilt.recommendedTiltDeg}°)
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 lab-grid-bg">
              <svg
                viewBox="0 0 460 185"
                className="w-full h-auto"
                role="img"
                aria-label="Esquema geométrico de elevación solar alfa e inclinación de módulo beta"
              >
                {/* Ground */}
                <line x1="30" y1="150" x2="430" y2="150" stroke="#64748B" strokeWidth="2" />
                {/* Solar elevation ray */}
                {(() => {
                  const rad = (d: number) => (d * Math.PI) / 180;
                  const sx = 240 - 150 * Math.cos(rad(solarAlpha));
                  const sy = 150 - 150 * Math.sin(rad(solarAlpha));
                  const px = 240 + 115 * Math.cos(rad(tiltBeta));
                  const py = 150 - 115 * Math.sin(rad(tiltBeta));
                  return (
                    <>
                      <line
                        x1={sx}
                        y1={sy}
                        x2="240"
                        y2="150"
                        stroke="#F59E0B"
                        strokeWidth="2.5"
                        strokeDasharray="6 4"
                      />
                      <circle cx={sx} cy={sy} r="13" fill="#F59E0B" />
                      <line x1="240" y1="150" x2={px} y2={py} stroke="#0284C7" strokeWidth="7" strokeLinecap="round" />
                      <text x="150" y="142" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" fill="#B45309">
                        α = {solarAlpha}°
                      </text>
                      <text x="292" y="142" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0369A1">
                        β = {tiltBeta}° ({optimalTilt.orientationCardinal})
                      </text>
                    </>
                  );
                })()}
                <text x="230" y="172" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#475569">
                  Factor geométrico sen(α+β)/sen(α) = {radiation.geometricGainFactor}× · Desvío acimut: −{radiation.azimuthLossPct}%
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">
                  S<sub>módulo</sub> efectiva
                </span>
                <p className="mt-0.5 font-mono text-xl font-bold text-amber-700 tabular-nums">
                  {radiation.effectiveModuleKwhM2}{' '}
                  <span className="text-xs font-normal text-slate-500">kWh/m²</span>
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">Óptima recomendada</span>
                <p className="mt-0.5 font-mono text-xl font-bold text-slate-900 tabular-nums">
                  {optimalTilt.recommendedTiltDeg}°{' '}
                  <span className="text-xs font-normal text-slate-500">{optimalTilt.orientationCardinal}</span>
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <span className="text-[11px] text-slate-500">Incidencia en vidrio</span>
                <p className="mt-0.5 font-mono text-xl font-bold text-slate-900 tabular-nums">
                  {radiation.incidenceAngleDeg}°
                </p>
              </div>
            </div>

            {radiation.opticalWarning && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-900">
                ▲ {radiation.opticalWarning}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 space-y-3.5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="sm-season" className="block text-xs font-medium text-slate-700">
                  Criterio estacional (Latitud φ = {latitudeDeg}°)
                </label>
                <select
                  id="sm-season"
                  value={season}
                  onChange={(e) => setSeason(e.target.value as SeasonMode)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800"
                >
                  <option value="annual">Anual uniforme (φ + 10°)</option>
                  <option value="winter">Prioridad Invierno (φ + 10°)</option>
                  <option value="summer">Primavera / Verano (φ)</option>
                </select>
              </div>

              <div className="flex items-end">
                <label className="flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasSnowRisk}
                    onChange={(e) => setHasSnowRisk(e.target.checked)}
                    className="accent-sky-600"
                  />
                  Zona con nieve (exige β ≥ 45°)
                </label>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="sm-lat">Latitud del sitio (φ, San Juan = 31,5° S)</label>
                <span className="font-mono font-semibold tabular-nums">{latitudeDeg}°</span>
              </div>
              <input
                id="sm-lat"
                type="range"
                min={5}
                max={55}
                step={0.5}
                value={latitudeDeg}
                onChange={(e) => setLatitudeDeg(Number(e.target.value))}
                className="mt-1 w-full accent-slate-800 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="sm-shor">
                    Radiación horizontal (S<sub>hor</sub>)
                  </label>
                  <span className="font-mono font-semibold tabular-nums">{sHorizontal} kWh/m²</span>
                </div>
                <input
                  id="sm-shor"
                  type="range"
                  min={2}
                  max={8}
                  step={0.2}
                  value={sHorizontal}
                  onChange={(e) => setSHorizontal(Number(e.target.value))}
                  className="mt-1 w-full accent-amber-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="sm-alpha">Elevación solar (α)</label>
                  <span className="font-mono font-semibold tabular-nums">{solarAlpha}°</span>
                </div>
                <input
                  id="sm-alpha"
                  type="range"
                  min={20}
                  max={85}
                  step={1}
                  value={solarAlpha}
                  onChange={(e) => setSolarAlpha(Number(e.target.value))}
                  className="mt-1 w-full accent-amber-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="sm-beta">Inclinación instalada (β)</label>
                  <span className="font-mono font-semibold tabular-nums">{tiltBeta}°</span>
                </div>
                <input
                  id="sm-beta"
                  type="range"
                  min={5}
                  max={65}
                  step={1}
                  value={tiltBeta}
                  onChange={(e) => setTiltBeta(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="sm-az">Desvío acimutal vs {optimalTilt.orientationCardinal}</label>
                  <span className="font-mono font-semibold tabular-nums">{azimuthOffset}°</span>
                </div>
                <input
                  id="sm-az"
                  type="range"
                  min={0}
                  max={60}
                  step={5}
                  value={azimuthOffset}
                  onChange={(e) => setAzimuthOffset(Number(e.target.value))}
                  className="mt-1 w-full accent-rose-600 cursor-pointer"
                />
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-600">{optimalTilt.ruleExplanation}</p>
          </div>
        </div>
      </div>

      {/* SECTION B: Off-Grid & Hybrid Sizing (§1.3.2 & §1.3.6) */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="border-b border-slate-100 pb-3">
          <p className="font-mono text-[11px] font-semibold text-sky-700">
            BLOQUE 1.3.2 &amp; 1.3.6 · DIMENSIONADO AISLADO E HÍBRIDO
          </p>
          <h4 className="font-display text-base font-bold text-slate-900">
            Banco de Baterías (C<sub>n</sub>), Regulador máx(I<sub>G</sub>, I<sub>C</sub>), Inversor Autónomo y Grupo Híbrido
          </h4>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="og-demand">Demanda diaria total (W)</label>
                <span className="font-mono font-semibold tabular-nums">{dailyDemandWh} Wh/día</span>
              </div>
              <input
                id="og-demand"
                type="range"
                min={600}
                max={12000}
                step={200}
                value={dailyDemandWh}
                onChange={(e) => setDailyDemandWh(Number(e.target.value))}
                className="mt-1 w-full accent-amber-600 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="og-autonomy">Autonomía (F)</label>
                  <span className="font-mono font-semibold tabular-nums">{autonomyDays} días</span>
                </div>
                <input
                  id="og-autonomy"
                  type="range"
                  min={2}
                  max={10}
                  step={1}
                  value={autonomyDays}
                  onChange={(e) => setAutonomyDays(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <label htmlFor="og-volt" className="block text-xs font-medium text-slate-700">
                  Tensión CC nominal (Un)
                </label>
                <select
                  id="og-volt"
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
                <label htmlFor="og-dod" className="block text-xs font-medium text-slate-700">
                  Acumulador / Pd
                </label>
                <select
                  id="og-dod"
                  value={dodFraction}
                  onChange={(e) => setDodFraction(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800"
                >
                  <option value={0.5}>Pb-Ácido estándar (Pd 0,50)</option>
                  <option value={0.55}>Pb-Sb estacionaria (Pd 0,55)</option>
                  <option value={0.8}>Litio LiFePO₄ (Pd 0,80)</option>
                </select>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="og-strings">Ramas FV ({moduleIscA} A c/u)</label>
                  <span className="font-mono font-semibold tabular-nums">{parallelStrings} ramas</span>
                </div>
                <input
                  id="og-strings"
                  type="range"
                  min={1}
                  max={8}
                  step={1}
                  value={parallelStrings}
                  onChange={(e) => setParallelStrings(Number(e.target.value))}
                  className="mt-1 w-full accent-slate-800 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="og-ac">Carga simultánea CA</label>
                  <span className="font-mono font-semibold tabular-nums">{acLoadW} W</span>
                </div>
                <input
                  id="og-ac"
                  type="range"
                  min={300}
                  max={5000}
                  step={100}
                  value={acLoadW}
                  onChange={(e) => setAcLoadW(Number(e.target.value))}
                  className="mt-1 w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="og-dc">Carga CC directa</label>
                  <span className="font-mono font-semibold tabular-nums">{dcLoadW} W</span>
                </div>
                <input
                  id="og-dc"
                  type="range"
                  min={0}
                  max={1000}
                  step={60}
                  value={dcLoadW}
                  onChange={(e) => setDcLoadW(Number(e.target.value))}
                  className="mt-1 w-full accent-amber-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={nonMpptMismatch}
                  onChange={(e) => setNonMpptMismatch(e.target.checked)}
                  className="accent-amber-600"
                />
                Sin MPPT (+10% pérdida)
              </label>
              <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={gensetHeavyDuty}
                  onChange={(e) => setGensetHeavyDuty(e.target.checked)}
                  className="accent-sky-600"
                />
                Grupo &gt;3 h o &gt;28 °C (1,6×)
              </label>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <span className="text-[11px] text-slate-500">
                Banco baterías (C<sub>n</sub>)
              </span>
              <p className="mt-1 font-mono text-xl font-bold text-amber-700 tabular-nums">
                {sizing.batteryNominalAh.toLocaleString('es-AR')} Ah
              </p>
              <span className="text-[11px] text-slate-500">
                {sizing.batteryEnergyKwh} kWh en {systemVoltageV} V
              </span>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <span className="text-[11px] text-slate-500">
                Regulador máx(I<sub>G</sub>, I<sub>C</sub>)
              </span>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
                ≥ {sizing.regulatorMinRatingA} A
              </p>
              <span className="text-[11px] text-slate-500">
                I<sub>G</sub> {sizing.regulatorGenCurrentA} A · I<sub>C</sub> {sizing.regulatorLoadCurrentA} A
              </span>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <span className="text-[11px] text-slate-500">
                Cargador (10–20% C<sub>n</sub>)
              </span>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
                {sizing.chargerMinA}–{sizing.chargerMaxA} A
              </p>
              <span className="text-[11px] text-slate-500">Rango seguro de carga</span>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <span className="text-[11px] text-slate-500">Inversor autónomo (1,2×)</span>
              <p className="mt-1 font-mono text-xl font-bold text-sky-700 tabular-nums">
                {sizing.inverterContinuousMinW} W
              </p>
              <span className="text-[11px] text-slate-500">
                Pico arranque: {sizing.inverterSurgeMinW} W
              </span>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <span className="text-[11px] text-slate-500">Ventana CC (±15% Un)</span>
              <p className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums">
                {sizing.inverterDcMinV}–{sizing.inverterDcMaxV} V
              </p>
              <span className="text-[11px] text-slate-500">
                {sizing.directBatteryWiringRequired ? 'Directo a batería (>500 W)' : 'Apto borne regulador'}
              </span>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <span className="text-[11px] text-slate-500">Grupo respaldo ({sizing.gensetFactor}×)</span>
              <p className="mt-1 font-mono text-xl font-bold text-emerald-700 tabular-nums">
                {sizing.gensetMinPowerW.toLocaleString('es-AR')} W
              </p>
              <span className="text-[11px] text-slate-500">
                FV requerido: {sizing.requiredGenerationWhDay.toLocaleString('es-AR')} Wh/d
              </span>
            </div>

            <div className="col-span-2 sm:col-span-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
              {sizing.recommendedPvRatioNote} Evitar ramas paralelas de baterías eligiendo vasos unitarios de mayor capacidad.
            </div>
          </div>
        </div>
      </div>

      {/* SECTION C: Wind Load & Thermal Expansion (§1.2.2 & §1.5.13) */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="border-b border-slate-100 pb-3">
          <p className="font-mono text-[11px] font-semibold text-emerald-700">
            BLOQUES 1.2.2 &amp; 1.5.13 · ESTRUCTURAS, VIENTO Y DILATACIÓN TÉRMICA
          </p>
          <h4 className="font-display text-base font-bold text-slate-900">
            Empuje de Viento F = p · S · sen(β) y Dilatación Lineal ΔL = α · L₀ · ΔT
          </h4>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="mech-wind">Velocidad de racha de viento (mín. 150 km/h)</label>
                <span className="font-mono font-semibold tabular-nums">{windSpeedKmh} km/h</span>
              </div>
              <input
                id="mech-wind"
                type="range"
                min={80}
                max={200}
                step={5}
                value={windSpeedKmh}
                onChange={(e) => setWindSpeedKmh(Number(e.target.value))}
                className="mt-1 w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="mech-area">Superficie campo (S)</label>
                  <span className="font-mono font-semibold tabular-nums">{arrayAreaM2} m²</span>
                </div>
                <input
                  id="mech-area"
                  type="range"
                  min={4}
                  max={60}
                  step={2}
                  value={arrayAreaM2}
                  onChange={(e) => setArrayAreaM2(Number(e.target.value))}
                  className="mt-1 w-full accent-amber-600 cursor-pointer"
                />
              </div>

              <div>
                <label htmlFor="mech-mat" className="block text-xs font-medium text-slate-700">
                  Material de perfilería
                </label>
                <select
                  id="mech-mat"
                  value={materialId}
                  onChange={(e) => setMaterialId(e.target.value as StructureMaterialId)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800"
                >
                  {Object.values(THERMAL_EXPANSION_MATERIALS).map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="mech-l0">Largo continuo (L₀)</label>
                  <span className="font-mono font-semibold tabular-nums">{railLengthM} m</span>
                </div>
                <input
                  id="mech-l0"
                  type="range"
                  min={2}
                  max={30}
                  step={1}
                  value={railLengthM}
                  onChange={(e) => setRailLengthM(Number(e.target.value))}
                  className="mt-1 w-full accent-slate-800 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="mech-dt">Salto térmico (ΔT)</label>
                  <span className="font-mono font-semibold tabular-nums">{deltaTC} °C</span>
                </div>
                <input
                  id="mech-dt"
                  type="range"
                  min={15}
                  max={75}
                  step={5}
                  value={deltaTC}
                  onChange={(e) => setDeltaTC(Number(e.target.value))}
                  className="mt-1 w-full accent-rose-600 cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 lab-grid-bg">
              <svg
                viewBox="0 0 500 128"
                className="w-full h-auto"
                role="img"
                aria-label="Esquema de empuje de viento trasero y dilatación térmica lineal de perfilería"
              >
                {/* Left: Rear Wind Uplift */}
                <text x="14" y="20" fontSize="9.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">
                  Succión trasera v = {windSpeedKmh} km/h
                </text>
                <line x1="14" y1="90" x2="225" y2="90" stroke="#64748B" strokeWidth="2" />
                <line x1="68" y1="90" x2="138" y2="38" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
                <line x1="103" y1="64" x2="103" y2="90" stroke="#475569" strokeWidth="3" />
                <line x1="154" y1="78" x2="116" y2="62" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="4 3" />
                <text x="14" y="110" fontSize="8.8" fontFamily="IBM Plex Mono" fontWeight="700" fill="#DC2626">
                  Tracción F = {mechanics.windForceKgf} kgf
                </text>

                {/* Zone divider */}
                <line x1="242" y1="12" x2="242" y2="118" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />

                {/* Right: Rail Expansion Gap */}
                <text x="258" y="20" fontSize="9.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">
                  Dilatación perfil L₀ = {railLengthM} m
                </text>
                <rect x="258" y="48" width="145" height="14" rx="2" fill="#CBD5E1" stroke="#475569" strokeWidth="1.2" />
                <rect
                  x="403"
                  y="48"
                  width={Math.min(54, Math.max(4, mechanics.deltaLMm * 1.4))}
                  height="14"
                  rx="1"
                  fill="#F43F5E"
                  opacity="0.85"
                />
                <text x="258" y="88" fontSize="8.8" fontFamily="IBM Plex Mono" fontWeight="700" fill="#BE123C">
                  +ΔL = {mechanics.deltaLMm} mm · Junta ≥ {mechanics.recommendedRowGapMm} mm
                </text>
                <text x="258" y="108" fontSize="8" fontFamily="IBM Plex Mono" fill="#475569">
                  Separación entre placas: 3 cm ventilación
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <span className="text-[11px] text-slate-500">Presión dinámica (p)</span>
                <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
                  {mechanics.dynamicPressurePa} Pa
                </p>
                <span className="text-[11px] text-slate-500">{mechanics.windSpeedMs} m/s</span>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <span className="text-[11px] text-slate-500">Empuje sobre arreglo (F)</span>
                <p className="mt-1 font-mono text-xl font-bold text-sky-700 tabular-nums">
                  {mechanics.windForceN.toLocaleString('es-AR')} N
                </p>
                <span className="text-[11px] text-slate-500">≈ {mechanics.windForceKgf} kgf</span>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <span className="text-[11px] text-slate-500">Dilatación lineal (ΔL)</span>
                <p className="mt-1 font-mono text-xl font-bold text-rose-700 tabular-nums">
                  +{mechanics.deltaLMm} mm
                </p>
                <span className="text-[11px] text-slate-500">
                  Junta mín.: {mechanics.recommendedRowGapMm} mm
                </span>
              </div>
            </div>

            <div
              className={`rounded-lg border px-3.5 py-2.5 text-xs ${
                mechanics.meets150KmhRequirement
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                  : 'border-amber-200 bg-amber-50 text-amber-950'
              }`}
            >
              {mechanics.meets150KmhRequirement
                ? '● Cumple verificación mínima del manual (≥ 150 km/h).'
                : '▲ Atención: el §1.2.2 exige verificar estructuras como mínimo a 150 km/h.'}{' '}
              {mechanics.upliftWarning}
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
              <strong className="text-slate-900">
                {THERMAL_EXPANSION_MATERIALS[materialId].name}:
              </strong>{' '}
              α = {(THERMAL_EXPANSION_MATERIALS[materialId].alphaPerC * 1e6).toFixed(1)}×10⁻⁶ °C⁻¹ ·{' '}
              {THERMAL_EXPANSION_MATERIALS[materialId].note}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
