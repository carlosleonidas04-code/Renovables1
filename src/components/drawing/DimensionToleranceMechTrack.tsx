import { useMemo, useState } from 'react';
import {
  IRAM_4515_GDT_TABLE,
  IRAM_4536_WELDS,
} from '../../data/technicalDrawingBookData';
import {
  ISO_FIT_PRESETS,
  calculateIram4513ConicityAndSlope,
  calculateIram4515MmcBonus,
  calculateIram4550ToleranceChain,
  checkIram4575IndependencyAnd4576,
  evaluateIsoFit,
  mapRoughnessToIram4517,
} from '../../utils/technicalDrawingEngine';

type DimSystem = 'cadena' | 'paralelo' | 'progresiva' | 'coordenadas';
type MechSubTab = 'welds' | 'roughness' | 'structures' | 'threads-gears';

export function DimensionToleranceMechTrack() {
  // Panel A: Dimensioning & Conicity
  const [dimSystem, setDimSystem] = useState<DimSystem>('paralelo');
  const [coneD, setConeD] = useState<number>(40);
  const [coned, setConed] = useState<number>(20);
  const [coneL, setConeL] = useState<number>(100);

  // Panel B: Fits, MMC Bonus, 4575, 4550
  const [fitPresetId, setFitPresetId] = useState<string>('50-H7-g6');
  const [mmcFeatureKind, setMmcFeatureKind] = useState<'agujero' | 'eje'>('agujero');
  const [mmcNominal, setMmcNominal] = useState<number>(50);
  const [mmcLower, setMmcLower] = useState<number>(0);
  const [mmcUpper, setMmcUpper] = useState<number>(0.11);
  const [mmcGeomTol, setMmcGeomTol] = useState<number>(0.08);
  const [mmcActualSize, setMmcActualSize] = useState<number>(50.09);
  const [mmcActualGeom, setMmcActualGeom] = useState<number>(0.16);

  const [envE, setEnvE] = useState<boolean>(false);
  const [freeF, setFreeF] = useState<boolean>(false);
  const [bowMm, setBowMm] = useState<number>(0.08);

  const [sepTolMm, setSepTolMm] = useState<number>(0.15);

  // Panel C: Specialized ateliers
  const [mechTab, setMechTab] = useState<MechSubTab>('welds');
  const [selectedWeldId, setSelectedWeldId] = useState<string>('filete');
  const [weldOppositeSide, setWeldOppositeSide] = useState<boolean>(false);
  const [weldAllAround, setWeldAllAround] = useState<boolean>(true);
  const [weldSite, setWeldSite] = useState<boolean>(false);
  const [weldThroat, setWeldThroat] = useState<string>('a5');
  const [weldProcess, setWeldProcess] = useState<string>('111');
  const [raUm, setRaUm] = useState<number>(1.2);

  const cone = useMemo(
    () => calculateIram4513ConicityAndSlope(coneD, coned, coneL),
    [coneD, coned, coneL]
  );

  const activeFit =
    ISO_FIT_PRESETS.find((p) => p.id === fitPresetId) ?? ISO_FIT_PRESETS[0];
  const fitEval = useMemo(
    () =>
      evaluateIsoFit(
        activeFit.holeMinMm,
        activeFit.holeMaxMm,
        activeFit.shaftMinMm,
        activeFit.shaftMaxMm
      ),
    [activeFit]
  );

  const mmcRes = useMemo(
    () =>
      calculateIram4515MmcBonus({
        featureKind: mmcFeatureKind,
        nominalMm: mmcNominal,
        lowerDevMm: mmcLower,
        upperDevMm: mmcUpper,
        geomTolAtMmcMm: mmcGeomTol,
        actualSizeMm: mmcActualSize,
        actualGeomErrorMm: mmcActualGeom,
      }),
    [
      mmcFeatureKind,
      mmcNominal,
      mmcLower,
      mmcUpper,
      mmcGeomTol,
      mmcActualSize,
      mmcActualGeom,
    ]
  );

  const envCheck = useMemo(
    () =>
      checkIram4575IndependencyAnd4576({
        measuredLocalDiameterMm: 20.0,
        minAllowedDiameterMm: 19.8,
        maxAllowedDiameterMm: 20.0,
        actualStraightnessBowMm: bowMm,
        geometricTolMm: 0.1,
        envelopeModifierE: envE,
        freeStateModifierF: freeF,
        isRestrainedInspection: false,
      }),
    [bowMm, envE, freeF]
  );

  const chainRes = useMemo(
    () =>
      calculateIram4550ToleranceChain([
        { label: 'Alojamiento', nominalMm: 40, tolMm: 0.2, sign: 1 },
        { label: 'Separador A', nominalMm: 18, tolMm: sepTolMm, sign: -1 },
        { label: 'Buje B', nominalMm: 21, tolMm: sepTolMm, sign: -1 },
      ]),
    [sepTolMm]
  );

  const surface = useMemo(() => mapRoughnessToIram4517(raUm), [raUm]);
  const selectedWeld =
    IRAM_4536_WELDS.find((w) => w.id === selectedWeldId) ?? IRAM_4536_WELDS[8];

  const loadGdtPreset = (preset: 'hole50' | 'pins65' | 'shaft12') => {
    if (preset === 'hole50') {
      setMmcFeatureKind('agujero');
      setMmcNominal(50);
      setMmcLower(0);
      setMmcUpper(0.11);
      setMmcGeomTol(0.08);
      setMmcActualSize(50.09);
      setMmcActualGeom(0.16);
    } else if (preset === 'pins65') {
      setMmcFeatureKind('agujero');
      setMmcNominal(6.5);
      setMmcLower(0);
      setMmcUpper(0.1);
      setMmcGeomTol(0.2);
      setMmcActualSize(6.6);
      setMmcActualGeom(0.28);
    } else {
      setMmcFeatureKind('eje');
      setMmcNominal(12);
      setMmcLower(-0.05);
      setMmcUpper(0);
      setMmcGeomTol(0.04);
      setMmcActualSize(11.96);
      setMmcActualGeom(0.07);
    }
  };

  return (
    <div className="space-y-6">
      {/* PANEL A: ACOTACIÓN IRAM 4513 Y CONICIDAD */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <span className="inline-block rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-800">
              IRAM 4513:1993 — Acotación en Dibujo Mecánico y Conicidad
            </span>
            <h4 className="mt-1.5 font-display text-base font-bold text-slate-900">
              Sistemas de Acotación (Cadena, Paralelo, Progresiva, Coordenadas) y Conicidad 1:K
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'paralelo', label: 'Paralelo' },
                { id: 'cadena', label: 'En Cadena' },
                { id: 'progresiva', label: 'Progresiva (Origen 0)' },
                { id: 'coordenadas', label: 'Coordenadas X/Y' },
              ] as { id: DimSystem; label: string }[]
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setDimSystem(btn.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  dimSystem === btn.id
                    ? 'border-sky-600 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <svg
                viewBox="0 0 420 175"
                className="w-full h-auto rounded-lg bg-white border border-slate-200"
                role="img"
                aria-label="Ejemplo comparativo de sistema de acotación según IRAM 4513"
              >
                {/* Stepped part */}
                <path
                  d="M 45 75 H 355 V 125 H 255 V 110 H 150 V 125 H 45 Z"
                  fill="#EFF6FF"
                  stroke="#0F172A"
                  strokeWidth="1.8"
                />
                <circle cx="95" cy="95" r="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.3" />
                <circle cx="205" cy="95" r="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.3" />
                <circle cx="305" cy="95" r="9" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.3" />

                {dimSystem === 'paralelo' && (
                  <g stroke="#0284C7" strokeWidth="0.9" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#0369A1">
                    <line x1="45" y1="22" x2="45" y2="75" />
                    <line x1="95" y1="54" x2="95" y2="88" />
                    <line x1="205" y1="38" x2="205" y2="88" />
                    <line x1="305" y1="22" x2="305" y2="86" />
                    <line x1="45" y1="58" x2="95" y2="58" />
                    <text x="70" y="54" textAnchor="middle">50 (F)</text>
                    <line x1="45" y1="42" x2="205" y2="42" />
                    <text x="125" y="38" textAnchor="middle">160 (F)</text>
                    <line x1="45" y1="26" x2="305" y2="26" />
                    <text x="175" y="22" textAnchor="middle">260 (F · Sin acumular error)</text>
                  </g>
                )}

                {dimSystem === 'cadena' && (
                  <g stroke="#D97706" strokeWidth="0.9" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#B45309">
                    <line x1="45" y1="44" x2="45" y2="75" />
                    <line x1="95" y1="44" x2="95" y2="88" />
                    <line x1="205" y1="44" x2="205" y2="88" />
                    <line x1="305" y1="44" x2="305" y2="86" />
                    <line x1="355" y1="44" x2="355" y2="75" />
                    <line x1="45" y1="48" x2="355" y2="48" />
                    <text x="70" y="43" textAnchor="middle">50</text>
                    <text x="150" y="43" textAnchor="middle">110</text>
                    <text x="255" y="43" textAnchor="middle">100</text>
                    <text x="330" y="43" textAnchor="middle">(50)</text>
                    <text x="200" y="25" textAnchor="middle" fill="#DC2626">
                      Cuidado: cadena acumula ±ΣIT; última cota entre paréntesis (auxiliar)
                    </text>
                  </g>
                )}

                {dimSystem === 'progresiva' && (
                  <g stroke="#059669" strokeWidth="0.9" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#047857">
                    <line x1="45" y1="44" x2="45" y2="75" />
                    <line x1="95" y1="44" x2="95" y2="88" />
                    <line x1="205" y1="44" x2="205" y2="88" />
                    <line x1="305" y1="44" x2="305" y2="86" />
                    <line x1="45" y1="48" x2="305" y2="48" />
                    <circle cx="45" cy="48" r="3" fill="#059669" />
                    <text x="45" y="38" textAnchor="middle" fontWeight="700">0</text>
                    <text x="95" y="38" textAnchor="middle">50</text>
                    <text x="205" y="38" textAnchor="middle">160</text>
                    <text x="305" y="38" textAnchor="middle">260</text>
                    <text x="200" y="20" textAnchor="middle">
                      Acotación progresiva sobre una única línea continua desde origen 0
                    </text>
                  </g>
                )}

                {dimSystem === 'coordenadas' && (
                  <g fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#0F172A">
                    <text x="95" y="72" textAnchor="middle" fontWeight="700" fill="#0284C7">1</text>
                    <text x="205" y="72" textAnchor="middle" fontWeight="700" fill="#0284C7">2</text>
                    <text x="305" y="72" textAnchor="middle" fontWeight="700" fill="#0284C7">3</text>
                    <rect x="45" y="16" width="310" height="44" fill="#F8FAFC" stroke="#CBD5E1" />
                    <text x="55" y="32" fontWeight="700">Tabla Coordenadas CNC (IRAM 4513):</text>
                    <text x="55" y="48">1: X=50, Y=30, Ø14  |  2: X=160, Y=30, Ø14  |  3: X=260, Y=30, Ø18</text>
                  </g>
                )}

                <text x="210" y="148" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#475569">
                  Funcionales (F) con tolerancia · No funcionales (NF) · Auxiliares (paréntesis)
                </text>
                <text x="210" y="162" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#475569">
                  IRAM 4505 §4.4: subrayar con trazo grueso toda cota fuera de escala
                </text>
              </svg>
            </div>
          </div>

          {/* Conicity & Slope calculator */}
          <div className="lg:col-span-6 rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
            <h5 className="text-xs font-bold text-slate-900">
              Cálculo de Conicidad (1:K) e Inclinación (IRAM 4513 §5.22)
            </h5>
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <div className="flex justify-between text-[11px] text-slate-600">
                  <span>Diám. mayor D</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">{coneD}</span>
                </div>
                <input
                  type="range"
                  aria-label="Diámetro mayor del cono D en milímetros"
                  min={25}
                  max={80}
                  step={1}
                  value={coneD}
                  onChange={(e) => setConeD(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-[11px] text-slate-600">
                  <span>Diám. menor d</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">{coned}</span>
                </div>
                <input
                  type="range"
                  aria-label="Diámetro menor del cono d en milímetros"
                  min={5}
                  max={35}
                  step={1}
                  value={coned}
                  onChange={(e) => setConed(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-[11px] text-slate-600">
                  <span>Longitud L</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">{coneL}</span>
                </div>
                <input
                  type="range"
                  aria-label="Longitud del tramo cónico L en milímetros"
                  min={20}
                  max={200}
                  step={5}
                  value={coneL}
                  onChange={(e) => setConeL(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 font-mono text-xs sm:grid-cols-4">
              <div className="rounded border border-slate-200 bg-white p-2.5">
                <span className="block text-[10px] text-slate-500">Conicidad C</span>
                <span className="font-bold text-sky-700 tabular-nums">{cone.conicityRatioText}</span>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2.5">
                <span className="block text-[10px] text-slate-500">% Conicidad</span>
                <span className="font-bold text-slate-900 tabular-nums">{cone.conicityPct.toFixed(1)}%</span>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2.5">
                <span className="block text-[10px] text-slate-500">Inclinación i</span>
                <span className="font-bold text-slate-900 tabular-nums">{cone.slopeRatioText}</span>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2.5">
                <span className="block text-[10px] text-slate-500">Ángulo total α</span>
                <span className="font-bold text-emerald-700 tabular-nums">{cone.includedAngleDeg.toFixed(2)}°</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-600">
              En plano se dibuja el símbolo de cono <span className="font-mono font-bold">▷ {cone.conicityRatioText}</span> paralelo al eje o <span className="font-mono font-bold">∠ {cone.slopeRatioText}</span> sobre generatriz inclinada.
            </p>
          </div>
        </div>
      </div>

      {/* PANEL B: AJUSTES ISO, BONUS MMC (4515), INDEPENDENCIA (4575) Y CADENAS (4550) */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-5">
        <div className="border-b border-slate-200 pb-4">
          <span className="inline-block rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-800">
            IRAM 4515:1978 (GD&T + Ⓜ) · IRAM 4575:1999 (Independencia / Ⓔ) · IRAM 4576-NR (Ⓕ) · IRAM 4550
          </span>
          <h4 className="mt-1.5 font-display text-base font-bold text-slate-900">
            Verificador de Ajustes ISO, Tolerancia Bonus bajo Máximo Material Ⓜ, Envolvente Ⓔ y Cadenas
          </h4>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* MMC Bonus Calculator */}
          <div className="lg:col-span-7 rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="text-xs font-bold text-slate-900">
                1. Calculadora Interactiva de Bonus Ⓜ y Tolerancia Cero (IRAM 4515 §6.6–6.8)
              </h5>
              <div className="flex flex-wrap gap-1">
                <button
                  type="button"
                  onClick={() => loadGdtPreset('hole50')}
                  className="rounded border border-slate-300 bg-white px-2 py-1 text-[10.5px] font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
                >
                  Ej. Ø50 ⊥0,08Ⓜ
                </button>
                <button
                  type="button"
                  onClick={() => loadGdtPreset('pins65')}
                  className="rounded border border-slate-300 bg-white px-2 py-1 text-[10.5px] font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
                >
                  Ej. Ø6,5 ⌖0,2Ⓜ
                </button>
                <button
                  type="button"
                  onClick={() => loadGdtPreset('shaft12')}
                  className="rounded border border-slate-300 bg-white px-2 py-1 text-[10.5px] font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
                >
                  Ej. Eje Ø12 ◎0,04Ⓜ
                </button>
              </div>
            </div>

            {/* Feature Control Frame Banner */}
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs">
              <span className="font-bold text-slate-900">
                {mmcFeatureKind === 'agujero' ? 'Agujero' : 'Eje'} Ø{mmcNominal.toFixed(1)}{' '}
                ({mmcUpper >= 0 ? `+${mmcUpper.toFixed(2)}` : mmcUpper.toFixed(2)} /{' '}
                {mmcLower >= 0 ? `+${mmcLower.toFixed(2)}` : mmcLower.toFixed(2)})
              </span>
              <span className="inline-flex border border-slate-900">
                <span className="border-r border-slate-900 px-2 py-0.5 font-bold">⌖ / ⊥</span>
                <span className="border-r border-slate-900 px-2 py-0.5 font-bold text-sky-700">
                  Ø{mmcGeomTol.toFixed(2)} Ⓜ
                </span>
                <span className="px-2 py-0.5 font-bold">A</span>
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <div className="flex justify-between text-[11px] text-slate-600">
                  <span>Medida real fabricada</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    Ø{mmcActualSize.toFixed(3)} mm
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Medida real fabricada en milímetros"
                  min={Number((mmcNominal + mmcLower - 0.02).toFixed(3))}
                  max={Number((mmcNominal + mmcUpper + 0.02).toFixed(3))}
                  step={0.005}
                  value={mmcActualSize}
                  onChange={(e) => setMmcActualSize(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-600">
                  <span>Desvío geométrico medido</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    Ø{mmcActualGeom.toFixed(3)} mm
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Desvío geométrico medido en milímetros"
                  min={0}
                  max={0.4}
                  step={0.005}
                  value={mmcActualGeom}
                  onChange={(e) => setMmcActualGeom(Number(e.target.value))}
                  className="mt-1 w-full accent-emerald-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-xs sm:grid-cols-4">
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="block text-[10px] text-slate-500">Límite MMC</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  Ø{mmcRes.mmcSizeMm.toFixed(3)}
                </span>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="block text-[10px] text-slate-500">Cond. Virtual</span>
                <span className="font-bold text-sky-700 tabular-nums">
                  Ø{mmcRes.virtualConditionMm.toFixed(3)}
                </span>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="block text-[10px] text-slate-500">Bonus ganado</span>
                <span className="font-bold text-emerald-700 tabular-nums">
                  +{mmcRes.bonusEarnedMm.toFixed(3)}
                </span>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="block text-[10px] text-slate-500">Máx. Geométrico</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  Ø{mmcRes.totalAllowedGeomTolMm.toFixed(3)}
                </span>
              </div>
            </div>

            <div
              className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs font-semibold ${
                mmcRes.overallPass
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : 'border-red-300 bg-red-50 text-red-900'
              }`}
            >
              <span>
                Veredicto calibre funcional: {mmcRes.overallPass ? 'APROBADO ✓' : 'RECHAZADO ✗'}
              </span>
              <span className="font-mono text-[11px]">
                Equiv. Cero Ⓜ: {mmcRes.zeroTolEquivalentRangeText}
              </span>
            </div>
          </div>

          {/* Right Column: ISO Fits + IRAM 4575 + 4550 */}
          <div className="lg:col-span-5 space-y-3">
            {/* ISO Fits */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2">
              <label
                htmlFor="iso-fit-select"
                className="block text-xs font-bold text-slate-900"
              >
                2. Ajuste Eje-Agujero Base Agujero Único
              </label>
              <select
                id="iso-fit-select"
                aria-label="Seleccionar ajuste normalizado eje-agujero"
                value={fitPresetId}
                onChange={(e) => setFitPresetId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900"
              >
                {ISO_FIT_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
              <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
                <div className="rounded border border-slate-200 bg-white p-2">
                  <span className="block text-[10px] text-slate-500">Tipo</span>
                  <span className="font-bold text-sky-700">{fitEval.fitClass}</span>
                </div>
                <div className="rounded border border-slate-200 bg-white p-2">
                  <span className="block text-[10px] text-slate-500">Juego/Apr máx</span>
                  <span className="font-bold text-slate-900 tabular-nums">
                    {(fitEval.maxClearanceMm * 1000).toFixed(0)} µm
                  </span>
                </div>
                <div className="rounded border border-slate-200 bg-white p-2">
                  <span className="block text-[10px] text-slate-500">Juego/Apr mín</span>
                  <span className="font-bold text-slate-900 tabular-nums">
                    {(fitEval.minClearanceMm * 1000).toFixed(0)} µm
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-slate-600">{activeFit.application}</p>
            </div>

            {/* IRAM 4575 & 4576 */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">
                  3. IRAM 4575 Independencia vs Envolvente Ⓔ (Eje Ø20,00 mm)
                </span>
              </div>
              <div className="flex flex-wrap gap-3 text-xs text-slate-700">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={envE}
                    onChange={(e) => setEnvE(e.target.checked)}
                  />
                  <span>Exigir Ⓔ Envolvente</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={freeF}
                    onChange={(e) => setFreeF(e.target.checked)}
                  />
                  <span>Pieza no rígida Ⓕ (4576)</span>
                </label>
              </div>
              <div>
                <div className="flex justify-between text-[11px] text-slate-600">
                  <span>Flecha de alabeo axial medida</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {bowMm.toFixed(2)} mm
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Flecha de rectitud axial del eje en milímetros"
                  min={0}
                  max={0.14}
                  step={0.01}
                  value={bowMm}
                  onChange={(e) => setBowMm(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600"
                />
              </div>
              <p
                className={`rounded border px-2.5 py-1.5 text-[11px] font-semibold ${
                  envCheck.finalVerdict === 'APROBADO'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                {envCheck.finalVerdict}: {envCheck.explanation}
              </p>
            </div>

            {/* IRAM 4550 Chain */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-900">
                <span>4. Cadena 1D IRAM 4550 (Aloj. 40 − Sep. 18 − Buje 21)</span>
                <span className="font-mono text-sky-700 tabular-nums">
                  Cierre {chainRes.functionalNominalMm.toFixed(1)} mm
                </span>
              </div>
              <input
                type="range"
                aria-label="Tolerancia de separador y buje en milímetros"
                min={0.05}
                max={0.8}
                step={0.05}
                value={sepTolMm}
                onChange={(e) => setSepTolMm(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
              <p className="font-mono text-[11px] text-slate-700 tabular-nums">
                IT aritmética ΣIT = ±{(chainRes.arithmeticTotalTolMm / 2).toFixed(2)} mm | RSS = ±
                {(chainRes.statisticalRssTolMm / 2).toFixed(2)} mm | Juego mín:{' '}
                <strong className={chainRes.fitsPositiveClearance ? 'text-emerald-700' : 'text-red-700'}>
                  {chainRes.minClearanceMm.toFixed(2)} mm
                </strong>
              </p>
            </div>
          </div>
        </div>

        {/* 14 GD&T Characteristics Table */}
        <details className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <summary className="cursor-pointer text-xs font-bold text-slate-900">
            Tabla completa: Los 14 Símbolos de Tolerancia Geométrica (IRAM 4515:1978) y aplicación energética
          </summary>
          <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-[11px] font-bold text-slate-700">
                <tr>
                  <th className="px-3 py-2">Símb.</th>
                  <th className="px-3 py-2">Característica</th>
                  <th className="px-3 py-2">Tipo</th>
                  <th className="px-3 py-2">Datum</th>
                  <th className="px-3 py-2">Zona de Tolerancia</th>
                  <th className="px-3 py-2">Aplicación Energética</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {IRAM_4515_GDT_TABLE.map((row) => (
                  <tr key={row.name} className="hover:bg-slate-50">
                    <td className="px-3 py-2 font-mono text-base font-bold text-sky-700">{row.symbol}</td>
                    <td className="px-3 py-2 font-semibold text-slate-900">{row.name}</td>
                    <td className="px-3 py-2 text-slate-700">{row.category}</td>
                    <td className="px-3 py-2 text-slate-600">{row.requiresDatum}</td>
                    <td className="px-3 py-2 text-slate-700">{row.zoneGeometry}</td>
                    <td className="px-3 py-2 text-slate-600">{row.renewableExample}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>

      {/* PANEL C: TALLERES ESPECIALIZADOS (4536, 4517, 4518/4534/4523, 4520/4522-2/4535) */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <span className="inline-block rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-800">
              IRAM 4536 · 4517 · 4518 · 4520 · 4522-2 · 4523 · 4534 · 4535
            </span>
            <h4 className="mt-1.5 font-display text-base font-bold text-slate-900">
              Simbología Mecánica y Estructural Aplicada a Montajes Renovables
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'welds', label: 'Soldadura (4536)' },
                { id: 'roughness', label: 'Rugosidad (4517)' },
                { id: 'structures', label: 'Estructuras (4518/34/23)' },
                { id: 'threads-gears', label: 'Roscas/Engr./Resortes' },
              ] as { id: MechSubTab; label: string }[]
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setMechTab(t.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  mechTab === t.id
                    ? 'border-sky-600 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Welds IRAM 4536 */}
        {mechTab === 'welds' && (
          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <div>
                <label
                  htmlFor="weld-type-select"
                  className="block text-xs font-bold text-slate-800"
                >
                  Tipo de unión soldada (IRAM 4536)
                </label>
                <select
                  id="weld-type-select"
                  aria-label="Seleccionar símbolo elemental de soldadura IRAM 4536"
                  value={selectedWeldId}
                  onChange={(e) => setSelectedWeldId(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-900"
                >
                  {IRAM_4536_WELDS.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.iramCode} — {w.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600">
                    Cota transversal (garganta a / lado z)
                  </label>
                  <input
                    type="text"
                    aria-label="Garganta o lado de soldadura"
                    value={weldThroat}
                    onChange={(e) => setWeldThroat(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600">
                    Proceso ISO 4063 (ej. 111 / 135)
                  </label>
                  <input
                    type="text"
                    aria-label="Código numérico de proceso de soldadura"
                    value={weldProcess}
                    onChange={(e) => setWeldProcess(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-mono text-xs"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-xs text-slate-700">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={weldOppositeSide}
                    onChange={(e) => setWeldOppositeSide(e.target.checked)}
                  />
                  <span>Lado opuesto a la flecha (línea de trazos)</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={weldAllAround}
                    onChange={(e) => setWeldAllAround(e.target.checked)}
                  />
                  <span>Todo el contorno (⭕)</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={weldSite}
                    onChange={(e) => setWeldSite(e.target.checked)}
                  />
                  <span>Soldadura en obra (🚩)</span>
                </label>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 space-y-1">
                <p><strong>Dimensionado típico:</strong> {selectedWeld.typicalThicknessNote}</p>
                <p><strong>Uso habitual:</strong> {selectedWeld.application}</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <svg
                  viewBox="0 0 420 175"
                  className="w-full h-auto rounded-lg bg-white border border-slate-200"
                  role="img"
                  aria-label="Construcción normativa de línea de referencia y símbolo de soldadura IRAM 4536 Método E"
                >
                  {/* Plate tee joint being pointed to */}
                  <rect x="30" y="110" width="120" height="20" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.5" />
                  <rect x="78" y="54" width="22" height="56" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1.5" />
                  {/* Arrow */}
                  <line x1="100" y1="108" x2="178" y2="66" stroke="#0F172A" strokeWidth="1.6" />
                  <polygon points="100,108 112,106 107,98" fill="#0F172A" />

                  {/* Reference continuous line + dashed identification line */}
                  <line x1="178" y1="66" x2="328" y2="66" stroke="#0F172A" strokeWidth="1.8" />
                  <line x1="178" y1="76" x2="328" y2="76" stroke="#0284C7" strokeWidth="1.2" strokeDasharray="6 3" />

                  {/* All around circle & site flag */}
                  {weldAllAround && (
                    <circle cx="178" cy="66" r="6" fill="none" stroke="#059669" strokeWidth="1.6" />
                  )}
                  {weldSite && (
                    <g>
                      <line x1="178" y1="66" x2="178" y2="40" stroke="#DC2626" strokeWidth="1.4" />
                      <polygon points="178,40 194,46 178,52" fill="#DC2626" />
                    </g>
                  )}

                  {/* Throat text & weld symbol positioned on arrow side (top) or opposite side (bottom dashed) */}
                  <text
                    x="220"
                    y={weldOppositeSide ? 97 : 56}
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="12"
                    fontWeight="700"
                    fill="#0284C7"
                  >
                    {weldThroat}
                  </text>
                  <g transform={`translate(245, ${weldOppositeSide ? 77 : 34})`}>
                    <path
                      d={selectedWeld.svgPath}
                      fill="none"
                      stroke="#0F172A"
                      strokeWidth="2"
                    />
                  </g>

                  {/* Forked tail */}
                  <line x1="328" y1="66" x2="352" y2="48" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="328" y1="66" x2="352" y2="84" stroke="#0F172A" strokeWidth="1.5" />
                  <text x="358" y="71" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="700" fill="#0F172A">
                    {weldProcess}
                  </text>

                  <text x="210" y="152" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#475569">
                    Método E (IRAM 4536): sobre línea continua = lado de la flecha
                  </text>
                  <text x="210" y="165" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#475569">
                    Sobre línea auxiliar de trazos = lado opuesto de la unión
                  </text>
                </svg>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Roughness IRAM 4517 */}
        {mechTab === 'roughness' && (
          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4 lg:col-span-6">
              <div className="flex justify-between text-xs font-bold text-slate-900">
                <span>Rugosidad media deseada Ra (IRAM 4537)</span>
                <span className="font-mono text-sky-700 tabular-nums">{raUm.toFixed(2)} µm</span>
              </div>
              <input
                type="range"
                aria-label="Rugosidad media aritmética Ra en micrómetros"
                min={0.05}
                max={40}
                step={0.05}
                value={raUm}
                onChange={(e) => setRaUm(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
              <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-1 text-xs">
                <p><strong>Grado IRAM 4517:</strong> <span className="font-mono text-base font-bold text-sky-700">{surface.iram4517Symbol}</span> — {surface.label}</p>
                <p><strong>Rango Ra:</strong> <span className="font-mono">{surface.raRangeUm}</span> · Clase ISO: <span className="font-mono">{surface.isoGradeRange}</span></p>
                <p className="text-slate-600">{surface.processDescription}</p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 lg:col-span-6 text-xs space-y-2">
              <p className="font-bold text-slate-900">Equivalencia Oficial Tabla III IRAM 4517 ↔ IRAM 4537:</p>
              <ul className="space-y-1 font-mono text-[11px] text-slate-700">
                <li>• (Sin símbolo): Superficie en bruto (fundición/laminado sin indicación).</li>
                <li>• ~ : 25 a 63 µm — Cuidadosamente fabricada sin arrancar viruta.</li>
                <li>• ▽ : 10 a 25 µm — Desbastado grueso (60° equilátero, H = √2·h).</li>
                <li>• ▽▽ : 1,6 a 10 µm — Alisado mecanizado estándar.</li>
                <li>• ▽▽▽ : 0,16 a 1,6 µm — Alisado fino / asiento rodamientos.</li>
                <li>• ▽▽▽▽ : ≤ 0,16 µm — Superacabado / lapeado espejo.</li>
              </ul>
            </div>
          </div>
        )}

        {/* Tab 3: Structures IRAM 4518 / 4534 / 4523 */}
        {mechTab === 'structures' && (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 text-xs">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
              <p className="font-bold text-slate-900">IRAM 4518:1980 — Estructuras Metálicas</p>
              <p className="text-slate-700">• Disposición de vistas en vigas: Vista C superior, Anterior al centro, Corte B-B abajo, Corte A-A izquierda.</p>
              <p className="text-slate-700">• Perfiles cortados en negro sólido con luz blanca entre piezas soldadas o abulonadas.</p>
              <p className="text-slate-700">• Cotas parciales compensadas entre corchetes: <span className="font-mono font-bold">50 [80] 80 16×100</span> y niveles con triángulo <span className="font-mono font-bold">▽ +3700</span>.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
              <p className="font-bold text-slate-900">IRAM 4534 — Perfiles Laminados</p>
              <p className="text-slate-700">• Designación simbólica normalizada para listas de despiece:</p>
              <p className="font-mono text-[11px] text-sky-800">• JL = Doble T (IPN/IPE) | C = Canal UPN | L = Ángulo igual | Γ = Ángulo desigual | BL = Barra planchuela | ● = Barra redonda.</p>
              <p className="text-slate-700">• Los ejes baricéntricos (04.1 / 05.1.3) convergen en el punto teórico del sistema en nudos de reticulado.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
              <p className="font-bold text-slate-900">IRAM 4523 — Remaches y Tornillos</p>
              <p className="text-slate-700">• Símbolos convencionales en obra vs taller distinguen diámetro de perforación y avellanado.</p>
              <p className="text-slate-700">• Designación: <span className="font-mono font-bold">F</span> (remache) / <span className="font-mono font-bold">A</span> (bulón), p. ej. bulones M20 en torre eólica con paso constante acotado <span className="font-mono">8×100=800</span>.</p>
            </div>
          </div>
        )}

        {/* Tab 4: Threads, Gears & Springs */}
        {mechTab === 'threads-gears' && (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 text-xs">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
              <p className="font-bold text-slate-900">IRAM 4520:1999 — Roscas (ISO 6410)</p>
              <p className="text-slate-700">• Rosca exterior: cresta con trazo grueso <span className="font-mono font-bold">01.2.3</span>, núcleo/raíz con fino <span className="font-mono font-bold">01.1.8</span>.</p>
              <p className="text-slate-700">• Separación mínima entre cresta y raíz: <span className="font-mono font-bold">máx(2·d_gruesa, 0,7 mm)</span>.</p>
              <p className="text-slate-700">• Vista axial (de frente): raíz abarca <strong>3/4 de circunferencia abierta</strong> en el cuadrante superior derecho. En cortes, el rayado llega hasta la cresta gruesa.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
              <p className="font-bold text-slate-900">IRAM 4522-2 — Engranajes y Ruedas</p>
              <p className="text-slate-700">• Circunferencia exterior: línea gruesa <span className="font-mono">01.2</span>.</p>
              <p className="text-slate-700">• Diámetro primitivo: trazo largo y punto fino <span className="font-mono font-bold">04.1.3</span> (clave en multiplicadoras eólicas).</p>
              <p className="text-slate-700">• Diámetro de pie: fino continuo <span className="font-mono">01.1.13</span>; un diente se orienta con trazo fino/oblicuo según dentado helicoidal o cónico.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
              <p className="font-bold text-slate-900">IRAM 4535 — Resortes</p>
              <p className="text-slate-700">• Vista exterior normalizada, corte con espiras rayadas o en negro según diámetro del alambre, y representación simplificada mediante segmentos cruzados.</p>
              <p className="text-slate-700">• Obligatorio acompañar tabla de carga <span className="font-mono">F1/L1, F2/L2</span>, paso y sentido de arrollamiento (derecho/izquierdo).</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
