import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  PRACTICUM_QUIZ,
  PRACTICUM_REFERENCE,
  PRACTICUM_SYLLABUS,
  PRACTICUM_WORKED_PROBLEMS,
} from '../../data/practicumBookData';
import { gradePracticum, PRACTICUM_RUBRICS, PracticumLevel } from '../../utils/practicumEngine';
import { CatedraExamPanel } from '../campus/CatedraExamPanel';
import { LabNote, Metric, NumberField } from '../campus/CampusWidgets';

export function PracticumMasterModule() {
  const [track, setTrack] = useState<'rubric' | 'exam'>('rubric');
  const [level, setLevel] = useState<PracticumLevel>('ppi');
  const [scores, setScores] = useState<Record<string, number>>({});
  const rubric = PRACTICUM_RUBRICS[level];
  const result = gradePracticum(level, scores);

  return (
    <div className="space-y-4">
      <header className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="font-mono text-[11px] font-semibold text-slate-700">PPI · PPII · PPIII</p>
        <h3 className="font-display text-base font-bold text-slate-900">Rúbrica de las prácticas</h3>
        <p className="mt-1 text-xs text-slate-600">
          Entrena el criterio del legajo. No reemplaza el acta del C.E.N.T. 18. Corte didáctico: 7/10.
        </p>
        <p className="mt-2 inline-flex items-center gap-2 text-[11px] text-slate-500">
          <BookOpen className="h-3.5 w-3.5" /> {PRACTICUM_REFERENCE}
        </p>
      </header>
      <div role="tablist" className="grid gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1.5 sm:grid-cols-2">
        {(
          [
            ['rubric', '1. Nota ponderada'],
            ['exam', '2. Programa y examen'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={track === id}
            onClick={() => setTrack(id)}
            className={`rounded-lg px-3 py-2 text-xs font-bold cursor-pointer ${track === id ? 'bg-white shadow-xs' : 'text-slate-600'}`}
          >
            {label}
          </button>
        ))}
      </div>
      {track === 'rubric' && (
        <div className="grid gap-4 lg:grid-cols-[1fr_240px]">
          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <label className="block text-xs font-medium text-slate-700">
              Práctica
              <select
                value={level}
                onChange={(event) => setLevel(event.target.value as PracticumLevel)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
              >
                <option value="ppi">PPI — taller y medición</option>
                <option value="ppii">PPII — legajo con comitente</option>
                <option value="ppiii">PPIII — defensa final</option>
              </select>
            </label>
            {rubric.map((criterion) => (
              <NumberField
                key={criterion.id}
                label={`${criterion.label} · peso ${(criterion.weight * 100).toFixed(0)}%`}
                value={scores[criterion.id] ?? 0}
                min={0}
                max={10}
                step={1}
                onChange={(value) => setScores((prev) => ({ ...prev, [criterion.id]: value }))}
              />
            ))}
          </div>
          <div className="space-y-3">
            <Metric label="Nota" value={result.score10.toFixed(2)} hint={result.passed ? 'Acredita el laboratorio' : 'Debajo de 7'} />
            <LabNote>Un 10 en la carátula no compensa un 2 en seguridad. Los pesos están para eso.</LabNote>
          </div>
        </div>
      )}
      {track === 'exam' && (
        <CatedraExamPanel
          storageKey="cent18_practicum_modules_done"
          syllabus={PRACTICUM_SYLLABUS}
          problems={PRACTICUM_WORKED_PROBLEMS}
          quiz={PRACTICUM_QUIZ}
        />
      )}
    </div>
  );
}
