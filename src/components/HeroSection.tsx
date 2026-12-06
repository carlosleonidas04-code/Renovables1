import { useState } from 'react';
import { ArrowRight, BookOpen, FlaskConical } from 'lucide-react';
import { YearNumber } from '../data/curriculumData';

interface HeroSectionProps {
  exploredCount: number;
  totalSubjects: number;
  onSelectYear: (year: YearNumber) => void;
  onJumpToLabs: () => void;
}

const STAGES: {
  year: YearNumber;
  title: string;
  subtitle: string;
  items: string[];
  accentColor: string;
}[] = [
  {
    year: 1,
    title: 'Año 1 · Base Científica y Eléctrica',
    subtitle: 'Herramientas matemáticas, físicas y de baja tensión',
    items: ['Matemática y Física Aplicada', 'Electrotecnia (CC/CA)', 'Solar Térmica e Instalaciones', 'Práctica Profesionalizante I'],
    accentColor: '#0284C7',
  },
  {
    year: 2,
    title: 'Año 2 · Tecnologías Renovables',
    subtitle: 'Conversión de recurso solar, eólico, hídrico y biomasa',
    items: ['Energía Solar Fotovoltaica', 'Eólica y Minihidráulica', 'Biomasa e Instalaciones Eficientes', 'Práctica Profesionalizante II'],
    accentColor: '#D97706',
  },
  {
    year: 3,
    title: 'Año 3 · Gestión, Normativa y Centrales',
    subtitle: 'Operación de parques, eficiencia, marco legal e inserción',
    items: ['Centrales Renovables + BESS', 'Uso Racional y Bioclimática', 'Ley 27.191, Inglés e Inmótica', 'Práctica Profesionalizante III'],
    accentColor: '#059669',
  },
];

