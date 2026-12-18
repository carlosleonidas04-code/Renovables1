import { ArrowRight, Compass } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { SUBJECTS } from '../data/curriculumData';
import { integradorOf } from '../data/integradores';
import { routeHref } from '../utils/campusRoute';
import { currentYear, MOMENT_LABEL, nextActions, yearSummary } from '../utils/studyPath';
import { Bar } from './CampusShell';
import { CampusProps, subjectById } from './campusState';

export function HomeScreen({ data }: CampusProps) {
  const year = currentYear(SUBJECTS, data.statuses);
  const actions = nextActions(SUBJECTS, data.statuses, data.moments, 3);
  const summaries = ([1, 2, 3] as const).map((y) => yearSummary(SUBJECTS, y, data.statuses, data.moments));
  const integrador = integradorOf(year);
  const hitosConAporte = integrador.hitos.filter((h) => h.subjects.some((id) => (data.aportes[id] ?? '').trim())).length;
  const started = Object.keys(data.statuses).length > 0;

  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl gap-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="flex flex-col justify-center gap-5 px-4 py-9 md:px-8 md:py-12">
            <p className="text-sm text-stone-300">Tecnicatura Superior en Gestión de Energías Renovables · San Juan</p>
            <h1 className="font-display text-[36px] font-extrabold leading-[1.05] md:text-[48px]">
              {started ? `Estás en ${year}° año` : 'Tu carrera, materia por materia'}
            </h1>
            <p className="max-w-xl text-[16px] leading-relaxed text-stone-200">
              {started
                ? `Este año todo apunta a un proyecto: ${integrador.title.toLowerCase()}. Llevás ${hitosConAporte} de ${integrador.hitos.length} hitos con aportes.`
                : 'Cada materia se estudia en cuatro momentos: entender, practicar en el laboratorio, comprobar y aplicar al proyecto del año. Marcá una materia como cursando para empezar.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={routeHref({ screen: 'carrera' })} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-solar px-4 font-semibold text-ink">
                Ver la carrera <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={routeHref({ screen: 'integrador', param: String(year) })} className="inline-flex min-h-11 items-center rounded-lg border border-stone-600 px-4 font-semibold text-white">
                Integrador de {year}° año
              </a>
            </div>
          </div>
          <EditorialImage
            asset="san-juan-hero"
            alt="Parque solar en el desierto sanjuanino con la cordillera al fondo"
            kicker="31,5° S · Valle de Tulum"
            caption="El mismo sol que vas a medir, dimensionar y gestionar en tres años."
            className="min-h-[220px] md:min-h-[380px]"
          />
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 md:px-8">
        <section aria-labelledby="ahora">
          <h2 id="ahora" className="font-display text-2xl font-bold">Ahora</h2>
          {actions.length === 0 ? (
            <p className="mt-3 text-ink-muted">No quedan materias disponibles. Revisá tu progreso o el integrador.</p>
          ) : (
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {actions.map((a) => {
                const s = subjectById(a.subjectId);
                if (!s) return null;
                return (
                  <a
                    key={a.subjectId}
                    href={routeHref({ screen: 'materia', param: s.id })}
                    className="flex flex-col gap-2 rounded-xl border border-hairline bg-surface p-4 lab-transition hover:border-solar"
                  >
                    <span className="text-sm font-semibold text-solar-deep">
                      {a.kind === 'continuar' ? `Seguí con ${MOMENT_LABEL[a.moment].toLowerCase()}` : 'Disponible para cursar'}
                    </span>
                    <span className="font-display text-lg font-bold leading-snug">{s.name}</span>
                    <span className="text-sm text-ink-muted">{s.year}° año · {s.term}</span>
                  </a>
                );
              })}
            </div>
          )}
        </section>

        <section aria-labelledby="avance">
          <h2 id="avance" className="font-display text-2xl font-bold">Avance por año</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {summaries.map((s) => (
              <a key={s.year} href={routeHref({ screen: 'carrera' })} className="rounded-xl border border-hairline bg-surface p-4">
                <span className="flex items-baseline justify-between">
                  <span className="font-display text-lg font-bold">{s.year}° año</span>
                  <span className="font-display text-2xl font-extrabold tabular-nums text-solar-deep">{Math.round(s.progress * 100)} %</span>
                </span>
                <span className="mt-3 block">
                  <Bar value={s.progress} />
                </span>
                <span className="mt-2 block text-sm text-ink-muted">
                  {s.byStatus.aprobada} aprobadas · {s.byStatus.regularizada} regularizadas · {s.byStatus.cursando} cursando de {s.total}
                </span>
              </a>
            ))}
          </div>
        </section>

        {!started && (
          <a href={routeHref({ screen: 'orientacion' })} className="flex items-center gap-4 rounded-xl border border-hairline bg-paper p-5">
            <Compass className="h-8 w-8 shrink-0 text-azure" aria-hidden="true" />
            <span>
              <span className="block font-display text-lg font-bold">¿Recién llegás o estás decidiendo?</span>
              <span className="block text-ink-muted">El plan de 7 días te muestra la carrera por dentro antes de inscribirte.</span>
            </span>
          </a>
        )}
      </div>
    </>
  );
}
