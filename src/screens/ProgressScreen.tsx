import { CampusProgressStrip } from '../components/campus/CampusProgressStrip';
import { LabAnchor, SUBJECTS } from '../data/curriculumData';
import { routeHref } from '../utils/campusRoute';
import { momentsDone, STATUS_LABEL, statusOf, SUBJECT_STATUSES, yearSummary } from '../utils/studyPath';
import { Bar, ScreenHeader } from './CampusShell';
import { CampusProps, subjectById } from './campusState';
import { MomentDots, StatusBadge } from './ui';

export function ProgressScreen({ data, onOpenLab }: CampusProps & { onOpenLab: (lab: LabAnchor) => void }) {
  const total = SUBJECTS.length;
  const counts = SUBJECT_STATUSES.map((st) => ({ st, n: SUBJECTS.filter((s) => statusOf(data.statuses, s.id) === st).length }));
  const quizzes = Object.entries(data.quiz)
    .map(([id, r]) => ({ id, ...r, name: subjectById(id)?.name ?? id }))
    .sort((a, b) => a.correct / a.total - b.correct / b.total);
  const overall = ([1, 2, 3] as const).reduce((acc, y) => acc + yearSummary(SUBJECTS, y, data.statuses, data.moments).progress * SUBJECTS.filter((s) => s.year === y).length, 0) / total;

  return (
    <>
      <ScreenHeader kicker="Tu recorrido" title={`${Math.round(overall * 100)} % de la carrera`}>
        Avance ponderado: una materia aprobada vale 1, regularizada 0,75 y cursando hasta 0,5 según los momentos hechos.
      </ScreenHeader>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 md:px-8">
        <section aria-labelledby="estados">
          <h2 id="estados" className="font-display text-xl font-bold">Materias por estado</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
            {counts.map(({ st, n }) => (
              <div key={st} className="rounded-xl border border-hairline bg-surface p-4">
                <p className="font-display text-3xl font-extrabold tabular-nums">{n}</p>
                <p className="text-sm text-ink-muted">{STATUS_LABEL[st]}</p>
                <div className="mt-2">
                  <Bar value={n / total} tone={st === 'aprobada' ? 'nominal' : st === 'regularizada' ? 'azure' : 'solar'} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="cursando">
          <h2 id="cursando" className="font-display text-xl font-bold">En curso</h2>
          {SUBJECTS.filter((s) => statusOf(data.statuses, s.id) === 'cursando').length === 0 ? (
            <p className="mt-2 text-ink-muted">Ninguna materia marcada como cursando.</p>
          ) : (
            <ul className="mt-3 divide-y divide-hairline rounded-xl border border-hairline bg-surface">
              {SUBJECTS.filter((s) => statusOf(data.statuses, s.id) === 'cursando').map((s) => (
                <li key={s.id}>
                  <a href={routeHref({ screen: 'materia', param: s.id })} className="flex min-h-12 flex-wrap items-center justify-between gap-3 px-4 py-2.5">
                    <span className="font-semibold">{s.name}</span>
                    <span className="flex items-center gap-3">
                      <MomentDots done={momentsDone(data.moments, s.id)} />
                      <StatusBadge status="cursando" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="quizzes">
          <h2 id="quizzes" className="font-display text-xl font-bold">Resultados de quiz</h2>
          {quizzes.length === 0 ? (
            <p className="mt-2 text-ink-muted">Todavía no guardaste resultados. Se guardan en el momento Comprobar de cada materia.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {quizzes.map((q) => (
                <li key={q.id} className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] items-center gap-3 rounded-lg bg-surface px-3 py-2 text-sm">
                  <a href={routeHref({ screen: 'materia', param: q.id })} className="truncate font-semibold">
                    {q.name}
                  </a>
                  <Bar value={q.correct / q.total} tone={q.correct / q.total >= 0.6 ? 'nominal' : 'solar'} />
                  <span className="tabular-nums text-ink-muted">
                    {q.correct}/{q.total} · {q.at}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="catedras">
          <h2 id="catedras" className="font-display text-xl font-bold">Módulos de cátedra</h2>
          <div className="mt-3">
            <CampusProgressStrip activeLab="ohm" onSelectLab={onOpenLab} />
          </div>
        </section>
      </div>
    </>
  );
}
