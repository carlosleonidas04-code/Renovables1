import { useMemo, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { calculateOhmsLaw } from '../../utils/energyPhysics';

const PRESETS = [
  { label: 'Banco 12 V (LED)', v: 12, r: 6, trip: 16 },
  { label: 'Sistema 48 V CC', v: 48, r: 10, trip: 16 },
  { label: 'Red 220 V CA (Resistencia)', v: 220, r: 22, trip: 16 },
  { label: 'Corto / Sobrecarga', v: 220, r: 10, trip: 16 },
];

export function OhmCircuitLab() {
  const [voltageV, setVoltageV] = useState(48);
  const [resistanceOhm, setResistanceOhm] = useState(12);
  const [tripCurrentA, setTripCurrentA] = useState(16);
  const [isPlaying, setIsPlaying] = useState(true);

  // Interactive Year 1 challenges
  const [challengeMode, setChallengeMode] = useState<'pump' | 'string'>('string');
  const [exerciseAnswer, setExerciseAnswer] = useState('');
  const [exerciseChecked, setExerciseChecked] = useState<null | boolean>(null);

  const [s1Volt, setS1Volt] = useState('');
  const [s1Amp, setS1Amp] = useState('');
  const [s2Volt, setS2Volt] = useState('');
  const [s2Amp, setS2Amp] = useState('');
  const [stringChecked, setStringChecked] = useState<null | boolean>(null);

  const result = useMemo(
    () => calculateOhmsLaw(voltageV, resistanceOhm, tripCurrentA),
    [voltageV, resistanceOhm, tripCurrentA]
  );

  // Dynamic electron animation speed class
  const flowClass =
    !isPlaying || result.isTripped || result.currentA < 0.2
      ? ''
      : result.currentA > 10
      ? 'animate-flow-fast'
      : result.currentA > 3
      ? 'animate-flow'
      : 'animate-flow-slow';

  // Generate I vs V curve for current resistance
  const curvePoints = useMemo(() => {
    const pts: { v: number; i: number }[] = [];
    for (let v = 0; v <= 240; v += 20) {
      pts.push({ v, i: Number((v / Math.max(1, resistanceOhm)).toFixed(2)) });
    }
    return pts;
  }, [resistanceOhm]);

  const maxChartI = Math.max(25, tripCurrentA + 8);

  const handleCheckExercise = () => {
    const val = parseFloat(exerciseAnswer.replace(',', '.'));
    // Exercise: V=48V, P=240W -> I = 5A
    setExerciseChecked(!Number.isNaN(val) && Math.abs(val - 5) <= 0.1);
  };

  const handleCheckStringExercise = () => {
    const v1 = parseFloat(s1Volt.replace(',', '.'));
    const a1 = parseFloat(s1Amp.replace(',', '.'));
    const v2 = parseFloat(s2Volt.replace(',', '.'));
    const a2 = parseFloat(s2Amp.replace(',', '.'));
    const ok =
      Math.abs(v1 - 500) <= 1 &&
      Math.abs(a1 - 13) <= 0.2 &&
      Math.abs(v2 - 500) <= 1 &&
      Math.abs(a2 - 26) <= 0.2;
    setStringChecked(ok);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Animated Circuit & Curve Stage (7 cols) */}
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Banco Experimental de Electrotecnia (Ley de Ohm y Protección PIA)
              </h3>
              <p className="text-xs text-slate-500">
                1° Año · Electrotecnia e Instalaciones Eléctricas (AEA 90364)
              </p>
            </div>
            <span
              className={`font-mono text-xs font-semibold ${
                result.isTripped
                  ? 'text-rose-700'
                  : result.loadRatio >= 0.8
                  ? 'text-amber-700'
                  : 'text-emerald-700'
              }`}
            >
              {result.statusLabel}
            </span>
          </div>

          {/* Animated Circuit Diagram */}
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 lab-grid-bg">
            <svg
              viewBox="0 0 640 240"
              className="w-full h-auto"
              role="img"
              aria-label="Circuito eléctrico animado con fuente, interruptor termomagnético y carga resistiva"
            >
              {/* Main conductor loop */}
              <rect
                x="90"
                y="45"
                width="460"
                height="150"
                rx="16"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="5"
              />

              {/* Animated electron current loop */}
              <rect
                x="90"
                y="45"
                width="460"
                height="150"
                rx="16"
                fill="none"
                stroke={result.isTripped ? '#E11D48' : '#0284C7'}
                strokeWidth="3.5"
                strokeDasharray="8 10"
                opacity={result.isTripped ? 0.25 : 0.9}
                className={flowClass}
              />

              {/* Left: DC/AC Source */}
              <g transform="translate(55, 86)">
                <rect
                  width="70"
                  height="68"
                  rx="8"
                  fill="#FFFFFF"
                  stroke="#0F172A"
                  strokeWidth="2"
                />
                <text
                  x="35"
                  y="24"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="IBM Plex Mono"
                  fill="#64748B"
                >
                  FUENTE
                </text>
                <text
                  x="35"
                  y="47"
                  textAnchor="middle"
                  fontSize="15"
                  fontFamily="IBM Plex Mono"
                  fontWeight="700"
                  fill="#0F172A"
                >
                  {voltageV} V
                </text>
              </g>

              {/* Top: Breaker (Termomagnética) */}
              <g transform="translate(260, 20)">
                <rect
                  width="124"
                  height="48"
                  rx="6"
                  fill={result.isTripped ? '#FFF1F2' : '#FFFFFF'}
                  stroke={result.isTripped ? '#E11D48' : '#0F172A'}
                  strokeWidth="2"
                />
                <text
                  x="62"
                  y="18"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono"
                  fill={result.isTripped ? '#BE123C' : '#64748B'}
                >
                  PROTECCIÓN {tripCurrentA} A
                </text>
                {result.isTripped ? (
                  <g>
                    <line
                      x1="34"
                      y1="35"
                      x2="75"
                      y2="24"
                      stroke="#E11D48"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <text
                      x="96"
                      y="38"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill="#BE123C"
                    >
                      ABIERTA
                    </text>
                  </g>
                ) : (
                  <g>
                    <line
                      x1="34"
                      y1="34"
                      x2="90"
                      y2="34"
                      stroke="#059669"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <text
                      x="62"
                      y="44"
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="600"
                      fill="#059669"
                    >
                      CERRADA
                    </text>
                  </g>
                )}
              </g>

              {/* Right: Load / Resistor */}
              <g transform="translate(510, 76)">
                <rect
                  width="82"
                  height="88"
                  rx="8"
                  fill={
                    !result.isTripped && result.powerW > 400
                      ? '#FFFBEB'
                      : '#FFFFFF'
                  }
                  stroke={
                    !result.isTripped && result.powerW > 400
                      ? '#D97706'
                      : '#0F172A'
                  }
                  strokeWidth="2"
                />
                <text
                  x="41"
                  y="22"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="IBM Plex Mono"
                  fill="#64748B"
                >
                  CARGA R
                </text>
                <text
                  x="41"
                  y="44"
                  textAnchor="middle"
                  fontSize="15"
                  fontFamily="IBM Plex Mono"
                  fontWeight="700"
                  fill="#0F172A"
                >
                  {resistanceOhm} Ω
                </text>
                <text
                  x="41"
                  y="68"
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="IBM Plex Mono"
                  fontWeight="600"
                  fill="#D97706"
                >
                  {result.isTripped ? '0 W' : `${result.powerW} W`}
                </text>
              </g>

              {/* Bottom Ammeter badge */}
              <g transform="translate(245, 174)">
                <rect
                  width="150"
                  height="42"
                  rx="6"
                  fill="#0F172A"
                />
                <text
                  x="75"
                  y="16"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono"
                  fill="#94A3B8"
                >
                  CORRIENTE I = V / R
                </text>
                <text
                  x="75"
                  y="34"
                  textAnchor="middle"
                  fontSize="14"
                  fontFamily="IBM Plex Mono"
                  fontWeight="700"
                  fill={result.isTripped ? '#FDA4AF' : '#38BDF8'}
                >
                  {result.isTripped ? `>${tripCurrentA} A (Corte)` : `${result.currentA} A`}
                </text>
              </g>
            </svg>
          </div>

          {/* Live Readout Strip */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Corriente calculada</span>
              <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                {result.currentA} <span className="text-xs font-normal text-slate-500">A</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Potencia disipada</span>
              <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                {result.powerW} <span className="text-xs font-normal text-slate-500">W</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Energía en 1 hora</span>
              <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                {(result.energy1hWh / 1000).toFixed(2)}{' '}
                <span className="text-xs font-normal text-slate-500">kWh</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <span className="text-[11px] text-slate-500">Uso de protección</span>
              <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                {Math.round(result.loadRatio * 100)}{' '}
                <span className="text-xs font-normal text-slate-500">%</span>
              </p>
            </div>
          </div>
        </div>

        {/* Linear Characteristic Chart I(V) */}
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h4 className="font-display text-sm font-semibold text-slate-900">
              Gráfica Lineal I(V) para R = {resistanceOhm} Ω y Límite Térmico ({tripCurrentA} A)
            </h4>
            <span className="font-mono text-xs text-slate-500">Pendiente = 1/R</span>
          </div>
          <svg
            viewBox="0 0 560 175"
            className="mt-2 w-full h-auto"
            role="img"
            aria-label="Curva lineal de corriente en función de la tensión"
          >
            {/* Axes */}
            <line x1="48" y1="142" x2="530" y2="142" stroke="#94A3B8" strokeWidth="1.2" />
            <line x1="48" y1="16" x2="48" y2="142" stroke="#94A3B8" strokeWidth="1.2" />

            {/* Trip threshold line */}
            {(() => {
              const tripY = 142 - (tripCurrentA / maxChartI) * 120;
              return (
                <g>
                  <line
                    x1="48"
                    y1={tripY}
                    x2="530"
                    y2={tripY}
                    stroke="#E11D48"
                    strokeDasharray="4 4"
                    strokeWidth="1.5"
                  />
                  <text
                    x="56"
                    y={tripY - 5}
                    textAnchor="start"
                    fontSize="10"
                    fontFamily="IBM Plex Mono"
                    fontWeight="600"
                    fill="#BE123C"
                  >
                    Límite PIA ({tripCurrentA} A)
                  </text>
                </g>
              );
            })()}

            {/* I(V) polyline */}
            <polyline
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.5"
              points={curvePoints
                .map((pt) => {
                  const x = 48 + (pt.v / 240) * 480;
                  const y = Math.max(12, 142 - (pt.i / maxChartI) * 120);
                  return `${x},${y}`;
                })
                .join(' ')}
            />

            {/* Operating point */}
            {(() => {
              const opX = 48 + (voltageV / 240) * 480;
              const opY = Math.max(12, 142 - (result.currentA / maxChartI) * 120);
              return (
                <g>
                  <circle
                    cx={opX}
                    cy={opY}
                    r="5.5"
                    fill={result.isTripped ? '#E11D48' : '#D97706'}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <text
                    x={Math.min(435, opX + 10)}
                    y={Math.min(132, opY + 16)}
                    fontSize="10.5"
                    fontFamily="IBM Plex Mono"
                    fontWeight="600"
                    fill="#0F172A"
                    paintOrder="stroke"
                    stroke="#FFFFFF"
                    strokeWidth="4"
                  >
                    ({voltageV} V, {result.currentA} A)
                  </text>
                </g>
              );
            })()}

            <text x="290" y="165" textAnchor="middle" fontSize="10.5" fontFamily="IBM Plex Mono" fill="#64748B">
              Tensión V [Voltios] (0 – 240 V)
            </text>
            <text x="16" y="80" textAnchor="middle" fontSize="10.5" fontFamily="IBM Plex Mono" fill="#64748B" transform="rotate(-90 16 80)">
              I [A]
            </text>
          </svg>
        </div>
      </div>

      {/* Right: Control & Concept Deck (5 cols) */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-display text-sm font-bold text-slate-900">
              Controles del Circuito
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
                  setVoltageV(48);
                  setResistanceOhm(12);
                  setTripCurrentA(16);
                }}
                aria-label="Restablecer circuito"
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>

          {/* Presets */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setVoltageV(p.v);
                  setResistanceOhm(p.r);
                  setTripCurrentA(p.trip);
                }}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="ohm-voltage">Tensión de fuente (V)</label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {voltageV} V
                </span>
              </div>
              <input
                id="ohm-voltage"
                type="range"
                min={12}
                max={240}
                step={2}
                value={voltageV}
                onChange={(e) => setVoltageV(Number(e.target.value))}
                className="mt-1.5 w-full accent-amber-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="ohm-resistance">Resistencia de carga (R)</label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {resistanceOhm} Ω
                </span>
              </div>
              <input
                id="ohm-resistance"
                type="range"
                min={2}
                max={60}
                step={1}
                value={resistanceOhm}
                onChange={(e) => setResistanceOhm(Number(e.target.value))}
                className="mt-1.5 w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="ohm-trip">Calibre termomagnética (PIA)</label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {tripCurrentA} A
                </span>
              </div>
              <input
                id="ohm-trip"
                type="range"
                min={6}
                max={32}
                step={2}
                value={tripCurrentA}
                onChange={(e) => setTripCurrentA(Number(e.target.value))}
                className="mt-1.5 w-full accent-slate-800 cursor-pointer"
              />
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
            <p className="font-semibold text-slate-900">Intuición física</p>
            <p className="mt-1">
              Si bajás la resistencia (por ejemplo, conectando más cargas en paralelo o un corto), la
              corriente <code className="font-mono font-semibold">I = V / R</code> crece rápido y la
              potencia <code className="font-mono font-semibold">P = V² / R</code> crece al
              cuadrado. La termomagnética protege al conductor de quemarse antes de tiempo.
            </p>
          </div>
        </div>

        {/* Practice Challenges: String Serie/Paralelo (1° Año Electrotecnia) & Bomba 48V (Día 2) */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-display text-sm font-bold text-slate-900">
              Ejercicios de Prueba · Electrotecnia
            </h4>
            <div className="flex rounded-md border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setChallengeMode('string')}
                className={`rounded px-2.5 py-1 cursor-pointer transition-colors ${
                  challengeMode === 'string'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Strings 10×550W
              </button>
              <button
                type="button"
                onClick={() => setChallengeMode('pump')}
                className={`rounded px-2.5 py-1 cursor-pointer transition-colors ${
                  challengeMode === 'pump'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bomba 48 V
              </button>
            </div>
          </div>

          {challengeMode === 'string' ? (
            <div className="mt-3">
              <p className="text-xs leading-relaxed text-slate-600">
                Un string de <strong className="text-slate-900">10 paneles en serie</strong> de{' '}
                <span className="font-mono text-slate-900">550 W · 50 V · 13 A</span> cada uno:
                ¿qué tensión y corriente entrega? ¿Y si conectás{' '}
                <strong className="text-slate-900">2 strings en paralelo</strong>?
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div>
                  <label
                    htmlFor="string-1-v"
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    1 String · Voltaje (V)
                  </label>
                  <input
                    id="string-1-v"
                    type="number"
                    placeholder="Ej: 500"
                    value={s1Volt}
                    onChange={(e) => {
                      setS1Volt(e.target.value);
                      setStringChecked(null);
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-900 focus:border-amber-600 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="string-1-i"
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    1 String · Corriente (A)
                  </label>
                  <input
                    id="string-1-i"
                    type="number"
                    placeholder="Ej: 13"
                    value={s1Amp}
                    onChange={(e) => {
                      setS1Amp(e.target.value);
                      setStringChecked(null);
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-900 focus:border-amber-600 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="string-2-v"
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    2 Strings Paralelo (V)
                  </label>
                  <input
                    id="string-2-v"
                    type="number"
                    placeholder="Ej: 500"
                    value={s2Volt}
                    onChange={(e) => {
                      setS2Volt(e.target.value);
                      setStringChecked(null);
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-900 focus:border-amber-600 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="string-2-i"
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    2 Strings Paralelo (A)
                  </label>
                  <input
                    id="string-2-i"
                    type="number"
                    placeholder="Ej: 26"
                    value={s2Amp}
                    onChange={(e) => {
                      setS2Amp(e.target.value);
                      setStringChecked(null);
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-900 focus:border-amber-600 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckStringExercise}
                className="mt-3 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Verificar Strings
              </button>

              {stringChecked === true && (
                <p className="mt-2.5 text-xs font-medium text-emerald-700 leading-relaxed">
                  ● Exacto: en serie se suman voltajes (10 × 50 V = 500 V) y se mantiene la
                  corriente (13 A). Al poner 2 strings en paralelo se mantiene 500 V y se suman
                  corrientes (26 A), entregando 11.000 W nominales (20 × 550 W) al MPPT.
                </p>
              )}
              {stringChecked === false && (
                <p className="mt-2.5 text-xs font-medium text-rose-700 leading-relaxed">
                  ✖ Recordá la regla de oro FV: en serie suman tensiones (misma I); en paralelo
                  suman corrientes (misma V).
                </p>
              )}
            </div>
          ) : (
            <div className="mt-3">
              <p className="text-xs leading-relaxed text-slate-600">
                Un inversor alimenta una bomba solar de{' '}
                <strong className="text-slate-900">240 W</strong> conectada a{' '}
                <strong className="text-slate-900">48 V CC</strong>. Usando{' '}
                <code className="font-mono">I = P / V</code>, ¿cuántos Amperes circulan?
              </p>
              <div className="mt-3 flex items-center gap-2">
                <label htmlFor="ohm-challenge" className="sr-only">
                  Respuesta en Amperes
                </label>
                <input
                  id="ohm-challenge"
                  type="number"
                  step="0.1"
                  placeholder="Ej: 5"
                  value={exerciseAnswer}
                  onChange={(e) => {
                    setExerciseAnswer(e.target.value);
                    setExerciseChecked(null);
                  }}
                  className="w-28 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs text-slate-900 focus:border-amber-600 focus:bg-white focus:outline-none"
                />
                <span className="font-mono text-xs text-slate-500">A</span>
                <button
                  type="button"
                  onClick={handleCheckExercise}
                  className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                >
                  Verificar
                </button>
              </div>
              {exerciseChecked === true && (
                <p className="mt-2 text-xs font-medium text-emerald-700">
                  ● Correcto: 240 W / 48 V = 5,0 A. Con una térmica de 10 A CC y cable de 2,5 mm²
                  estás cubierto.
                </p>
              )}
              {exerciseChecked === false && (
                <p className="mt-2 text-xs font-medium text-rose-700">
                  ✖ Revisá el despeje: dividí la potencia (240 W) por la tensión (48 V).
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