export function HeroSection({
  exploredCount,
  totalSubjects,
  onSelectYear,
  onJumpToLabs,
}: HeroSectionProps) {
  const [activeStage, setActiveStage] = useState<YearNumber>(2);
  const currentStage = STAGES.find((s) => s.year === activeStage) ?? STAGES[1];

  return (
    <section id="inicio" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-500">
                C.E.N.T. N° 18 · San Juan, Argentina · Inscripciones 2027
              </p>

              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] [text-wrap:balance]">
                Tecnicatura Superior en Gestión de Energías Renovables
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                Entorno experimental de punta a punta para recorrer las 30 materias de la carrera,
                simular en vivo sus principios físicos —desde la Ley de Ohm hasta un parque solar de
                45 MW con baterías BESS— y validar tu decisión en 7 días con evidencia propia.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onJumpToLabs}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 cursor-pointer"
                >
                  <FlaskConical className="h-4 w-4" />
                  Abrir Laboratorios Experimentales
                </button>
                <a
                  href="#plan-estudio"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                >
                  <BookOpen className="h-4 w-4" />
                  Explorar las 30 materias
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-5">
              <p className="text-xs font-medium text-slate-500">Perfil oficial del egresado</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                Analiza recursos energéticos disponibles, diseña, instala, opera y mantiene sistemas
                de aprovechamiento renovable, y gestiona proyectos de uso racional y eficiencia energética.
              </p>
            </div>
          </div>

          {/* Right interactive architectural flow stage */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-sm font-semibold text-slate-900">
                  Arquitectura de la Formación Técnica (3 Años)
                </h2>
                <p className="text-xs text-slate-500">
                  Seleccioná un año para inspeccionar el flujo técnico-curricular
                </p>
              </div>
              <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                Progreso: {exploredCount}/{totalSubjects} materias
              </span>
            </div>

            {/* Interactive SVG System Diagram */}
            <div className="my-5 rounded-lg border border-slate-200 bg-white p-4 lab-grid-bg">
              <svg
                viewBox="0 0 640 200"
                className="w-full h-auto"
                role="img"
                aria-label="Diagrama interactivo de progresión curricular en 3 años"
              >
                {/* Connecting animated energy pipes */}
                <path
                  d="M 178 96 L 238 96"
                  stroke="#CBD5E1"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  d="M 178 96 L 238 96"
                  stroke="#0284C7"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                  className="animate-flow"
                  fill="none"
                />
                <path
                  d="M 402 96 L 462 96"
                  stroke="#CBD5E1"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  d="M 402 96 L 462 96"
                  stroke="#D97706"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                  className="animate-flow"
                  fill="none"
                />

                {/* Year 1 Node */}
                <g
                  onClick={() => setActiveStage(1)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Seleccionar Año 1: Base Científica"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveStage(1);
                  }}
                >
                  <rect
                    x="18"
                    y="32"
                    width="160"
                    height="128"
                    rx="10"
                    fill={activeStage === 1 ? '#EFF6FF' : '#FFFFFF'}
                    stroke={activeStage === 1 ? '#0284C7' : '#CBD5E1'}
                    strokeWidth={activeStage === 1 ? '2.5' : '1.5'}
                  />
                  <text x="34" y="58" fontSize="11" fontFamily="IBM Plex Mono" fill="#0284C7" fontWeight="600">
                    AÑO 1 · 11 ESPACIOS
                  </text>
                  <text x="34" y="84" fontSize="15" fontFamily="Plus Jakarta Sans" fill="#0F172A" fontWeight="700">
                    Base Científica
                  </text>
                  <text x="34" y="106" fontSize="11.5" fill="#475569">
                    Física · Matemática
                  </text>
                  <text x="34" y="124" fontSize="11.5" fill="#475569">
                    Electrotecnia · Térmica
                  </text>
                  <text x="34" y="144" fontSize="11" fontFamily="IBM Plex Mono" fill="#64748B">
                    PP I → Taller
                  </text>
                </g>

                {/* Year 2 Node */}
                <g
                  onClick={() => setActiveStage(2)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Seleccionar Año 2: Tecnologías Renovables"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveStage(2);
                  }}
                >
                  <rect
                    x="240"
                    y="32"
                    width="162"
                    height="128"
                    rx="10"
                    fill={activeStage === 2 ? '#FFFBEB' : '#FFFFFF'}
                    stroke={activeStage === 2 ? '#D97706' : '#CBD5E1'}
                    strokeWidth={activeStage === 2 ? '2.5' : '1.5'}
                  />
                  <text x="256" y="58" fontSize="11" fontFamily="IBM Plex Mono" fill="#D97706" fontWeight="600">
                    AÑO 2 · 9 ESPACIOS
                  </text>
                  <text x="256" y="84" fontSize="15" fontFamily="Plus Jakarta Sans" fill="#0F172A" fontWeight="700">
                    Tecnologías
                  </text>
                  <text x="256" y="106" fontSize="11.5" fill="#475569">
                    Solar FV · Eólica
                  </text>
                  <text x="256" y="124" fontSize="11.5" fill="#475569">
                    Biomasa · Minihidro
                  </text>
                  <text x="256" y="144" fontSize="11" fontFamily="IBM Plex Mono" fill="#64748B">
                    PP II → Proyecto
                  </text>
                </g>

                {/* Year 3 Node */}
                <g
                  onClick={() => setActiveStage(3)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Seleccionar Año 3: Gestión y Centrales"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveStage(3);
                  }}
                >
                  <rect
                    x="462"
                    y="32"
                    width="160"
                    height="128"
                    rx="10"
                    fill={activeStage === 3 ? '#ECFDF5' : '#FFFFFF'}
                    stroke={activeStage === 3 ? '#059669' : '#CBD5E1'}
                    strokeWidth={activeStage === 3 ? '2.5' : '1.5'}
                  />
                  <text x="478" y="58" fontSize="11" fontFamily="IBM Plex Mono" fill="#059669" fontWeight="600">
                    AÑO 3 · 10 ESPACIOS
                  </text>
                  <text x="478" y="84" fontSize="15" fontFamily="Plus Jakarta Sans" fill="#0F172A" fontWeight="700">
                    Gestión y Red
                  </text>
                  <text x="478" y="106" fontSize="11.5" fill="#475569">
                    Centrales O&amp;M · URE
                  </text>
                  <text x="478" y="124" fontSize="11.5" fill="#475569">
                    Ley 27.191 · Domótica
                  </text>
                  <text x="478" y="144" fontSize="11" fontFamily="IBM Plex Mono" fill="#64748B">
                    PP III → Inserción
                  </text>
                </g>
              </svg>
            </div>

            {/* Active Stage Detail Card */}
            <div
              key={currentStage.year}
              className="rounded-lg border border-slate-200 bg-white p-4 transition-opacity duration-200"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    {currentStage.title}
                  </h3>
                  <p className="text-xs text-slate-500">{currentStage.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectYear(currentStage.year)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Filtrar {currentStage.year}° año
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {currentStage.items.map((item) => (
                  <div
                    key={item}
                    className="text-xs text-slate-700 flex items-center gap-2"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: currentStage.accentColor }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Institutional Fact Strip below Hero Split */}
        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Duración y Modalidad</p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
              3 años · 6 semestres
            </p>
            <p className="text-xs text-slate-600">Presencial · Pública y gratuita</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Estructura Curricular</p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
              30 materias
            </p>
            <p className="text-xs text-slate-600">11 en 1° · 9 en 2° · 10 en 3°</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Hilo Práctico Real</p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
              3 Prácticas (PP I–III)
            </p>
            <p className="text-xs text-slate-600">Articulación con parques y pymes</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Referencia Regional</p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
              Caucete 45 MW · Pocito
            </p>
            <p className="text-xs text-slate-600">Polo solar y fábrica de paneles EPSE</p>
          </div>
        </div>
      </div>
    </section>
  );
}
