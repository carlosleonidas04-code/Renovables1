import { useEffect, useState } from 'react';
import { CheckCircle2, Circle, HelpCircle } from 'lucide-react';
import {
  DRAWING_MASTERY_QUIZ,
  DRAWING_SYLLABUS,
  DRAWING_WORKED_PROBLEMS,
  IRAM_DELTA_MATRIX,
  RENEWABLE_DRAFTING_DOSSIERS,
} from '../../data/technicalDrawingBookData';

const STORAGE_KEY = 'cent18-drawing-completed-modules';

export function DrawingCompendiumExamTrack() {
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [deltaFilter, setDeltaFilter] = useState<string>('all');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<boolean>(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  const toggleModule = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredDelta =
    deltaFilter === 'all'
      ? IRAM_DELTA_MATRIX
      : IRAM_DELTA_MATRIX.filter((r) => r.impactLevel === deltaFilter);

  const quizScore = DRAWING_MASTERY_QUIZ.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <div className="space-y-6">
      {/* 1. COMPENDIO DE 6 MÓDULOS + PROGRESO */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <span className="inline-block rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-800">
              PROGRAMA NORMATIVO COMPLETO (ED. XXVII + ED. XXXI 2009)
            </span>
            <h4 className="mt-1.5 font-display text-base font-bold text-slate-900">
              Compendio Teórico en 6 Módulos Reglamentarios y Reglas de Taller
            </h4>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-bold text-slate-900 tabular-nums">
            Avance: {completedIds.length} / {DRAWING_SYLLABUS.length} módulos dominados
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {DRAWING_SYLLABUS.map((mod) => {
            const done = completedIds.includes(mod.id);
            return (
              <div
                key={mod.id}
                className={`rounded-xl border p-4 transition-colors ${
                  done
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] font-bold text-sky-700">
                      {mod.number} · {mod.standards.join(' · ')}
                    </span>
                    <h5 className="mt-0.5 font-display text-sm font-bold text-slate-900">
                      {mod.title}
                    </h5>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    aria-label={`Marcar ${mod.title} como dominado`}
                    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold shrink-0 cursor-pointer ${
                      done
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <Circle className="h-3.5 w-3.5" />
                    )}
                    {done ? 'Dominado' : 'Marcar'}
                  </button>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  {mod.summary}
                </p>

                <ul className="mt-2.5 list-disc pl-4 space-y-1 text-[11.5px] text-slate-700">
                  {mod.keyRules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>

                <div className="mt-3 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] text-amber-950">
                  <strong>Error crítico a evitar:</strong> {mod.criticalPitfall}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. MATRIZ DE ACTUALIZACIÓN NORMATIVA ED. XXVII <-> ED. XXXI (2009) */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h4 className="font-display text-base font-bold text-slate-900">
              Matriz de Evolución Normativa: Manual Ed. XXVII (1983–1993) ↔ Manual Ed. XXXI (2009)
            </h4>
            <p className="mt-0.5 text-xs text-slate-600">
              Trazabilidad exacta de normas reemplazadas, ampliaciones ISO y reglas históricas aún referenciadas en planos existentes.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'Todas' },
              { id: 'Reemplazo estructural', label: 'Reemplazos' },
              { id: 'Ampliación ISO', label: 'Ampliaciones ISO' },
              { id: 'Vigente / Armonizada', label: 'Armonizadas' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setDeltaFilter(f.id)}
                className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                  deltaFilter === f.id
                    ? 'border-sky-600 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-[11px] font-bold text-slate-700">
              <tr>
                <th className="px-3 py-2">Tema Normativo</th>
                <th className="px-3 py-2">Manual Ed. XXVII (Clásico)</th>
                <th className="px-3 py-2">Manual Ed. XXXI (2009)</th>
                <th className="px-3 py-2">Estado</th>
                <th className="px-3 py-2">Impacto Práctico en Plano</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredDelta.map((row) => (
                <tr key={row.id} className="align-top hover:bg-slate-50">
                  <td className="px-3 py-2.5 font-semibold text-slate-900">{row.topic}</td>
                  <td className="px-3 py-2.5 text-slate-700">
                    <span className="block font-mono font-bold text-slate-800">{row.ed27Standard}</span>
                    {row.ed27Rule}
                  </td>
                  <td className="px-3 py-2.5 text-slate-700">
                    <span className="block font-mono font-bold text-sky-700">{row.ed31Standard}</span>
                    {row.ed31Rule}
                  </td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <span
                      className={`inline-block rounded-md border px-2 py-0.5 text-[10.5px] font-semibold ${
                        row.impactLevel === 'Reemplazo estructural'
                          ? 'border-amber-300 bg-amber-50 text-amber-900'
                          : row.impactLevel === 'Ampliación ISO'
                          ? 'border-sky-300 bg-sky-50 text-sky-900'
                          : 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      }`}
                    >
                      {row.impactLevel}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-slate-600">{row.engineeringTakeaway}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. APLICACIÓN DIRECTA A LEGAJOS DE ENERGÍAS RENOVABLES */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h4 className="font-display text-base font-bold text-slate-900">
          Dossiers de Aplicación: Planos Normalizados en Energías Renovables (Materia 2.01)
        </h4>
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {RENEWABLE_DRAFTING_DOSSIERS.map((d) => (
            <div key={d.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
              <span className="inline-block rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-800">
                {d.discipline}
              </span>
              <h5 className="font-display text-sm font-bold text-slate-900">{d.title}</h5>
              <p className="font-mono text-[11px] text-slate-700">
                <strong>Lámina:</strong> {d.recommendedSheet}
                <br />
                <strong>Escala:</strong> {d.recommendedScale}
              </p>
              <div className="text-[11px] text-slate-700">
                <p className="font-bold text-slate-900">Estructura de capas CAD:</p>
                <ul className="mt-1 list-disc pl-4 space-y-0.5 font-mono text-[10.5px]">
                  {d.layerStructure.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
              <div className="text-[11px] text-slate-700">
                <p className="font-bold text-slate-900">Control previo a emisión:</p>
                <ul className="mt-1 list-disc pl-4 space-y-0.5">
                  {d.checklist.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. 6 EJERCICIOS RESUELTOS PASO A PASO */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h4 className="font-display text-base font-bold text-slate-900">
          6 Ejercicios Normativos Resueltos Paso a Paso (Manuales IRAM 2009 / Ed. XXVII)
        </h4>
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {DRAWING_WORKED_PROBLEMS.map((prob) => (
            <div key={prob.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono font-bold text-sky-700">{prob.code}</span>
                <span className="font-mono text-[10.5px] text-slate-500">{prob.standardRef}</span>
              </div>
              <h5 className="font-display text-sm font-bold text-slate-900">{prob.title}</h5>
              <p className="text-slate-700"><strong>Datos:</strong> {prob.given}</p>
              <ol className="list-decimal pl-4 space-y-1 text-slate-700">
                {prob.steps.map((st) => (
                  <li key={st}>{st}</li>
                ))}
              </ol>
              <p className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 font-semibold text-emerald-900">
                Resultado: {prob.answer}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. EXAMEN INTEGRADOR DE 10 PREGUNTAS */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-sky-700" />
            <div>
              <h4 className="font-display text-base font-bold text-slate-900">
                Evaluación Normativa Integral IRAM (10 Preguntas de Examen)
              </h4>
              <p className="text-xs text-slate-600">
                Comprobá dominio de formatos, líneas CAD, cortes, conicidad, GD&T Ⓜ, roscas y principio de independencia.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {submittedQuiz && (
              <span className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 font-mono text-xs font-bold text-sky-900 tabular-nums">
                Puntaje: {quizScore} / {DRAWING_MASTERY_QUIZ.length}
              </span>
            )}
            <button
              type="button"
              onClick={() => setSubmittedQuiz(true)}
              className="rounded-lg bg-sky-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-800 cursor-pointer"
            >
              Corregir examen
            </button>
            {submittedQuiz && (
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setSubmittedQuiz(false);
                }}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Reiniciar
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {DRAWING_MASTERY_QUIZ.map((q, idx) => {
            const chosen = answers[q.id];
            return (
              <div key={q.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-xs">
                <p className="font-bold text-slate-900">
                  {idx + 1}. {q.question}
                </p>
                <div className="space-y-1.5">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    const isCorrect = q.correctIndex === optIdx;
                    let cls = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100';
                    if (submittedQuiz) {
                      if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                      else if (isSelected) cls = 'border-red-400 bg-red-50 text-red-900';
                    } else if (isSelected) {
                      cls = 'border-sky-600 bg-sky-50 text-sky-900 font-semibold';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`block w-full rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {submittedQuiz && (
                  <p className="rounded-md border border-slate-200 bg-white p-2.5 text-[11.5px] text-slate-700">
                    <strong>Fundamento:</strong> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
