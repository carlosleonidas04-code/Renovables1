import { useMemo, useState } from 'react';
import { QuizQuestion } from '../data/catedraTypes';
import { seededOrder } from '../utils/studyPath';
import { QuizResult, todayLabel } from './campusState';

interface CampusQuizProps {
  quizId: string;
  questions: QuizQuestion[];
  last?: QuizResult;
  onSave: (result: QuizResult) => void;
  max?: number;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/** Quiz con corrección inmediata. Las opciones se mezclan con una semilla fija por pregunta. */
export function CampusQuiz({ quizId, questions, last, onSave, max = 8 }: CampusQuizProps) {
  const items = useMemo(
    () =>
      questions.slice(0, max).map((q) => {
        const order = seededOrder(q.options.length, `${quizId}:${q.id}`);
        return { q, order, correct: order.indexOf(q.correctIndex) };
      }),
    [questions, quizId, max]
  );
  const [picked, setPicked] = useState<Record<string, number>>({});
  const answered = items.filter((it) => picked[it.q.id] !== undefined).length;
  const correct = items.filter((it) => picked[it.q.id] === it.correct).length;
  const done = answered === items.length && items.length > 0;

  return (
    <div className="space-y-4">
      {last && (
        <p className="rounded-lg bg-paper px-3 py-2 text-sm text-ink-muted">
          Último resultado guardado: {last.correct} de {last.total} ({last.at}).
        </p>
      )}
      <ol className="space-y-4">
        {items.map((it, n) => {
          const choice = picked[it.q.id];
          const shown = choice !== undefined;
          return (
            <li key={it.q.id} className="rounded-xl border border-hairline bg-surface p-4">
              <p className="font-semibold leading-snug">
                {n + 1}. {it.q.prompt}
              </p>
              <div className="mt-3 grid gap-2" role="group" aria-label={`Opciones de la pregunta ${n + 1}`}>
                {it.order.map((orig, pos) => {
                  const isRight = pos === it.correct;
                  const isPicked = choice === pos;
                  const tone = !shown
                    ? 'border-hairline hover:border-solar'
                    : isRight
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                      : isPicked
                        ? 'border-red-400 bg-red-50 text-red-900'
                        : 'border-hairline opacity-70';
                  return (
                    <button
                      key={orig}
                      type="button"
                      disabled={shown}
                      onClick={() => setPicked((p) => ({ ...p, [it.q.id]: pos }))}
                      className={`flex min-h-11 items-start gap-3 rounded-lg border px-3 py-2.5 text-left text-[15px] ${tone}`}
                    >
                      <span className="font-mono font-semibold">{LETTERS[pos]}</span>
                      <span>{it.q.options[orig]}</span>
                    </button>
                  );
                })}
              </div>
              {shown && (
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  <strong className={choice === it.correct ? 'text-emerald-700' : 'text-red-700'}>
                    {choice === it.correct ? 'Correcto.' : 'No es esa.'}
                  </strong>{' '}
                  {it.q.why}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-display text-lg font-bold tabular-nums">
          {correct} de {items.length}
        </span>
        <button
          type="button"
          disabled={!done}
          onClick={() => onSave({ correct, total: items.length, at: todayLabel() })}
          className="min-h-11 rounded-lg bg-solar px-4 font-semibold text-ink disabled:opacity-40"
        >
          Guardar resultado
        </button>
        <button type="button" onClick={() => setPicked({})} className="min-h-11 rounded-lg border border-hairline px-4 font-semibold">
          Volver a empezar
        </button>
        {!done && <span className="text-sm text-ink-muted">Respondé todas para guardar.</span>}
      </div>
    </div>
  );
}
