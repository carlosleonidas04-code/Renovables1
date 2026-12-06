import { Download, ExternalLink } from 'lucide-react';
import { OFFICIAL_SOURCES } from '../data/curriculumData';

export function SanJuanContextAndSources() {
  return (
    <section id="contexto" className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Ecosistema productivo local, empleabilidad y referencias verificadas
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Contexto Laboral en San Juan y Sinergia Territorial
          </h2>
        </div>

        {/* 3 Context Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="font-mono text-xs text-amber-700">Polo Solar Provincial</p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
              Caucete (45 MW) y Fábrica de Paneles en Pocito
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              San Juan inauguró el Parque Solar Caucete (45 MW) y avanza con la selección de
              personal para la industria de paneles solares en Pocito (EPSE), sumado a búsquedas
              activas en el mercado nacional FV + BESS (360Energy, MSU, Sigenergy).
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="font-mono text-xs text-sky-700">Salidas y Contras Honestos</p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
              Inserción Técnica vs Límites Reales
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              <strong className="text-slate-900">A favor:</strong> instalación y O&amp;M de sistemas
              FV/térmicos, auditorías de eficiencia, gestión de proyectos y emprendimiento propio.{' '}
              <strong className="text-slate-900">A evaluar:</strong> el mercado depende de la
              macroeconomía, es título terciario (no ingeniería de grado) y exige 3 años de
              presencialidad sostenida.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="font-mono text-xs text-emerald-700">Desarrollo Local Inclusivo</p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
              Eficiencia Energética + Economía Social
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Articula directamente con proyectos comunitarios y territoriales (como DELocalSoy.AR):
              vivienda social térmicamente eficiente, autoproducción energética en emprendimientos
              colectivos y formación técnica inclusiva con anclaje real.
            </p>
          </div>
        </div>

        {/* Verified Sources */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <h3 className="font-display text-base font-bold text-slate-900">
            Documentación y Fuentes Oficiales de la Carrera
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {OFFICIAL_SOURCES.map((src) => (
              <a
                key={src.label}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5 transition-colors hover:border-amber-500 hover:bg-white"
              >
                <div>
                  <span className="block text-xs font-semibold text-slate-900 group-hover:text-amber-700">
                    {src.label}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] text-slate-600">
                    {src.detail}
                  </span>
                </div>
                <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-amber-700" />
              </a>
            ))}
          </div>
        </div>

        <footer className="mt-10 border-t border-slate-200 pt-6 flex flex-col gap-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>
            C.E.N.T. N° 18 San Juan · Guía Experimental de Tecnicatura Superior en Gestión de Energías Renovables
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <span>Datos curriculares y fuentes verificadas · Ciclo lectivo 2027</span>
            <a
              href="/cent18-energias-renovables-repo.zip"
              download="cent18-energias-renovables-repo.zip"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 transition-colors hover:border-amber-500 hover:text-amber-700"
            >
              <Download className="h-3.5 w-3.5" />
              Descargar repositorio (.zip)
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
