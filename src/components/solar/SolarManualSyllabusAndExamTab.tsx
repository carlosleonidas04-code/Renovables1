import { useEffect, useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import {
  SOLAR_MANUAL_CHAPTERS,
  SOLAR_MANUAL_QUIZ,
  SOLAR_WORKED_CASES,
} from '../../data/solarManualBookData';

const SOLAR_CHECKLIST_KEY = 'cent18_edita_solar_chapters_done';

export function SolarManualSyllabusAndExamTab() {
  const [subView, setSubView] = useState<'chapters' | 'problems' | 'quiz'>('chapters');
  const [activeChapterId, setActiveChapterId] = useState<string>(SOLAR_MANUAL_CHAPTERS[0].id);
  const [activeProblemId, setActiveProblemId] = useState<string>(SOLAR_WORKED_CASES[0].id);

  const [completedChapters, setCompletedChapters] = useState<Record<string, boolean>>(() => {
    try {
      const raw = window.localStorage.getItem(SOLAR_CHECKLIST_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    try {
      window.localStorage.setItem(SOLAR_CHECKLIST_KEY, JSON.stringify(completedChapters));
    } catch {
      // ignore storage errors
    }
  }, [completedChapters]);

  const activeChapter =
    SOLAR_MANUAL_CHAPTERS.find((c) => c.id === activeChapterId) ?? SOLAR_MANUAL_CHAPTERS[0];
  const activeProblem =
    SOLAR_WORKED_CASES.find((p) => p.id === activeProblemId) ?? SOLAR_WORKED_CASES[0];

  const doneCount = SOLAR_MANUAL_CHAPTERS.filter((c) => completedChapters[c.id]).length;
  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = SOLAR_MANUAL_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-5">
      {/* Sub-navigation bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Programa, casos resueltos y examen del Manual Solar Fotovoltaica"
          className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-100 p-1"
        >
          {(
            [
              {
                id: 'chapters',
                label: `Manual Edita (${doneCount}/${SOLAR_MANUAL_CHAPTERS.length})`,
              },
              { id: 'problems', label: `${SOLAR_WORKED_CASES.length} Casos Resueltos` },
              {
                id: 'quiz',
                label: `Examen de Dominio (${correctCount}/${SOLAR_MANUAL_QUIZ.length})`,
              },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={subView === t.id}
              onClick={() => setSubView(t.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                subView === t.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Bloques 1–4 (154 pp.) · Progreso guardado automáticamente
        </span>
      </div>

      {/* VIEW 1: 7 Manual Chapters */}
      {subView === 'chapters' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-2">
            {SOLAR_MANUAL_CHAPTERS.map((chap) => {
              const isSelected = chap.id === activeChapter.id;
              const isDone = Boolean(completedChapters[chap.id]);
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => setActiveChapterId(chap.id)}
                  className={`w-full flex items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-amber-600 bg-white ring-1 ring-amber-600'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-slate-500">
                      {chap.code} · {chap.pages}
                    </p>
                    <h4 className="mt-0.5 font-display text-sm font-bold text-slate-900">
                      {chap.title}
                    </h4>
                  </div>
                  <span
                    className={`mt-0.5 shrink-0 font-mono text-[11px] font-semibold ${
                      isDone ? 'text-emerald-700' : 'text-slate-400'
                    }`}
                  >
                    {isDone ? '● Visto' : '○ Pendiente'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="font-mono text-xs text-sky-700 font-semibold">
                  {activeChapter.code} · {activeChapter.pages}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                  {activeChapter.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {activeChapter.focusSummary}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setCompletedChapters((prev) => ({
                    ...prev,
                    [activeChapter.id]: !prev[activeChapter.id],
                  }))
                }
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  completedChapters[activeChapter.id]
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {completedChapters[activeChapter.id] ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <Circle className="h-3.5 w-3.5" />
                )}
                {completedChapters[activeChapter.id] ? 'Dominado' : 'Marcar dominado'}
              </button>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <h4 className="text-xs font-bold text-slate-900">Intuición de Ingeniería</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                {activeChapter.coreIntuition}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-900">Fórmulas y Criterios Clave</h4>
              <div className="mt-2 space-y-2">
                {activeChapter.formulas.map((f) => (
                  <div
                    key={f.symbol}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold text-amber-800">
                        {f.symbol}
                      </span>
                      <code className="font-mono text-xs font-semibold text-slate-900">
                        {f.formula}
                      </code>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{f.meaning}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs">
                <p className="font-mono text-[10px] font-bold text-emerald-800">
                  ● APLICACIÓN EN SAN JUAN / CUYO
                </p>
                <p className="mt-1 leading-relaxed text-emerald-950">
                  {activeChapter.renewableLink}
                </p>
              </div>
              <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3 text-xs">
                <p className="font-mono text-[10px] font-bold text-rose-800">
                  ▲ ERROR CLÁSICO / SEGURIDAD
                </p>
                <p className="mt-1 leading-relaxed text-rose-950">
                  {activeChapter.safetyOrDesignTrap}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-900">Competencias del Bloque</h4>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                {activeChapter.checklistTopics.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="font-mono text-sky-700">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: 6 Worked Engineering Cases */}
      {subView === 'problems' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-2">
            {SOLAR_WORKED_CASES.map((prob) => (
              <button
                key={prob.id}
                type="button"
                onClick={() => setActiveProblemId(prob.id)}
                className={`w-full rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                  prob.id === activeProblem.id
                    ? 'border-sky-600 bg-white ring-1 ring-sky-600'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <p className="font-mono text-[11px] font-semibold text-sky-700">
                  {prob.manualRef}
                </p>
                <h4 className="mt-0.5 font-display text-sm font-bold text-slate-900">
                  {prob.title}
                </h4>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <span className="font-mono text-xs font-semibold text-sky-700">
                {activeProblem.manualRef} · Manual Solar FV Edita
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                {activeProblem.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                {activeProblem.statement}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {activeProblem.givenData.map((d) => (
                <div
                  key={d}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-[11px] font-semibold text-slate-800"
                >
                  {d}
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-900">Resolución Paso a Paso</h4>
              <ol className="mt-2 space-y-2 text-xs leading-relaxed text-slate-700">
                {activeProblem.solutionSteps.map((st, idx) => (
                  <li
                    key={st}
                    className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50 p-2.5"
                  >
                    <span className="font-mono font-bold text-sky-700 tabular-nums">
                      {idx + 1}.
                    </span>
                    <span>{st}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-xs">
              <p className="font-mono text-[10px] font-bold text-emerald-800">
                ● RESULTADO VERIFICADO
              </p>
              <p className="mt-1 font-semibold text-emerald-950">{activeProblem.finalResult}</p>
            </div>

            <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-xs">
              <p className="font-mono text-[10px] font-bold text-amber-800">
                CRITERIO DE CAMPO
              </p>
              <p className="mt-1 text-amber-950">{activeProblem.engineeringLesson}</p>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: 10-Question Interactive Mastery Exam */}
      {subView === 'quiz' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Autoevaluación Integral de Energía Solar FV (Bloques 1–4)
              </h3>
              <p className="text-xs text-slate-600">
                Respondé las 10 preguntas técnicas para validar tu dominio del manual completo.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                Puntaje: {correctCount} / {SOLAR_MANUAL_QUIZ.length} ({answeredCount} respondidas)
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => setQuizAnswers({})}
                  className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Reiniciar
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {SOLAR_MANUAL_QUIZ.map((q, qIdx) => {
              const chosen = quizAnswers[q.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>Pregunta {qIdx + 1}</span>
                    <span>{q.sectionRef}</span>
                  </div>
                  <p className="text-xs font-bold leading-relaxed text-slate-900">{q.question}</p>

                  <div className="space-y-1.5">
                    {q.options.map((opt, optIdx) => {
                      const selectedThis = chosen === optIdx;
                      const showCorrect = isAnswered && optIdx === q.correctIndex;
                      const showWrong = isAnswered && selectedThis && optIdx !== q.correctIndex;

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`w-full rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                            showCorrect
                              ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-950'
                              : showWrong
                              ? 'border-rose-400 bg-rose-50 text-rose-950'
                              : selectedThis
                              ? 'border-amber-600 bg-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <p
                      className={`text-[11px] leading-relaxed font-medium ${
                        isCorrect ? 'text-emerald-800' : 'text-rose-800'
                      }`}
                    >
                      {isCorrect ? '● Correcto: ' : '✖ Revisá el fundamento: '}
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
