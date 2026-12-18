import { useState } from 'react';
import { CurriculumArea, SUBJECTS } from '../data/curriculumData';
import { availability, momentsDone, statusOf } from '../utils/studyPath';
import { Bar, ScreenHeader } from './CampusShell';
import { CampusProps, subjectById } from './campusState';
import { SubjectCard } from './ui';
import { yearSummary } from '../utils/studyPath';

const AREAS: CurriculumArea[] = [
  'Ciencias Básicas',
  'Electricidad y Control',
  'Tecnologías Renovables',
  'Gestión, Legal y Seguridad',
  'Práctica Profesionalizante',
];

const YEAR_FOCUS: Record<1 | 2 | 3, string> = {
  1: 'Medir y entender',
  2: 'Diseñar sistemas',
  3: 'Gestionar y operar',
};

export function CareerScreen({ data }: CampusProps) {
  const [area, setArea] = useState<CurriculumArea | 'all'>('all');

  return (
    <>
      <ScreenHeader kicker="30 materias · 3 años" title="La carrera">
        Cada año suma herramientas sobre la misma instalación real. Una materia con candado espera sus correlativas
        regularizadas.
      </ScreenHeader>
      <div className="mx-auto max-w-6xl px-4 py-6 md:px-8">
        <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filtrar por eje">
          {(['all', ...AREAS] as const).map((a) => (
            <button
              key={a}
              type="button"
              aria-pressed={area === a}
              onClick={() => setArea(a)}
              className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold ${
                area === a ? 'border-ink bg-ink text-white' : 'border-hairline bg-surface text-ink-muted'
              }`}
            >
              {a === 'all' ? 'Todas' : a}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-3">
          {([1, 2, 3] as const).map((year) => {
            const summary = yearSummary(SUBJECTS, year, data.statuses, data.moments);
            const list = SUBJECTS.filter((s) => s.year === year && (area === 'all' || s.area === area));
            return (
              <section key={year} aria-labelledby={`anio-${year}`} className="min-w-0">
                <div className="mb-3">
                  <h2 id={`anio-${year}`} className="font-display text-xl font-bold">
                    {year}° año <span className="font-normal text-ink-muted">· {YEAR_FOCUS[year]}</span>
                  </h2>
                  <div className="mt-2 flex items-center gap-3">
                    <Bar value={summary.progress} />
                    <span className="shrink-0 text-sm tabular-nums text-ink-muted">{Math.round(summary.progress * 100)} %</span>
                  </div>
                </div>
                <div className="grid gap-2.5">
                  {list.map((s) => {
                    const av = availability(s, data.statuses);
                    const status = statusOf(data.statuses, s.id);
                    return (
                      <SubjectCard
                        key={s.id}
                        subject={s}
                        status={status}
                        done={momentsDone(data.moments, s.id)}
                        locked={!av.available && status === 'pendiente'}
                        missingNames={av.missing.map((id) => subjectById(id)?.name ?? id)}
                      />
                    );
                  })}
                  {list.length === 0 && <p className="text-sm text-ink-muted">Sin materias de este eje en el año.</p>}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
