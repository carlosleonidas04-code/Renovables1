import { useMemo, useState } from 'react';
import { CheckSquare, FlaskConical, Square } from 'lucide-react';
import {
  CENT18_QUESTIONS,
  DIAGNOSTIC_QUESTIONS,
  LabAnchor,
  SEVEN_DAY_PLAN,
} from '../data/curriculumData';
import {
  calculateDecisionScore,
  DecisionCriterionScore,
} from '../utils/energyPhysics';

interface SevenDayPlanAndDecisionProps {
  completedDays: number[];
  onToggleDay: (day: number) => void;
  checkedQuestions: number[];
  onToggleQuestion: (index: number) => void;
  decisionScores: Record<string, number>;
  onUpdateDecisionScore: (id: string, score: number) => void;
  onOpenLab: (lab: LabAnchor) => void;
}

const CRITERIA_META: { id: string; label: string; weight: number; hint: string }[] = [
  {
    id: 'interest',
    label: 'Interés genuino en la materia (Días 2–6)',
    weight: 0.3,
    hint: '¿Sentiste curiosidad real resolviendo Ohm, FV, térmica y eólica?',
  },
  {
    id: 'jobs',
    label: 'Salida laboral en San Juan / remoto',
    weight: 0.25,
    hint: 'Parques solares, fábrica de Pocito, instaladores y BESS.',
  },
  {
    id: 'schedule',
    label: 'Compatibilidad con tu agenda actual',
    weight: 0.2,
    hint: 'Horarios presenciales del C.E.N.T. 18 vs proyectos y trabajo.',
  },
  {
    id: 'synergy',
    label: 'Sinergia con desarrollo local y social',
    weight: 0.15,
    hint: 'Articulación con vivienda eficiente, comunidades y DELocalSoy.AR.',
  },
  {
    id: 'cost',
    label: 'Costo de oportunidad (3 años)',
    weight: 0.1,
    hint: 'Inversión de tiempo compensada por gratuidad y título oficial.',
  },
];

