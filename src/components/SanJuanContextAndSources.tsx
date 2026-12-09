import { ArrowUp, ExternalLink } from 'lucide-react';
import { OFFICIAL_SOURCES } from '../data/curriculumData';

export function SanJuanContextAndSources() {
  return (
    <section id="contexto" className="bg-[#F4F4F0] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-medium text-stone-500">
            Ecosistema productivo local, empleabilidad y referencias verificadas
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl [text-wrap:balance]">
            Contexto Laboral en San Juan y Sinergia Territorial
          </h2>
        </div>

        {/* 3 Context Panels (single elevation, clean unboxed kickers) */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <p className="font-mono text-xs font-medium text-amber-700">Polo solar provincial</p>
            <h3 className="mt-1.5 font-display text-base font-bold text-stone-900">
              Caucete (45 MW) y Fábrica de Paneles en Pocito
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              San Juan inauguró el Parque Solar Caucete (45 MW) y avanza con la selección de
              personal para la industria de paneles solares en Pocito (EPSE), sumado a búsquedas
              activas en el mercado nacional FV + BESS (360Energy, MSU, Sigenergy).
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <p className="font-mono text-xs font-medium text-sky-700">Salidas y contras honestos</p>
            <h3 className="mt-1.5 font-display text-base font-bold text-stone-900">
              Inserción Técnica vs Límites Reales
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              <strong className="text-stone-900">A favor:</strong> instalación y O&amp;M de sistemas
              FV/térmicos, auditorías de eficiencia, gestión de proyectos y emprendimiento propio.{' '}
              <strong className="text-stone-900">A evaluar:</strong> el mercado depende de la
              macroeconomía, es título terciario (no ingeniería de grado) y exige 3 años de
              presencialidad sostenida.
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <p className="font-mono text-xs font-medium text-emerald-700">Desarrollo local inclusivo</p>
            <h3 className="mt-1.5 font-display text-base font-bold text-stone-900">
              Eficiencia Energética + Economía Social
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              Articula directamente con proyectos comunitarios y territoriales (como DELocalSoy.AR):
              vivienda social térmicamente eficiente, autoproducción energética en emprendimientos
              colectivos y formación técnica inclusiva con anclaje real.
            </p>
          </div>
        </div>

        {/* Verified Sources (single container, hairline-divided grid without nested boxes) */}
        <div className="mt-8 rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
            <h3 className="font-display text-base font-bold text-stone-900">
              Documentación y Fuentes Oficiales de la Carrera
            </h3>
            <span className="font-mono text-xs text-stone-500 tabular-nums">
              {OFFICIAL_SOURCES.length} referencias verificadas
            </span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-x-6 divide-y divide-stone-100 md:grid-cols-2">
            {OFFICIAL_SOURCES.map((src) => (
              <div key={src.label} className="py-3">
                {src.url ? (
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-3"
                  >
                    <div>
                      <span className="block text-xs font-semibold text-stone-900 group-hover:text-amber-700 group-hover:underline">
                        {src.label}
                      </span>
                      <span className="mt-0.5 block text-[11.5px] leading-relaxed text-stone-600">
                        {src.detail}
                      </span>
                    </div>
                    <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone-400 group-hover:text-amber-700" />
                  </a>
                ) : (
                  <div>
                    <span className="block text-xs font-semibold text-stone-900">
                      {src.label}
                    </span>
                    <span className="mt-0.5 block text-[11.5px] leading-relaxed text-stone-600">
                      {src.detail}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <footer className="mt-10 border-t border-stone-200 pt-6 flex flex-col gap-3 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <span>
            C.E.N.T. N° 18 San Juan · Guía Experimental de Tecnicatura Superior en Gestión de Energías Renovables
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <span>Datos curriculares y fuentes verificadas · Ciclo lectivo 2027</span>
            <a
              href="https://github.com/carlosleonidas04-code/Renovables1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-stone-700 hover:text-amber-700 hover:underline whitespace-nowrap"
            >
              Repositorio GitHub
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="#inicio"
              className="inline-flex items-center gap-1 font-medium text-stone-700 hover:text-amber-700 hover:underline whitespace-nowrap"
            >
              <ArrowUp className="h-3 w-3" />
              Arriba
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
