import { useState } from 'react';
import { ArrowRight, BookOpen, FlaskConical } from 'lucide-react';
import { YearNumber } from '../data/curriculumData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  exploredCount: number;
  totalSubjects: number;
  onSelectYear: (year: YearNumber) => void;
  onJumpToLabs: () => void;
}

const STAGES: {
  year: YearNumber;
  shortLabel: string;
  countLabel: string;
  title: string;
  subtitle: string;
  items: string[];
  accentColor: string;
}[] = [
  {
    year: 1,
    shortLabel: 'Año 1',
    countLabel: '11 espacios',
    title: 'Año 1 · Base Científica y Eléctrica',
    subtitle: 'Herramientas matemáticas, físicas y de baja tensión',
    items: [
      'Matemática y Física Aplicada',
      'Electrotecnia (CC/CA)',
      'Solar Térmica e Instalaciones',
      'Práctica Profesionalizante I',
    ],
    accentColor: '#0284C7',
  },
  {
    year: 2,
    shortLabel: 'Año 2',
    countLabel: '9 espacios',
    title: 'Año 2 · Tecnologías Renovables',
    subtitle: 'Conversión de recurso solar, eólico, hídrico y biomasa',
    items: [
      'Energía Solar Fotovoltaica',
      'Eólica y Minihidráulica',
      'Biomasa e Instalaciones Eficientes',
      'Práctica Profesionalizante II',
    ],
    accentColor: '#D97706',
  },
  {
    year: 3,
    shortLabel: 'Año 3',
    countLabel: '10 espacios',
    title: 'Año 3 · Gestión, Normativa y Centrales',
    subtitle: 'Operación de parques, eficiencia, marco legal e inserción',
    items: [
      'Centrales Renovables + BESS',
      'Uso Racional y Bioclimática',
      'Ley 27.191, Inglés e Inmótica',
      'Práctica Profesionalizante III',
    ],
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
    <section id="inicio" className="border-b border-stone-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-xs font-medium text-stone-500">
                C.E.N.T. N° 18 · San Juan, Argentina · Inscripciones 2027
              </p>

              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] [text-wrap:balance]">
                Tecnicatura Superior en Gestión de Energías Renovables
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-600">
                Entorno experimental de punta a punta para recorrer las 30 materias de la carrera,
                simular en vivo sus principios físicos —desde la Ley de Ohm hasta un parque solar de
                45 MW con baterías BESS— y validar tu decisión en 7 días con evidencia propia.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onJumpToLabs}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white lab-transition hover:bg-amber-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 cursor-pointer"
                >
                  <FlaskConical className="h-4 w-4" />
                  Abrir Laboratorios Experimentales
                </button>
                <a
                  href="#plan-estudio"
                  className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 lab-transition hover:bg-stone-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-2"
                >
                  <BookOpen className="h-4 w-4" />
                  Explorar las 30 materias
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-stone-200 pt-5">
              <p className="text-xs font-medium text-stone-500">Perfil oficial del egresado</p>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-700">
                Analiza recursos energéticos disponibles, diseña, instala, opera y mantiene sistemas
                de aprovechamiento renovable, y gestiona proyectos de uso racional y eficiencia energética.
              </p>
            </div>
          </div>

          {/* Right unified architectural frame (single elevation, no nested cards) */}
          <div className="lg:col-span-6 flex flex-col justify-between overflow-hidden rounded-xl border border-stone-200 bg-[#FAFAF8]">
            <EditorialImage
              asset="san-juan-hero"
              alt="Parque solar fotovoltaico en San Juan al pie de la Precordillera de los Andes"
              kicker="Recurso Solar Cuyo · 5,6 HSP promedio diario"
              caption="Referencia regional Caucete (45 MW) y cadena productiva provincial."
              className="aspect-video w-full border-b border-stone-200"
            />

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-sm font-bold text-stone-900">
                  Arquitectura de la Formación Técnica (3 Años)
                </h2>
                <span className="font-mono text-xs font-medium text-stone-600 tabular-nums">
                  Progreso: {exploredCount}/{totalSubjects} materias
                </span>
              </div>

              {/* Clean 3-stage segmented track with animated flow bar */}
              <div
                role="tablist"
                aria-label="Seleccionar año de la tecnicatura"
                className="mt-3 grid grid-cols-3 gap-1.5 rounded-lg bg-[#F4F4F0] p-1 border border-stone-200/80"
              >
                {STAGES.map((stage) => {
                  const isActive = activeStage === stage.year;
                  return (
                    <button
                      key={stage.year}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStage(stage.year)}
                      className={`rounded-md px-3 py-2 text-left lab-transition cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-white text-stone-900 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <span className="block font-display text-xs font-bold">
                        {stage.shortLabel}
                      </span>
                      <span className="block font-mono text-[10.5px] text-stone-500 tabular-nums">
                        {stage.countLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected stage detail with hairline divider (unboxed) */}
              <div className="mt-4 border-t border-stone-200 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm font-bold text-stone-900">
                      {currentStage.title}
                    </h3>
                    <p className="text-xs text-stone-500">{currentStage.subtitle}</p>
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
                      className="text-xs text-stone-700 flex items-center gap-2"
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
        </div>

        {/* 4-Column Institutional Fact Strip below Hero Split */}
        <div className="mt-8 grid grid-cols-2 gap-6 border-t border-stone-200 pt-6 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-stone-500">Duración y Modalidad</p>
            <p className="mt-1 font-display text-lg font-bold text-stone-900 tabular-nums">
              3 años · 6 semestres
            </p>
            <p className="text-xs text-stone-600">Presencial · Pública y gratuita</p>
          </div>
          <div>
            <p className="text-xs font-medium text-stone-500">Estructura Curricular</p>
            <p className="mt-1 font-display text-lg font-bold text-stone-900 tabular-nums">
              30 materias
            </p>
            <p className="text-xs text-stone-600">11 en 1° · 9 en 2° · 10 en 3°</p>
          </div>
          <div>
            <p className="text-xs font-medium text-stone-500">Hilo Práctico Real</p>
            <p className="mt-1 font-display text-lg font-bold text-stone-900 tabular-nums">
              3 Prácticas (PP I–III)
            </p>
            <p className="text-xs text-stone-600">Articulación con parques y pymes</p>
          </div>
          <div>
            <p className="text-xs font-medium text-stone-500">Referencia Regional</p>
            <p className="mt-1 font-display text-lg font-bold text-stone-900 tabular-nums">
              Caucete 45 MW · Pocito
            </p>
            <p className="text-xs text-stone-600">Polo solar y fábrica de paneles EPSE</p>
          </div>
        </div>
      </div>
    </section>
  );
}