export function SevenDayPlanAndDecision({
  completedDays,
  onToggleDay,
  checkedQuestions,
  onToggleQuestion,
  decisionScores,
  onUpdateDecisionScore,
  onOpenLab,
}: SevenDayPlanAndDecisionProps) {
  // Day 1 diagnostic state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showDiagResults, setShowDiagResults] = useState(false);

  const diagScore = useMemo(() => {
    let correct = 0;
    DIAGNOSTIC_QUESTIONS.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct += 1;
    });
    return correct;
  }, [answers]);

  const decisionSummary = useMemo(() => {
    const payload: DecisionCriterionScore[] = CRITERIA_META.map((c) => ({
      id: c.id,
      weight: c.weight,
      score: decisionScores[c.id] ?? 4,
    }));
    return calculateDecisionScore(payload);
  }, [decisionScores]);

  return (
    <section
      id="itinerario"
      className="border-b border-slate-200 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Del 3 al 9 de diciembre · 1,5 a 2 horas diarias
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Plan Experimental de Decisión en 7 Días
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              Probar la carrera en la práctica antes de inscribirte. Completá cada jornada, medí tu
              base en el diagnóstico del Día 1 y cerrá con la matriz ponderada el Día 7.
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
            Días completados: {completedDays.length} / 7
          </span>
        </div>

        {/* 7-Day Track */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SEVEN_DAY_PLAN.map((item) => {
            const isDone = completedDays.includes(item.day);
            const isFinalDay = item.day === 7;
            return (
              <div
                key={item.day}
                className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                  isFinalDay ? 'sm:col-span-2 lg:col-span-2' : ''
                } ${
                  isDone
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-slate-500 tabular-nums">
                      Día {item.day} · {item.dateLabel}
                    </span>
                    <button
                      type="button"
                      aria-label={`Marcar Día ${item.day} como ${isDone ? 'pendiente' : 'completado'}`}
                      onClick={() => onToggleDay(item.day)}
                      className="text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      {isDone ? (
                        <CheckSquare className="h-4 w-4 text-emerald-700" />
                      ) : (
                        <Square className="h-4 w-4 text-slate-400" />
                      )}
                    </button>
                  </div>

                  <h3 className="mt-2 font-display text-sm font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">{item.focus}</p>

                  <ul className="mt-3 space-y-1.5 text-[11.5px] leading-snug text-slate-700">
                    {item.tasks.map((t) => (
                      <li key={t}>· {t}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 border-t border-slate-200/80 pt-3">
                  <p className="text-[11px] text-slate-500">
                    <strong className="text-slate-700">Entregable:</strong> {item.deliverable}
                  </p>
                  {item.recommendedLab && (
                    <button
                      type="button"
                      onClick={() => onOpenLab(item.recommendedLab!)}
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 hover:text-amber-800 cursor-pointer"
                    >
                      <FlaskConical className="h-3 w-3" />
                      Ir al laboratorio
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Lower Split: Day 1 Diagnostic (6 cols) + Weighted Decision Matrix & CENT 18 Questions (6 cols) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Day 1 Diagnostic Quiz */}
          <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Test Diagnóstico Día 1: Álgebra y Unidades
                </h3>
                <p className="text-xs text-slate-600">
                  5 preguntas rápidas para medir tu punto de partida antes de Matemática Aplicada.
                </p>
              </div>
              {showDiagResults && (
                <span className="font-mono text-xs font-bold text-amber-700 tabular-nums">
                  Resultado: {diagScore} / {DIAGNOSTIC_QUESTIONS.length}
                </span>
              )}
            </div>

            <div className="mt-5 space-y-4">
              {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
                const chosen = answers[q.id];
                return (
                  <fieldset
                    key={q.id}
                    className="rounded-lg border border-slate-200 bg-white p-4"
                  >
                    <legend className="text-xs font-semibold text-slate-500">
                      {idx + 1}. {q.topic}
                    </legend>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-slate-900">
                      {q.prompt}
                    </p>
                    <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = chosen === optIdx;
                        const isCorrect = q.correctIndex === optIdx;
                        let styleClass =
                          'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100';
                        if (showDiagResults) {
                          if (isCorrect) {
                            styleClass =
                              'border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold';
                          } else if (isPicked && !isCorrect) {
                            styleClass =
                              'border-rose-400 bg-rose-50 text-rose-900';
                          }
                        } else if (isPicked) {
                          styleClass =
                            'border-amber-600 bg-amber-50 text-slate-900 font-semibold';
                        }

                        return (
                          <label
                            key={opt}
                            className={`flex items-center gap-2 rounded-md border px-3 py-2 text-xs cursor-pointer transition-colors ${styleClass}`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              checked={isPicked}
                              onChange={() => {
                                setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                                setShowDiagResults(false);
                              }}
                              className="accent-amber-600"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                    {showDiagResults && (
                      <p className="mt-2 text-[11.5px] leading-relaxed text-slate-600">
                        {q.explanation}
                      </p>
                    )}
                  </fieldset>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowDiagResults(true)}
                className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Evaluar diagnóstico
              </button>
              {showDiagResults && (
                <p className="text-xs text-slate-700">
                  {diagScore >= 4
                    ? '● Base sólida: listo para Matemática y Electrotecnia.'
                    : '▲ Conviene repasar Khan Academy (álgebra lineal) antes de marzo.'}
                </p>
              )}
            </div>
          </div>

          {/* Right: Weighted Decision Matrix + 6 Questions for CENT 18 */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Matriz de Decisión Ponderada (Día 7)
                  </h3>
                  <p className="text-xs text-slate-600">
                    Puntuá de 1 a 5 cada criterio según tu experiencia real de la semana.
                  </p>
                </div>
                <div className="text-right">
                  <span className="block font-mono text-2xl font-bold text-amber-700 tabular-nums">
                    {decisionSummary.weightedScore.toFixed(2)} / 5.00
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                    Compatibilidad: {decisionSummary.percentage}%
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {CRITERIA_META.map((crit) => {
                  const val = decisionScores[crit.id] ?? 4;
                  return (
                    <div
                      key={crit.id}
                      className="rounded-lg border border-slate-200 bg-white p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`crit-${crit.id}`}
                          className="text-xs font-semibold text-slate-900"
                        >
                          {crit.label}
                        </label>
                        <span className="font-mono text-xs font-bold text-slate-700 tabular-nums">
                          Peso {Math.round(crit.weight * 100)}% · Puntaje: {val}/5
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-500">{crit.hint}</p>
                      <input
                        id={`crit-${crit.id}`}
                        type="range"
                        min={1}
                        max={5}
                        step={1}
                        value={val}
                        onChange={(e) =>
                          onUpdateDecisionScore(crit.id, Number(e.target.value))
                        }
                        className="mt-2 w-full accent-amber-600 cursor-pointer"
                      />
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4">
                <p className="text-xs font-bold text-slate-900">
                  {decisionSummary.verdictTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {decisionSummary.verdictDetail}
                </p>
              </div>
            </div>

            {/* 6 Questions for CENT 18 */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Guía de Entrevista al C.E.N.T. 18 (Antes de inscribirte)
                </h3>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {checkedQuestions.length}/6
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {CENT18_QUESTIONS.map((q, idx) => {
                  const checked = checkedQuestions.includes(idx);
                  return (
                    <li key={q}>
                      <button
                        type="button"
                        onClick={() => onToggleQuestion(idx)}
                        className="flex w-full items-start gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-left text-xs text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        {checked ? (
                          <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                        ) : (
                          <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                        )}
                        <span className={checked ? 'line-through text-slate-400' : ''}>
                          {idx + 1}. {q}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
