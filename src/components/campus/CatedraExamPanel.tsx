import { useEffect, useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { QuizQuestion, SyllabusBlock, WorkedProblem } from '../../data/catedraTypes';

interface CatedraExamPanelProps {
  storageKey: string;
  syllabus: SyllabusBlock[];
  problems: WorkedProblem[];
  quiz: QuizQuestion[];
}

export function CatedraExamPanel({
  storageKey,
  syllabus,
  problems,
  quiz,
}: CatedraExamPanelProps) {
  const [view, setView] = useState<'syllabus' | 'problems' | 'quiz'>('syllabus');
  const [done, setDone] = useState<Record<string, boolean>>(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [problemId, setProblemId] = useState(problems[0]?.id ?? '');

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(done));
      window.dispatchEvent(new Event('cent18-progress'));
    } catch {
      // ignore quota
    }
  }, [done, storageKey]);

  const doneCount = syllabus.filter((block) => done[block.id]).length;
  const correct = quiz.filter((question) => answers[question.id] === question.correctIndex).length;
  const problem = problems.find((item) => item.id === problemId) ?? problems[0];

  return (
    <div className="space-y-4">
      <div role="tablist" className="flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1">
        {(
          [
            ['syllabus', `Programa (${doneCount}/${syllabus.length})`],
            ['problems', `${problems.length} problemas`],
            ['quiz', `Examen (${correct}/${quiz.length})`],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={view === id}
            onClick={() => setView(id)}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              view === id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {view === 'syllabus' && (
        <ul className="space-y-2">
          {syllabus.map((block) => (
            <li key={block.id} className="rounded-xl border border-slate-200 bg-white p-4">
              <button
                type="button"
                onClick={() => setDone((prev) => ({ ...prev, [block.id]: !prev[block.id] }))}
                className="flex items-start gap-2 text-left cursor-pointer"
              >
                {done[block.id] ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 text-slate-400" />
                )}
                <span>
                  <span className="block text-sm font-semibold text-slate-900">{block.title}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-slate-600">{block.detail}</span>
                </span>
              </button>
              <ul className="mt-2 list-disc pl-8 text-xs text-slate-600">
                {block.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}

      {view === 'problems' && problem && (
        <div className="grid gap-3 lg:grid-cols-[220px_1fr]">
          <div className="flex flex-col gap-1">
            {problems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setProblemId(item.id)}
                className={`rounded-lg px-3 py-2 text-left text-xs font-semibold cursor-pointer ${
                  item.id === problem.id ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border border-slate-200'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
          <article className="rounded-xl border border-slate-200 bg-white p-4">
            <h4 className="text-sm font-bold text-slate-900">{problem.title}</h4>
            <p className="mt-2 text-xs text-slate-600">{problem.given}</p>
            <ol className="mt-3 list-decimal space-y-1 pl-4 text-xs text-slate-700">
              {problem.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800">{problem.result}</p>
          </article>
        </div>
      )}

      {view === 'quiz' && (
        <ol className="space-y-3">
          {quiz.map((question, index) => {
            const chosen = answers[question.id];
            return (
              <li key={question.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-semibold text-slate-900">
                  {index + 1}. {question.prompt}
                </p>
                <div className="mt-2 grid gap-1">
                  {question.options.map((option, optionIndex) => {
                    const selected = chosen === optionIndex;
                    const show = chosen !== undefined;
                    const right = optionIndex === question.correctIndex;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: optionIndex }))}
                        className={`rounded-lg border px-3 py-2 text-left text-xs cursor-pointer ${
                          show && right
                            ? 'border-emerald-300 bg-emerald-50'
                            : show && selected
                              ? 'border-red-300 bg-red-50'
                              : 'border-slate-200 bg-white'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {chosen !== undefined && (
                  <p className="mt-2 text-xs text-slate-600">{question.why}</p>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
