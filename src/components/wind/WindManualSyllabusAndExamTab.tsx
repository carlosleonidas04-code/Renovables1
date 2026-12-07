import { useEffect, useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import {
  ARGENTINE_WIND_MANUFACTURERS,
  CONVERSION_EFFICIENCY_TABLE,
  WIND_FIELD_CASES,
  WIND_MASTERY_QUIZ,
  WIND_SYLLABUS_BLOCKS,
  WIND_WORKED_PROBLEMS,
} from '../../data/windManualBookData';

const WIND_CHECKLIST_KEY = 'cent18_wind_modules_done';

export function WindManualSyllabusAndExamTab() {
  const [subView, setSubView] = useState<'syllabus' | 'cases' | 'problems' | 'quiz'>('syllabus');
  const [activeBlockId, setActiveBlockId] = useState<string>(WIND_SYLLABUS_BLOCKS[0].id);
  const [activeProblemId, setActiveProblemId] = useState<string>(WIND_WORKED_PROBLEMS[0].id);

  const [completedBlocks, setCompletedBlocks] = useState<Record<string, boolean>>(() => {
    try {
      const raw = window.localStorage.getItem(WIND_CHECKLIST_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    try {
      window.localStorage.setItem(WIND_CHECKLIST_KEY, JSON.stringify(completedBlocks));
    } catch {
      // ignore storage errors
    }
  }, [completedBlocks]);

  const activeBlock =
    WIND_SYLLABUS_BLOCKS.find((b) => b.id === activeBlockId) ?? WIND_SYLLABUS_BLOCKS[0];
  const activeProblem =
    WIND_WORKED_PROBLEMS.find((p) => p.id === activeProblemId) ?? WIND_WORKED_PROBLEMS[0];

  const doneCount = WIND_SYLLABUS_BLOCKS.filter((b) => completedBlocks[b.id]).length;
  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = WIND_MASTERY_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-5">
      {/* Sub-navigation bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 xl:flex-row xl:items-center xl:justify-between">
        <div
          role="tablist"
          aria-label="Programa, casos reales argentinos, problemas y examen de Energía Eólica"
          className="flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
        >
          {(
            [
              {
                id: 'syllabus',
                label: `Programa BUN-CA + INTI (${doneCount}/${WIND_SYLLABUS_BLOCKS.length})`,
              },
              { id: 'cases', label: '5 Casos Reales y 15 Fabricantes' },
              { id: 'problems', label: `${WIND_WORKED_PROBLEMS.length} Problemas Resueltos` },
              {
                id: 'quiz',
                label: `Examen de Dominio (${correctCount}/${WIND_MASTERY_QUIZ.length})`,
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

        <span className="shrink-0 font-mono text-xs text-slate-500 tabular-nums">
          BUN-CA 48 pp. + INTI 28 pp.
        </span>
      </div>

      {/* VIEW 1: 5 Integrated Wind Modules */}
      {subView === 'syllabus' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-2">
            {WIND_SYLLABUS_BLOCKS.map((blk) => {
              const isSelected = blk.id === activeBlock.id;
              const isDone = Boolean(completedBlocks[blk.id]);
              return (
                <button
                  key={blk.id}
                  type="button"
                  onClick={() => setActiveBlockId(blk.id)}
                  className={`w-full flex items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-sky-600 bg-white ring-1 ring-sky-600'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div>
                    <p className="font-mono text-[11px] font-semibold text-slate-500">
                      {blk.code} · {blk.sourceLabel}
                    </p>
                    <h4 className="mt-0.5 font-display text-sm font-bold text-slate-900">
                      {blk.title}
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
                <span className="font-mono text-xs font-semibold text-sky-700">
                  {activeBlock.code} · {activeBlock.pages}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                  {activeBlock.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {activeBlock.focusSummary}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setCompletedBlocks((prev) => ({
                    ...prev,
                    [activeBlock.id]: !prev[activeBlock.id],
                  }))
                }
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  completedBlocks[activeBlock.id]
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {completedBlocks[activeBlock.id] ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <Circle className="h-3.5 w-3.5" />
                )}
                {completedBlocks[activeBlock.id] ? 'Dominado' : 'Marcar dominado'}
              </button>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <h4 className="text-xs font-bold text-slate-900">Intuición de Ingeniería</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                {activeBlock.coreIntuition}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-900">Ecuaciones y Parámetros Clave</h4>
              <div className="mt-2 space-y-2">
                {activeBlock.formulas.map((f) => (
                  <div
                    key={f.symbol}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold text-sky-800">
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
                  ● APLICACIÓN EN CUYO / ARGENTINA
                </p>
                <p className="mt-1 leading-relaxed text-emerald-950">
                  {activeBlock.cuyoContext}
                </p>
              </div>
              <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3 text-xs">
                <p className="font-mono text-[10px] font-bold text-rose-800">
                  ▲ ERROR CLÁSICO EN CAMPO
                </p>
                <p className="mt-1 leading-relaxed text-rose-950">
                  {activeBlock.fieldTrap}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-900">Competencias del Bloque</h4>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                {activeBlock.topics.map((item) => (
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

      {/* VIEW 2: Argentine Field Cases, Conversion Efficiencies & 15 Manufacturers */}
      {subView === 'cases' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h3 className="font-display text-base font-bold text-slate-900">
              Experiencias Reales en Argentina, Cuyo y Centroamérica (INTI Cap. 5 &amp; BUN-CA)
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {WIND_FIELD_CASES.map((c) => (
                <div
                  key={c.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-sky-800">
                    <span className="font-bold">{c.location}</span>
                    <span className="text-slate-500">{c.sourceDoc}</span>
                  </div>
                  <h4 className="font-display text-sm font-bold text-slate-900">{c.equipment}</h4>
                  <p className="text-xs font-medium text-slate-700">
                    {c.provinceOrCountry} · {c.application}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600">{c.keyTakeaway}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Conversion Efficiency Benchmarks (BUN-CA Anexo 3) */}
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 overflow-x-auto">
              <h3 className="font-display text-base font-bold text-slate-900">
                Eficiencia Comparada de Conversión (BUN-CA Anexo 3, p. 37)
              </h3>
              <table className="mt-3 w-full min-w-[420px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3 font-semibold">Proceso / Tecnología</th>
                    <th className="py-2 pr-3 font-semibold">Rendimiento</th>
                    <th className="py-2 font-semibold">Referencia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {CONVERSION_EFFICIENCY_TABLE.map((row) => (
                    <tr key={row.process}>
                      <td className="py-2 pr-3 font-medium text-slate-900">{row.process}</td>
                      <td className="py-2 pr-3 font-mono font-bold text-sky-700 tabular-nums">
                        {row.range}
                      </td>
                      <td className="py-2 text-slate-600">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 15 Argentine Manufacturers (INTI Cap. 6, p. 26) */}
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 overflow-x-auto">
              <h3 className="font-display text-base font-bold text-slate-900">
                15 Fabricantes y Desarrolladores Argentinos Relevados por INTI (p. 26)
              </h3>
              <table className="mt-3 w-full min-w-[420px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3 font-semibold">Empresa / Marca</th>
                    <th className="py-2 pr-3 font-semibold">Origen</th>
                    <th className="py-2 font-semibold">Especialidad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {ARGENTINE_WIND_MANUFACTURERS.map((m) => (
                    <tr key={m.name}>
                      <td className="py-1.5 pr-3 font-semibold text-slate-900">{m.name}</td>
                      <td className="py-1.5 pr-3 text-slate-600">{m.province}</td>
                      <td className="py-1.5 text-slate-700">{m.specialty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: 6 Worked Problems */}
      {subView === 'problems' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-2">
            {WIND_WORKED_PROBLEMS.map((prob) => (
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
                {activeProblem.manualRef}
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
              <p className="font-mono text-[10px] font-bold text-amber-800">CRITERIO DE CAMPO</p>
              <p className="mt-1 text-amber-950">{activeProblem.engineeringLesson}</p>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 4: 10-Question Interactive Mastery Exam */}
      {subView === 'quiz' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Autoevaluación Integral de Energía Eólica (BUN-CA + INTI)
              </h3>
              <p className="text-xs text-slate-600">
                Validá tu dominio sobre recurso cúbico, turbulencia 2H×20H, Rayleigh, BOS e impacto hídrico.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                Puntaje: {correctCount} / {WIND_MASTERY_QUIZ.length} ({answeredCount} respondidas)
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
            {WIND_MASTERY_QUIZ.map((q, qIdx) => {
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
                              ? 'border-sky-600 bg-white'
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
