import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock } from 'lucide-react';
import { LAB_TABS, LabViewport } from '../components/LaboratoriesSection';
import { CAMPUS_QUIZZES } from '../data/campusQuizzes';
import { SUBJECTS } from '../data/curriculumData';
import { hitoOf } from '../data/integradores';
import { SUBJECT_ENRICHMENTS } from '../data/subjectEnrichment';
import { routeHref } from '../utils/campusRoute';
import {
  availability,
  MOMENT_LABEL,
  momentsDone,
  nextMoment,
  STATUS_LABEL,
  statusOf,
  STUDY_MOMENTS,
  StudyMoment,
  SUBJECT_STATUSES,
} from '../utils/studyPath';
import { ScreenHeader } from './CampusShell';
import { CampusProps, subjectById } from './campusState';
import { CampusQuiz } from './CampusQuiz';

const MOMENT_HINT: Record<StudyMoment, string> = {
  entender: 'Programa, conceptos y la fórmula central',
  practicar: 'Laboratorio con motor de cálculo',
  comprobar: 'Autodiagnóstico y preguntas con corrección',
  aplicar: 'Tu aporte al integrador del año',
};

export function SubjectScreen({ id, data, actions }: CampusProps & { id: string }) {
  const subject = subjectById(id);
  const [moment, setMoment] = useState<StudyMoment>(() => nextMoment(data.moments, id) ?? 'entender');

  useEffect(() => {
    setMoment(nextMoment(data.moments, id) ?? 'entender');
    // solo al cambiar de materia
  }, [id]);

  if (!subject) {
    return (
      <ScreenHeader title="Materia no encontrada">
        <a className="font-semibold text-solar-deep underline" href={routeHref({ screen: 'carrera' })}>
          Volver a la carrera
        </a>
      </ScreenHeader>
    );
  }

  const status = statusOf(data.statuses, subject.id);
  const av = availability(subject, data.statuses);
  const done = momentsDone(data.moments, subject.id);
  const enrichment = SUBJECT_ENRICHMENTS[subject.id];
  const link = hitoOf(subject.id);
  const siblings = SUBJECTS.filter((s) => s.year === subject.year);
  const idx = siblings.findIndex((s) => s.id === subject.id);
  const prev = siblings[idx - 1];
  const next = siblings[idx + 1];
  const nextInPath = STUDY_MOMENTS[STUDY_MOMENTS.indexOf(moment) + 1];

  return (
    <>
      <ScreenHeader kicker={`${subject.code} · ${subject.year}° año · ${subject.term} · ${subject.area}`} title={subject.name}>
        {subject.summary}
      </ScreenHeader>

      <div className="mx-auto max-w-6xl px-4 py-6 md:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-ink-muted">Estado</span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Estado de la materia">
            {SUBJECT_STATUSES.map((st) => (
              <button
                key={st}
                type="button"
                aria-pressed={status === st}
                onClick={() => actions.setStatus(subject.id, st)}
                className={`min-h-10 rounded-lg border px-3 text-sm font-semibold ${
                  status === st ? 'border-ink bg-ink text-white' : 'border-hairline bg-surface text-ink-muted'
                }`}
              >
                {STATUS_LABEL[st]}
              </button>
            ))}
          </div>
        </div>

        {!av.available && (
          <p className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm text-amber-900">
            <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Para cursarla te falta regularizar:{' '}
              {av.missing.map((m, i) => (
                <span key={m}>
                  {i > 0 && ', '}
                  <a className="font-semibold underline" href={routeHref({ screen: 'materia', param: m })}>
                    {subjectById(m)?.name ?? m}
                  </a>
                </span>
              ))}
              . Podés leerla igual.
            </span>
          </p>
        )}

        <nav aria-label="Momentos de la materia" className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-4">
          {STUDY_MOMENTS.map((m, i) => {
            const on = m === moment;
            const ok = done.includes(m);
            return (
              <button
                key={m}
                type="button"
                aria-pressed={on}
                onClick={() => setMoment(m)}
                className={`flex min-h-16 flex-col items-start rounded-xl border px-3 py-2.5 text-left lab-transition ${
                  on ? 'border-solar bg-surface shadow-sm' : 'border-hairline bg-paper'
                }`}
              >
                <span className="flex items-center gap-2 font-display font-bold">
                  <span
                    className={`grid h-6 w-6 place-items-center rounded-full text-xs ${ok ? 'bg-nominal text-white' : 'bg-hairline text-ink'}`}
                  >
                    {ok ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : i + 1}
                  </span>
                  {MOMENT_LABEL[m]}
                </span>
                <span className="mt-0.5 text-xs text-ink-muted">{MOMENT_HINT[m]}</span>
              </button>
            );
          })}
        </nav>

        <section className="mt-6 rounded-2xl border border-hairline bg-surface p-4 md:p-6" aria-label={MOMENT_LABEL[moment]}>
          {moment === 'entender' && (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
              <div className="space-y-5">
                {subject.objectives && <p className="text-[16px] leading-relaxed">{subject.objectives}</p>}
                {subject.units && (
                  <ol className="space-y-2">
                    {subject.units.map((u) => (
                      <li key={u.title} className="rounded-lg bg-paper px-3 py-2.5">
                        <span className="font-semibold">{u.title}</span>
                        <span className="block text-sm text-ink-muted">{u.detail}</span>
                      </li>
                    ))}
                  </ol>
                )}
                <p className="leading-relaxed text-ink-muted">{subject.theoryDeepDive}</p>
              </div>
              <div className="space-y-4">
                {subject.keyFormula && (
                  <div className="rounded-xl bg-ink p-4 text-white">
                    <p className="text-xs font-semibold text-amber-300">Fórmula central</p>
                    <p className="mt-1 font-mono text-[15px] leading-relaxed">{subject.keyFormula}</p>
                  </div>
                )}
                {subject.coreConcepts && (
                  <div>
                    <p className="text-sm font-semibold text-ink-muted">Conceptos clave</p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[15px]">
                      {subject.coreConcepts.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {enrichment && (
                  <>
                    <div className="rounded-xl border border-hairline p-4">
                      <p className="font-semibold">{enrichment.workedExample.title}</p>
                      <p className="mt-1 text-sm text-ink-muted">{enrichment.workedExample.scenario}</p>
                      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
                        {enrichment.workedExample.steps.map((st) => (
                          <li key={st}>{st}</li>
                        ))}
                      </ol>
                      <p className="mt-2 text-sm font-semibold text-solar-deep">{enrichment.workedExample.result}</p>
                    </div>
                    <p className="rounded-lg border-l-4 border-alert bg-red-50 px-3 py-2 text-sm text-red-900">
                      <strong>Error común.</strong> {enrichment.commonPitfall}
                    </p>
                    <p className="rounded-lg border-l-4 border-azure bg-sky-50 px-3 py-2 text-sm text-sky-900">
                      <strong>En San Juan.</strong> {enrichment.regionalNote}
                    </p>
                  </>
                )}
                {subject.resources.length > 0 && (
                  <ul className="space-y-1.5 text-sm">
                    {subject.resources.map((r) => (
                      <li key={r.label}>
                        {r.url ? (
                          <a href={r.url} target="_blank" rel="noreferrer" className="font-semibold text-azure underline">
                            {r.label}
                          </a>
                        ) : (
                          <span className="font-semibold">{r.label}</span>
                        )}
                        <span className="text-ink-muted"> · {r.detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {moment === 'practicar' && (
            <div className="space-y-5">
              <p className="text-[16px] leading-relaxed">{subject.practicalExperiment}</p>
              {subject.trialActivity && (
                <div className="rounded-xl bg-paper p-4">
                  <p className="font-semibold">Actividad guiada · {subject.trialActivity.totalMin} min</p>
                  <p className="mt-1 text-sm text-ink-muted">{subject.trialActivity.summary}</p>
                  <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
                    {subject.trialActivity.steps.map((st) => (
                      <li key={st.label}>
                        {st.label} <span className="text-ink-muted">({st.durationMin} min)</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {subject.labAnchor ? (
                <div>
                  <p className="mb-3 text-sm font-semibold text-ink-muted">
                    Cátedra: {LAB_TABS.find((t) => t.id === subject.labAnchor)?.label.replace(/^\d+\.\s*/, '')}
                  </p>
                  <div className="overflow-hidden rounded-xl border border-hairline">
                    <LabViewport activeLab={subject.labAnchor} />
                  </div>
                </div>
              ) : (
                <p className="text-sm text-ink-muted">Esta materia no tiene cátedra con motor: se practica con la actividad guiada.</p>
              )}
            </div>
          )}

          {moment === 'comprobar' && (
            <div className="space-y-6">
              {subject.selfCheckQuestions && subject.selfCheckQuestions.length > 0 && (
                <div>
                  <h2 className="font-display text-lg font-bold">Autodiagnóstico</h2>
                  <p className="text-sm text-ink-muted">Respondé en voz alta o por escrito. Si dudás, volvé a Entender.</p>
                  <ol className="mt-3 list-decimal space-y-1.5 pl-5">
                    {subject.selfCheckQuestions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ol>
                </div>
              )}
              {subject.labAnchor ? (
                <div>
                  <h2 className="font-display text-lg font-bold">Preguntas de la cátedra</h2>
                  <div className="mt-3">
                    <CampusQuiz
                      quizId={subject.id}
                      questions={CAMPUS_QUIZZES[subject.labAnchor]}
                      last={data.quiz[subject.id]}
                      onSave={(r) => actions.saveQuiz(subject.id, r)}
                    />
                  </div>
                </div>
              ) : (
                <p className="text-sm text-ink-muted">Sin banco de preguntas todavía: llega en la iteración 3 del plan.</p>
              )}
            </div>
          )}

          {moment === 'aplicar' && (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
              <div>
                {link ? (
                  <>
                    <p className="text-sm font-semibold text-solar-deep">
                      Integrador de {link.integrador.year}° año · {link.integrador.title}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold">{link.hito.title}</h2>
                    <p className="mt-2 leading-relaxed text-ink-muted">{link.hito.detail}</p>
                    <a
                      href={routeHref({ screen: 'integrador', param: String(link.integrador.year) })}
                      className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-azure underline"
                    >
                      Ver el integrador completo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </>
                ) : (
                  <p className="text-ink-muted">Esta materia no está ligada a un integrador.</p>
                )}
              </div>
              <label className="block">
                <span className="font-semibold">Tu aporte</span>
                <span className="block text-sm text-ink-muted">
                  Qué dato, cálculo o criterio de esta materia entra en el entregable. Escribilo como un párrafo del informe.
                </span>
                <textarea
                  id={`aporte-${subject.id}`}
                  value={data.aportes[subject.id] ?? ''}
                  onChange={(e) => actions.setAporte(subject.id, e.target.value)}
                  rows={8}
                  maxLength={4000}
                  className="mt-2 w-full rounded-lg border border-hairline bg-canvas p-3 text-[16px] leading-relaxed"
                />
              </label>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <button
              type="button"
              onClick={() => actions.toggleMoment(subject.id, moment)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-4 font-semibold ${
                done.includes(moment) ? 'border border-nominal text-nominal' : 'bg-solar text-ink'
              }`}
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              {done.includes(moment) ? `${MOMENT_LABEL[moment]}: hecho` : `Marcar ${MOMENT_LABEL[moment].toLowerCase()} como hecho`}
            </button>
            {nextInPath && (
              <button type="button" onClick={() => setMoment(nextInPath)} className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink-muted">
                Ir a {MOMENT_LABEL[nextInPath].toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>

        <nav aria-label="Otras materias del año" className="mt-6 flex flex-wrap justify-between gap-3">
          {prev ? (
            <a href={routeHref({ screen: 'materia', param: prev.id })} className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink-muted">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {prev.name}
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a href={routeHref({ screen: 'materia', param: next.id })} className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink-muted">
              {next.name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </nav>
      </div>
    </>
  );
}
