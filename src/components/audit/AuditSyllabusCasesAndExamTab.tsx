import { useEffect, useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import {
  AVIARIA_AUDIT_ACTIONS,
  LIGHTING_AREA_GUIDE,
  PF_EQUIPMENT_TABLE,
  URE_AUDIT_SYLLABUS,
  URE_MASTERY_QUIZ,
  URE_WORKED_PROBLEMS,
} from '../../data/energyAuditBookData';

const URE_CHECKLIST_KEY = 'cent18_ure_audit_modules_done';

export function AuditSyllabusCasesAndExamTab() {
  const [subView, setSubView] = useState<'syllabus' | 'cases' | 'problems' | 'quiz'>(
    'syllabus'
  );
  const [activeBlockId, setActiveBlockId] = useState<string>(
    URE_AUDIT_SYLLABUS[0].id
  );
  const [activeProblemId, setActiveProblemId] = useState<string>(
    URE_WORKED_PROBLEMS[0].id
  );

  const [completedBlocks, setCompletedBlocks] = useState<Record<string, boolean>>(
    () => {
      try {
        const raw = window.localStorage.getItem(URE_CHECKLIST_KEY);
        return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
      } catch {
        return {};
      }
    }
  );

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    try {
      window.localStorage.setItem(
        URE_CHECKLIST_KEY,
        JSON.stringify(completedBlocks)
      );
    } catch {
      // ignore storage errors
    }
  }, [completedBlocks]);

  const activeBlock =
    URE_AUDIT_SYLLABUS.find((b) => b.id === activeBlockId) ??
    URE_AUDIT_SYLLABUS[0];
  const activeProblem =
    URE_WORKED_PROBLEMS.find((p) => p.id === activeProblemId) ??
    URE_WORKED_PROBLEMS[0];

  const doneCount = URE_AUDIT_SYLLABUS.filter((b) => completedBlocks[b.id]).length;
  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = URE_MASTERY_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-5">
      {/* Sub-navigation bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 xl:flex-row xl:items-center xl:justify-between">
        <div
          role="tablist"
          aria-label="Programa, caso AVIARIA, problemas y examen de Auditorías y URE"
          className="flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
        >
          {(
            [
              {
                id: 'syllabus',
                label: `Programa Integrado (${doneCount}/${URE_AUDIT_SYLLABUS.length})`,
              },
              { id: 'cases', label: 'Auditoría AVIARIA y Tablas' },
              {
                id: 'problems',
                label: `${URE_WORKED_PROBLEMS.length} Problemas Resueltos`,
              },
              {
                id: 'quiz',
                label: `Examen de Dominio (${correctCount}/${URE_MASTERY_QUIZ.length})`,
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
          ANDI/BCIE 80 pp. + MINEM 75 pp.
        </span>
      </div>

      {/* VIEW 1: 5 Integrated Syllabus Modules */}
      {subView === 'syllabus' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-2">
            {URE_AUDIT_SYLLABUS.map((blk) => {
              const isSelected = blk.id === activeBlock.id;
              const isDone = Boolean(completedBlocks[blk.id]);
              return (
                <button
                  key={blk.id}
                  type="button"
                  onClick={() => setActiveBlockId(blk.id)}
                  className={`w-full flex items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-emerald-700 bg-white ring-1 ring-emerald-700'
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
                    className={`mt-0.5 shrink-0 ${
                      isDone ? 'text-emerald-700' : 'text-slate-300'
                    }`}
                    aria-label={isDone ? 'Módulo completado' : 'Pendiente'}
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Circle className="h-4 w-4" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] font-semibold text-emerald-700">
                  {activeBlock.code} · {activeBlock.pages}
                </p>
                <h4 className="mt-0.5 font-display text-lg font-bold text-slate-900">
                  {activeBlock.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() =>
                  setCompletedBlocks((prev) => ({
                    ...prev,
                    [activeBlock.id]: !prev[activeBlock.id],
                  }))
                }
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  completedBlocks[activeBlock.id]
                    ? 'bg-emerald-700 text-white'
                    : 'border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                }`}
              >
                {completedBlocks[activeBlock.id] ? 'Completado ✓' : 'Marcar Dominado'}
              </button>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              {activeBlock.focusSummary}
            </p>

            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-950">
              <strong>Intuición clave:</strong> {activeBlock.coreIntuition}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {activeBlock.formulas.map((f) => (
                <div
                  key={f.symbol}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-3"
                >
                  <span className="block text-[11px] font-semibold text-slate-500">
                    {f.symbol}
                  </span>
                  <code className="mt-1 block font-mono text-xs font-bold text-slate-900">
                    {f.formula}
                  </code>
                  <p className="mt-1 text-[11px] text-slate-600">{f.meaning}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs">
              <p className="rounded-lg border border-sky-200 bg-sky-50 p-3 text-sky-950">
                <strong>Aplicación San Juan / Argentina:</strong> {activeBlock.cuyoContext}
              </p>
              <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-950">
                <strong>Error frecuente a evitar:</strong> {activeBlock.fieldTrap}
              </p>
            </div>

            <div>
              <h5 className="text-xs font-bold text-slate-900">
                Contenidos evaluados en este módulo
              </h5>
              <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                {activeBlock.topics.map((t) => (
                  <li key={t}>• {t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: AVIARIA Real Audit + Lighting Tabla 1 + PF Tabla 5 */}
      {subView === 'cases' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="font-mono text-[11px] font-semibold text-emerald-700">
              ANDI CAP. IV (PP. 63–65) · AUDITORÍA REAL AVÍCOLA RÍO AMARILLO (AVIARIA)
            </p>
            <h4 className="mt-0.5 font-display text-base font-bold text-slate-900">
              Caso Real Completo: Planta de 44,8 → 100 MWh/año (96% Galpones / 85% Ventilación)
            </h4>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-mono text-[10.5px]">
                    <th className="py-2 pr-3">Medida Auditada</th>
                    <th className="py-2 px-2">Tipo</th>
                    <th className="py-2 px-2">CAPEX (US$)</th>
                    <th className="py-2 px-2">Ahorro/año</th>
                    <th className="py-2 px-2">Mitigación tCO₂e/a</th>
                    <th className="py-2 pl-2">Payback y Prioridad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {AVIARIA_AUDIT_ACTIONS.map((row) => (
                    <tr key={row.measure} className="hover:bg-slate-50">
                      <td className="py-2.5 pr-3 font-semibold text-slate-900">
                        {row.measure}
                      </td>
                      <td className="py-2.5 px-2 font-mono text-[11px] text-slate-600">
                        {row.category}
                      </td>
                      <td className="py-2.5 px-2 font-mono tabular-nums">
                        US$ {row.capexUsd.toLocaleString('es-AR')}
                      </td>
                      <td className="py-2.5 px-2 font-mono font-bold text-emerald-700 tabular-nums">
                        {row.annualSavingsUsd > 0
                          ? `US$ ${row.annualSavingsUsd.toLocaleString('es-AR')}`
                          : '—'}
                      </td>
                      <td className="py-2.5 px-2 font-mono tabular-nums">
                        {row.co2ReductionTonsYr > 0 ? `${row.co2ReductionTonsYr} t` : '—'}
                      </td>
                      <td className="py-2.5 pl-2 font-mono text-[11px] font-semibold text-slate-800">
                        {row.paybackYears} · {row.auditPriority}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="font-mono text-[11px] font-semibold text-amber-700">
                ANDI TABLA 1 (PP. 29–30) · RECOMENDACIONES DE ILUMINACIÓN
              </p>
              <div className="mt-3 space-y-2.5">
                {LIGHTING_AREA_GUIDE.map((l) => (
                  <div
                    key={l.area}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs"
                  >
                    <div className="flex justify-between gap-2">
                      <strong className="text-slate-900">{l.area}</strong>
                      <span className="font-mono font-bold text-emerald-700 shrink-0">
                        {l.typicalPayback}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-600">{l.recommendation}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="font-mono text-[11px] font-semibold text-sky-700">
                ANDI TABLA 5 (PP. 55–56) · FACTOR DE POTENCIA POR EQUIPO
              </p>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-mono text-[10.5px]">
                      <th className="py-1.5 pr-2">Equipo / Carga</th>
                      <th className="py-1.5 px-2">cos φ típico</th>
                      <th className="py-1.5 pl-2">Criterio de auditoría</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {PF_EQUIPMENT_TABLE.map((eq) => (
                      <tr key={eq.equipment}>
                        <td className="py-2 pr-2 font-semibold text-slate-900">
                          {eq.equipment}
                        </td>
                        <td className="py-2 px-2 font-mono font-bold text-amber-700 whitespace-nowrap">
                          {eq.cosPhiRange}
                        </td>
                        <td className="py-2 pl-2 text-slate-600">{eq.remark}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: 6 Worked Problems */}
      {subView === 'problems' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-2">
            {URE_WORKED_PROBLEMS.map((prob) => (
              <button
                key={prob.id}
                type="button"
                onClick={() => setActiveProblemId(prob.id)}
                className={`w-full rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                  activeProblem.id === prob.id
                    ? 'border-emerald-700 bg-white ring-1 ring-emerald-700'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <p className="font-mono text-[10.5px] font-semibold text-slate-500">
                  {prob.source}
                </p>
                <h4 className="mt-0.5 font-display text-sm font-bold text-slate-900">
                  {prob.title}
                </h4>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div>
              <p className="font-mono text-[11px] font-semibold text-emerald-700">
                {activeProblem.source}
              </p>
              <h4 className="mt-0.5 font-display text-lg font-bold text-slate-900">
                {activeProblem.title}
              </h4>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-800">
              <strong>Enunciado:</strong> {activeProblem.given}
            </div>

            <div className="rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2.5">
              <span className="block font-mono text-[10.5px] font-semibold text-sky-800">
                Ecuación aplicada
              </span>
              <code className="font-mono text-xs font-bold text-slate-900">
                {activeProblem.formula}
              </code>
            </div>

            <ol className="space-y-2 text-xs text-slate-700">
              {activeProblem.steps.map((step, i) => (
                <li
                  key={step}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2"
                >
                  <span className="font-mono font-bold text-slate-900">
                    Paso {i + 1}:
                  </span>{' '}
                  {step}
                </li>
              ))}
            </ol>

            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-950">
              <strong>Resultado verificado:</strong> {activeProblem.finalAnswer}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 4: 10-Question Mastery Exam */}
      {subView === 'quiz' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4 text-xs">
            <span>
              Respondidas:{' '}
              <strong className="font-mono tabular-nums">
                {answeredCount}/{URE_MASTERY_QUIZ.length}
              </strong>{' '}
              · Correctas:{' '}
              <strong className="font-mono text-emerald-700 tabular-nums">
                {correctCount}/{URE_MASTERY_QUIZ.length}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
            >
              Reiniciar Examen
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {URE_MASTERY_QUIZ.map((q, idx) => {
              const selected = quizAnswers[q.id];
              const isAnswered = selected !== undefined;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 space-y-3"
                >
                  <div>
                    <span className="font-mono text-[10.5px] font-semibold text-emerald-700">
                      P{idx + 1} · {q.topic}
                    </span>
                    <p className="mt-1 text-xs font-bold text-slate-900 leading-relaxed">
                      {q.prompt}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    {q.options.map((opt, optIdx) => {
                      const isThisSelected = selected === optIdx;
                      const isRight = optIdx === q.correctIndex;
                      let btnStyle =
                        'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300';
                      if (isAnswered) {
                        if (isRight) {
                          btnStyle =
                            'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                        } else if (isThisSelected) {
                          btnStyle =
                            'border-rose-400 bg-rose-50 text-rose-900 font-semibold';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`w-full rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-700">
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
