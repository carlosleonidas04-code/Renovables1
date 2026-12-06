import { useMemo, useState } from 'react';
import {
  CurriculumArea,
  SAN_JUAN_SOLAR_PROFILE,
  SUBJECTS,
  TECH_COMPARISON,
} from '../data/curriculumData';
import {
  computeMultiTechDispatchProfile,
  computePaybackComparisonSeries,
  computePowerFactorAndDrop,
  computePvDegradationSeries,
} from '../utils/curriculumCharts';

type TechnicalChartTab = 'degradation' | 'powerfactor' | 'complementarity' | 'payback';

export function ChartsContextSection() {
  const [hoveredMonthIdx, setHoveredMonthIdx] = useState<number>(11); // Dic peak default
  const [activeChartTab, setActiveChartTab] = useState<TechnicalChartTab>('degradation');

  // Interactive parameters for the 4 thematic charts
  const [cellTempC, setCellTempC] = useState<number>(60);
  const [powerFactor, setPowerFactor] = useState<number>(0.82);
  const [cableSection, setCableSection] = useState<number>(4);
  const [tariffUsd, setTariffUsd] = useState<number>(0.14);

  const areaDistribution = useMemo(() => {
    const counts = new Map<CurriculumArea, number>();
    SUBJECTS.forEach((s) => {
      counts.set(s.area, (counts.get(s.area) ?? 0) + 1);
    });
    const order: { area: CurriculumArea; color: string }[] = [
      { area: 'Tecnologías Renovables', color: '#D97706' },
      { area: 'Gestión, Legal y Seguridad', color: '#0F172A' },
      { area: 'Ciencias Básicas', color: '#0284C7' },
      { area: 'Electricidad y Control', color: '#059669' },
      { area: 'Práctica Profesionalizante', color: '#64748B' },
    ];
    return order.map((item) => {
      const count = counts.get(item.area) ?? 0;
      return {
        ...item,
        count,
        pct: Math.round((count / SUBJECTS.length) * 100),
      };
    });
  }, []);

  const activeMonth =
    SAN_JUAN_SOLAR_PROFILE[hoveredMonthIdx] ?? SAN_JUAN_SOLAR_PROFILE[0];

  const degradationSeries = useMemo(
    () => computePvDegradationSeries(25, 0.55, cellTempC, -0.35),
    [cellTempC]
  );

  const lineMetrics = useMemo(
    () => computePowerFactorAndDrop(4.5, powerFactor, cableSection, 30, 220),
    [powerFactor, cableSection]
  );

  const hourlyProfile = useMemo(() => computeMultiTechDispatchProfile(), []);

  const paybackSeries = useMemo(
    () => computePaybackComparisonSeries(tariffUsd),
    [tariffUsd]
  );

  return (
    <section
      id="graficas"
      className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Análisis cuantitativo del recurso y del plan de estudios
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Gráficas Comparativas: Recurso Solar, Curvas Técnicas y Estructura Curricular
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Chart 1: San Juan Solar Irradiance vs Pampa Húmeda */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Recurso Solar Mensual: San Juan vs Pampa Húmeda
                </h3>
                <p className="text-xs text-slate-500">
                  Horas Solares Pico diarias promedio (kWh/m²/día) sobre plano inclinado
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-amber-700 tabular-nums">
                {activeMonth.month}: SJ {activeMonth.sanJuanHsp} vs PH{' '}
                {activeMonth.pampaHumedaHsp} HSP
              </span>
            </div>

            <svg
              viewBox="0 0 600 220"
              className="mt-4 w-full h-auto cursor-crosshair"
              role="img"
              aria-label="Comparación mensual de irradiación solar en San Juan frente a Pampa Húmeda"
            >
              <line x1="42" y1="184" x2="580" y2="184" stroke="#94A3B8" strokeWidth="1.2" />
              <line x1="42" y1="16" x2="42" y2="184" stroke="#94A3B8" strokeWidth="1.2" />

              {/* Horizontal reference ticks */}
              {[2, 4, 6, 8].map((val) => {
                const y = 184 - (val / 8.5) * 160;
                return (
                  <g key={val}>
                    <line
                      x1="42"
                      y1={y}
                      x2="580"
                      y2={y}
                      stroke="#E2E8F0"
                      strokeDasharray="3 3"
                    />
                    <text
                      x="36"
                      y={y + 3}
                      textAnchor="end"
                      fontSize="9.5"
                      fontFamily="IBM Plex Mono"
                      fill="#64748B"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Monthly paired bars */}
              {SAN_JUAN_SOLAR_PROFILE.map((pt, idx) => {
                const groupX = 52 + idx * 44;
                const sjH = (pt.sanJuanHsp / 8.5) * 160;
                const phH = (pt.pampaHumedaHsp / 8.5) * 160;
                const isActive = idx === hoveredMonthIdx;

                return (
                  <g
                    key={pt.month}
                    onMouseEnter={() => setHoveredMonthIdx(idx)}
                    onClick={() => setHoveredMonthIdx(idx)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={groupX}
                      y={184 - sjH}
                      width="14"
                      height={sjH}
                      rx="2"
                      fill="#D97706"
                      opacity={isActive ? 1 : 0.8}
                    />
                    <rect
                      x={groupX + 16}
                      y={184 - phH}
                      width="14"
                      height={phH}
                      rx="2"
                      fill="#0284C7"
                      opacity={isActive ? 1 : 0.7}
                    />
                    <text
                      x={groupX + 15}
                      y="200"
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="IBM Plex Mono"
                      fontWeight={isActive ? '700' : '400'}
                      fill={isActive ? '#0F172A' : '#64748B'}
                    >
                      {pt.month}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 bg-amber-600 inline-block" /> San Juan (Media 5,6 HSP)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 bg-sky-600 inline-block" /> Pampa Húmeda (Media 4,1 HSP)
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-500">
                +36% mayor rendimiento solar anual en Cuyo
              </span>
            </div>
          </div>

          {/* Chart 2: Curriculum Area Breakdown */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Distribución de las 30 Materias por Área
              </h3>
              <p className="text-xs text-slate-500">
                Equilibrio entre ciencia básica, tecnologías de campo y gestión profesional
              </p>

              <div className="mt-5 space-y-4">
                {areaDistribution.map((item) => (
                  <div key={item.area}>
                    <div className="flex justify-between text-xs font-medium text-slate-800">
                      <span>{item.area}</span>
                      <span className="font-mono tabular-nums text-slate-600">
                        {item.count} materias ({item.pct}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${item.pct}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
              <strong className="text-slate-900">Lectura estratégica:</strong> Casi un tercio de la
              carrera combina Gestión de Proyectos, Marco Jurídico, Seguridad (ISO 45001), Inglés
              Técnico y Emprendedorismo, diferenciando al Técnico Superior del instalador básico.
            </div>
          </div>
        </div>

        {/* Interactive Multi-Axis Technical Chart Explorer */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold text-amber-700">
                EXPLORADOR CUANTITATIVO DE LA TECNICATURA (AÑOS 1, 2 Y 3)
              </p>
              <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
                Curvas Experimentales por Eje Temático
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Seleccionar gráfica técnica por eje temático"
              className="flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
            >
              {(
                [
                  { id: 'degradation', label: '1° Año · Degradación y Calor FV' },
                  { id: 'powerfactor', label: '1°–2° Año · cos(φ) y Cables' },
                  { id: 'complementarity', label: '2° Año · Mix 24h Renovable' },
                  { id: 'payback', label: '2°–3° Año · Curva de Payback' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeChartTab === tab.id}
                  onClick={() => setActiveChartTab(tab.id)}
                  className={`rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activeChartTab === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Chart Tab 1: PV Degradation & San Juan Temperature */}
          {activeChartTab === 'degradation' && (
            <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <svg
                  viewBox="0 0 600 220"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Degradación exponencial fotovoltaica a 25 años y efecto térmico"
                >
                  <line x1="48" y1="184" x2="572" y2="184" stroke="#94A3B8" strokeWidth="1.2" />
                  <line x1="48" y1="20" x2="48" y2="184" stroke="#94A3B8" strokeWidth="1.2" />
                  {[60, 75, 90, 100].map((pct) => {
                    const y = 184 - ((pct - 50) / 55) * 156;
                    return (
                      <g key={pct}>
                        <line x1="48" y1={y} x2="572" y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
                        <text x="42" y={y + 3} textAnchor="end" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#64748B">
                          {pct}%
                        </text>
                      </g>
                    );
                  })}

                  <polyline
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="2.4"
                    points={degradationSeries
                      .map((p, i) => {
                        const x = 68 + i * 96;
                        const y = 184 - ((p.degradedPct - 50) / 55) * 156;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />
                  <polyline
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="2.4"
                    strokeDasharray="5 3"
                    points={degradationSeries
                      .map((p, i) => {
                        const x = 68 + i * 96;
                        const y = 184 - ((p.hotDayPct - 50) / 55) * 156;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />

                  {degradationSeries.map((p, i) => {
                    const x = 68 + i * 96;
                    const yDeg = 184 - ((p.degradedPct - 50) / 55) * 156;
                    const yHot = 184 - ((p.hotDayPct - 50) / 55) * 156;
                    return (
                      <g key={p.year}>
                        <circle cx={x} cy={yDeg} r="3.5" fill="#0284C7" />
                        <text x={x} y={yDeg - 7} textAnchor="middle" fontSize="9" fontFamily="IBM Plex Mono" fill="#0284C7">
                          {p.degradedPct}%
                        </text>
                        <circle cx={x} cy={yHot} r="3.5" fill="#D97706" />
                        <text x={x} y={yHot + 13} textAnchor="middle" fontSize="9" fontFamily="IBM Plex Mono" fill="#B45309">
                          {p.hotDayPct}%
                        </text>
                        <text x={x} y="200" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#475569">
                          Año {p.year}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="lg:col-span-4 space-y-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <label htmlFor="chart-cell-temp">Temperatura de celda en operación</label>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {cellTempC} °C
                    </span>
                  </div>
                  <input
                    id="chart-cell-temp"
                    type="range"
                    min={25}
                    max={72}
                    step={1}
                    value={cellTempC}
                    onChange={(e) => setCellTempC(Number(e.target.value))}
                    className="mt-2 w-full accent-amber-600 cursor-pointer"
                  />
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                  <p className="font-semibold text-slate-900">
                    Matemática (1.02) + Solar FV (2.02)
                  </p>
                  <p className="mt-1">
                    La degradación del silicio sigue una curva exponencial (~0,55%/año, llegando al{' '}
                    <strong className="font-mono">
                      {degradationSeries[degradationSeries.length - 1].degradedPct}%
                    </strong>{' '}
                    en el año 25). A {cellTempC} °C en San Juan, la entrega instantánea al mediodía
                    cae a{' '}
                    <strong className="font-mono text-amber-700">
                      {degradationSeries[degradationSeries.length - 1].hotDayPct}%
                    </strong>
                    .
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Chart Tab 2: Power Factor & Cable Drop */}
          {activeChartTab === 'powerfactor' && (
            <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <svg
                  viewBox="0 0 600 220"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Triángulo de potencias en corriente alterna y caída de tensión"
                >
                  <rect x="20" y="16" width="270" height="180" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
                  <text x="34" y="36" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono" fill="#0F172A">
                    Triángulo P · Q · S (4,5 kW fijos)
                  </text>
                  <polygon
                    points={`42,162 232,162 232,${Math.max(54, 162 - lineMetrics.reactiveKvar * 24)}`}
                    fill="#FEF3C7"
                    stroke="#D97706"
                    strokeWidth="2"
                  />
                  <text x="137" y="178" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fill="#0F172A">
                    P = {lineMetrics.activeKw} kW
                  </text>
                  <text x="238" y="128" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#DC2626">
                    Q = {lineMetrics.reactiveKvar} kVAr
                  </text>
                  <text x="115" y="102" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#D97706">
                    S = {lineMetrics.apparentKva} kVA
                  </text>

                  <rect x="310" y="16" width="270" height="180" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
                  <text x="326" y="36" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono" fill="#0F172A">
                    Caída de Tensión en 30 m ({cableSection} mm²)
                  </text>
                  <line x1="330" y1="150" x2="555" y2="150" stroke="#94A3B8" />
                  {/* 3% AEA limit line */}
                  <line x1="330" y1="90" x2="555" y2="90" stroke="#DC2626" strokeDasharray="4 3" strokeWidth="1.5" />
                  <text x="550" y="84" textAnchor="end" fontSize="9" fontFamily="IBM Plex Mono" fill="#DC2626">
                    Tope AEA 3,0%
                  </text>
                  <rect
                    x="410"
                    y={Math.max(46, 150 - lineMetrics.voltageDropPct * 20)}
                    width="60"
                    height={Math.min(104, lineMetrics.voltageDropPct * 20)}
                    rx="3"
                    fill={lineMetrics.isDropAcceptable ? '#059669' : '#DC2626'}
                  />
                  <text
                    x="440"
                    y="174"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="IBM Plex Mono"
                    fill={lineMetrics.isDropAcceptable ? '#059669' : '#DC2626'}
                  >
                    ΔV = {lineMetrics.voltageDropPct}% ({lineMetrics.currentA} A)
                  </text>
                </svg>
              </div>

              <div className="lg:col-span-4 space-y-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <label htmlFor="chart-pf">Factor de potencia cos(φ)</label>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {powerFactor.toFixed(2)}
                    </span>
                  </div>
                  <input
                    id="chart-pf"
                    type="range"
                    min={0.65}
                    max={1}
                    step={0.01}
                    value={powerFactor}
                    onChange={(e) => setPowerFactor(Number(e.target.value))}
                    className="mt-2 w-full accent-amber-600 cursor-pointer"
                  />
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <span className="block text-xs font-medium text-slate-700">
                    Sección del conductor de cobre
                  </span>
                  <div className="mt-2 flex gap-1.5">
                    {[2.5, 4, 6, 10].map((sec) => (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => setCableSection(sec)}
                        className={`flex-1 rounded border py-1 font-mono text-xs font-semibold cursor-pointer ${
                          cableSection === sec
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {sec} mm²
                      </button>
                    ))}
                  </div>
                </div>
                <p
                  className={`rounded-lg border p-3 text-xs font-medium ${
                    lineMetrics.isDropAcceptable
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-rose-200 bg-rose-50 text-rose-900'
                  }`}
                >
                  {lineMetrics.isDropAcceptable
                    ? `● Cumple AEA 90364 (${lineMetrics.voltageDropPct}% ≤ 3%). Corriente de línea: ${lineMetrics.currentA} A.`
                    : `▲ Excede 3% permitido (${lineMetrics.voltageDropPct}%). Subí la sección de cable o corregí cos(φ).`}
                </p>
              </div>
            </div>
          )}

          {/* Chart Tab 3: 24h Complementarity */}
          {activeChartTab === 'complementarity' && (
            <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <svg
                  viewBox="0 0 600 220"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Complementariedad horaria entre solar, eólica, minihidráulica y biomasa"
                >
                  <line x1="48" y1="184" x2="572" y2="184" stroke="#94A3B8" strokeWidth="1.2" />
                  <line x1="48" y1="20" x2="48" y2="184" stroke="#94A3B8" strokeWidth="1.2" />
                  {[25, 50, 75, 100].map((v) => {
                    const y = 184 - (v / 100) * 154;
                    return (
                      <g key={v}>
                        <line x1="48" y1={y} x2="572" y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
                        <text x="42" y={y + 3} textAnchor="end" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#64748B">
                          {v}%
                        </text>
                      </g>
                    );
                  })}

                  {/* Solar */}
                  <polyline
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="2.4"
                    points={hourlyProfile
                      .map((pt) => `${58 + pt.hour * 22},${184 - (pt.solarPct / 100) * 154}`)
                      .join(' ')}
                  />
                  {/* Wind */}
                  <polyline
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                    points={hourlyProfile
                      .map((pt) => `${58 + pt.hour * 22},${184 - (pt.windPct / 100) * 154}`)
                      .join(' ')}
                  />
                  {/* Hydro */}
                  <polyline
                    fill="none"
                    stroke="#059669"
                    strokeWidth="2"
                    points={hourlyProfile
                      .map((pt) => `${58 + pt.hour * 22},${184 - (pt.hydroPct / 100) * 154}`)
                      .join(' ')}
                  />
                  {/* Biomass */}
                  <polyline
                    fill="none"
                    stroke="#0F172A"
                    strokeWidth="2"
                    strokeDasharray="2 2"
                    points={hourlyProfile
                      .map((pt) => `${58 + pt.hour * 22},${184 - (pt.biomassPct / 100) * 154}`)
                      .join(' ')}
                  />

                  {[0, 6, 12, 18, 23].map((hr) => (
                    <text key={hr} x={58 + hr * 22} y="200" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#475569">
                      {hr}h
                    </text>
                  ))}
                </svg>
              </div>

              <div className="lg:col-span-4 space-y-2.5 text-xs">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2">
                  <p className="font-semibold text-slate-900">Por qué se estudian las 4 fuentes</p>
                  <p className="flex items-center gap-2 text-slate-700">
                    <span className="h-2.5 w-2.5 bg-amber-600 inline-block shrink-0" />
                    <span>
                      <strong>Solar FV:</strong> pico diurno (9–17 h), nulo de noche.
                    </span>
                  </p>
                  <p className="flex items-center gap-2 text-slate-700">
                    <span className="h-2.5 w-2.5 bg-sky-600 inline-block shrink-0" />
                    <span>
                      <strong>Eólica:</strong> brisas nocturnas/andinas cubren valles horarios.
                    </span>
                  </p>
                  <p className="flex items-center gap-2 text-slate-700">
                    <span className="h-2.5 w-2.5 bg-emerald-600 inline-block shrink-0" />
                    <span>
                      <strong>Minihidro:</strong> base firme 24 h en canales con caudal.
                    </span>
                  </p>
                  <p className="flex items-center gap-2 text-slate-700">
                    <span className="h-2.5 w-2.5 bg-slate-900 inline-block shrink-0" />
                    <span>
                      <strong>Biogás/Biomasa:</strong> despachable al pico nocturno (18–23 h).
                    </span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Chart Tab 4: Payback Comparison */}
          {activeChartTab === 'payback' && (
            <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <svg
                  viewBox="0 0 600 220"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Flujo de caja acumulado a 10 años comparando eficiencia URE, solar térmica y solar fotovoltaica"
                >
                  {[
                    { usd: 8000, label: '+$8k' },
                    { usd: 4000, label: '+$4k' },
                    { usd: -3000, label: '-$3k' },
                  ].map((tick) => {
                    const y = 140 - (tick.usd / 10000) * 115;
                    return (
                      <g key={tick.label}>
                        <line x1="56" y1={y} x2="572" y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
                        <text x="50" y={y + 3} textAnchor="end" fontSize="9" fontFamily="IBM Plex Mono" fill="#64748B">
                          {tick.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Zero break-even line */}
                  <line x1="56" y1="140" x2="572" y2="140" stroke="#0F172A" strokeWidth="1.2" />
                  <text x="50" y="143" textAnchor="end" fontSize="9.5" fontFamily="IBM Plex Mono" fontWeight="700" fill="#0F172A">
                    $0
                  </text>
                  <line x1="56" y1="20" x2="56" y2="190" stroke="#94A3B8" strokeWidth="1.2" />

                  <polyline
                    fill="none"
                    stroke="#059669"
                    strokeWidth="2.4"
                    points={paybackSeries
                      .map((p, i) => `${70 + i * 48},${140 - (p.ureCumulativeUsd / 10000) * 115}`)
                      .join(' ')}
                  />
                  <polyline
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="2.4"
                    points={paybackSeries
                      .map((p, i) => `${70 + i * 48},${140 - (p.solarThermalCumulativeUsd / 10000) * 115}`)
                      .join(' ')}
                  />
                  <polyline
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="2.4"
                    points={paybackSeries
                      .map((p, i) => `${70 + i * 48},${140 - (p.solarPvCumulativeUsd / 10000) * 115}`)
                      .join(' ')}
                  />

                  <circle
                    cx={70 + 10 * 48}
                    cy={140 - (paybackSeries[10].ureCumulativeUsd / 10000) * 115}
                    r="3.5"
                    fill="#059669"
                  />
                  <circle
                    cx={70 + 10 * 48}
                    cy={140 - (paybackSeries[10].solarThermalCumulativeUsd / 10000) * 115}
                    r="3.5"
                    fill="#0284C7"
                  />
                  <circle
                    cx={70 + 10 * 48}
                    cy={140 - (paybackSeries[10].solarPvCumulativeUsd / 10000) * 115}
                    r="3.5"
                    fill="#D97706"
                  />

                  {paybackSeries
                    .filter((p) => p.year % 2 === 0)
                    .map((p) => (
                      <text
                        key={p.year}
                        x={70 + p.year * 48}
                        y="206"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontFamily="IBM Plex Mono"
                        fill="#475569"
                      >
                        Año {p.year}
                      </text>
                    ))}
                </svg>
              </div>

              <div className="lg:col-span-4 space-y-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <label htmlFor="chart-tariff">Tarifa eléctrica equivalente</label>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      USD {tariffUsd.toFixed(2)}/kWh
                    </span>
                  </div>
                  <input
                    id="chart-tariff"
                    type="range"
                    min={0.08}
                    max={0.24}
                    step={0.02}
                    value={tariffUsd}
                    onChange={(e) => setTariffUsd(Number(e.target.value))}
                    className="mt-2 w-full accent-emerald-600 cursor-pointer"
                  />
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-1.5 text-slate-700">
                  <p className="font-semibold text-slate-900">Flujo acumulado al Año 10:</p>
                  <p className="font-mono text-emerald-700">
                    ● URE (LED/Motores): +USD {paybackSeries[10].ureCumulativeUsd}
                  </p>
                  <p className="font-mono text-sky-700">
                    ● Solar Térmica ACS: +USD {paybackSeries[10].solarThermalCumulativeUsd}
                  </p>
                  <p className="font-mono text-amber-700">
                    ● Solar FV 3,3 kWp: +USD {paybackSeries[10].solarPvCumulativeUsd}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Comparison Table across the 5 Technologies */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-display text-base font-bold text-slate-900">
            Matriz Comparativa de las 5 Tecnologías Estudiadas en la Carrera
          </h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 pr-4 font-semibold">Tecnología</th>
                  <th className="py-2.5 pr-4 font-semibold">Cursada</th>
                  <th className="py-2.5 pr-4 font-semibold">Factor / Rendimiento</th>
                  <th className="py-2.5 pr-4 font-semibold">Potencial en San Juan / Cuyo</th>
                  <th className="py-2.5 pr-4 font-semibold">Escala Típica</th>
                  <th className="py-2.5 font-semibold">Ventaja Clave</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {TECH_COMPARISON.map((row) => (
                  <tr key={row.technology} className="hover:bg-slate-50">
                    <td className="py-3 pr-4 font-semibold text-slate-900">
                      {row.technology}
                    </td>
                    <td className="py-3 pr-4 font-mono tabular-nums text-slate-600">
                      {row.yearStudied}
                    </td>
                    <td className="py-3 pr-4 font-mono tabular-nums text-slate-800">
                      {row.capacityFactorPct}
                    </td>
                    <td className="py-3 pr-4">{row.cuyoPotential}</td>
                    <td className="py-3 pr-4 font-mono text-[11px] text-slate-600">
                      {row.typicalScale}
                    </td>
                    <td className="py-3">{row.strengthNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
