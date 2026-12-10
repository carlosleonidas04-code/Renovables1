import { useState } from 'react';
import { PRACTICUM_RUBRICS, PracticumLevel, gradePracticum } from '../utils/practicumEngine';
import {
  DeskFicha,
  MAX_FICHAS,
  TEACHER_DESK_DISCLAIMER,
  formatFicha,
  nextFicha,
  removeFicha,
  upsertFicha,
} from '../utils/teacherDeskEngine';

interface TeacherDeskProps {
  fichas: DeskFicha[];
  onChange: (fichas: DeskFicha[]) => void;
}

export function TeacherDesk({ fichas, onChange }: TeacherDeskProps) {
  const [activeId, setActiveId] = useState<string>(fichas[0]?.id ?? '');
  const active = fichas.find((ficha) => ficha.id === activeId) ?? fichas[0] ?? null;
  const result = active ? gradePracticum(active.level, active.scores) : null;

  const add = () => {
    const created = nextFicha(fichas, 'ppi');
    if (!created) return;
    onChange(upsertFicha(fichas, created));
    setActiveId(created.id);
  };

  const update = (next: DeskFicha) => {
    onChange(upsertFicha(fichas, next));
  };

  return (
    <section id="mesa" className="border-b border-stone-200 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-medium text-stone-500">
          Mesa de práctica · solo en esta máquina
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl [text-wrap:balance]">
          Rol docente, sin cuenta
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
          Hasta {MAX_FICHAS} fichas numeradas. No se pide nombre ni documento. Cualquiera frente a
          esta computadora puede abrir la mesa: no es un login.
        </p>
        <p className="mt-3 max-w-2xl rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950">
          {TEACHER_DESK_DISCLAIMER}
        </p>

        <div className="mt-6 grid gap-4 lg:grid-cols-[220px_1fr]">
          <div className="space-y-2">
            {fichas.map((ficha) => (
              <button
                key={ficha.id}
                type="button"
                onClick={() => setActiveId(ficha.id)}
                className={`w-full rounded-lg border px-3 py-2 text-left text-xs font-semibold cursor-pointer ${
                  active?.id === ficha.id
                    ? 'border-amber-600/40 bg-white text-stone-900'
                    : 'border-stone-200 bg-[#FAFAF8] text-stone-600'
                }`}
              >
                {ficha.id} · {ficha.level.toUpperCase()}
              </button>
            ))}
            <button
              type="button"
              onClick={add}
              disabled={fichas.length >= MAX_FICHAS}
              className="w-full rounded-lg border border-dashed border-stone-300 px-3 py-2 text-xs font-semibold text-stone-700 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              Nueva ficha
            </button>
          </div>

          {active && result ? (
            <div className="rounded-xl border border-stone-200 bg-[#FAFAF8] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-medium text-stone-700">
                  Práctica
                  <select
                    value={active.level}
                    onChange={(event) =>
                      update({
                        ...active,
                        level: event.target.value as PracticumLevel,
                        scores: {},
                      })
                    }
                    className="mt-1 block rounded-lg border border-stone-200 bg-white px-2 py-1.5 text-sm"
                  >
                    <option value="ppi">PPI</option>
                    <option value="ppii">PPII</option>
                    <option value="ppiii">PPIII</option>
                  </select>
                </label>
                <p className="font-mono text-sm font-semibold tabular-nums text-stone-900">
                  {result.score10.toFixed(2)} · {result.passed ? 'acredita el laboratorio' : 'debajo de 7'}
                </p>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {PRACTICUM_RUBRICS[active.level].map((criterion) => (
                  <label key={criterion.id} className="text-xs text-stone-600">
                    <span className="font-medium text-stone-800">
                      {criterion.label} · {(criterion.weight * 100).toFixed(0)}%
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={10}
                      step={1}
                      value={active.scores[criterion.id] ?? 0}
                      onChange={(event) =>
                        update({
                          ...active,
                          scores: { ...active.scores, [criterion.id]: Number(event.target.value) },
                        })
                      }
                      className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-2 py-1.5 font-mono text-sm text-stone-900"
                    />
                  </label>
                ))}
              </div>
              <label className="mt-4 block text-xs text-stone-600">
                <span className="font-medium text-stone-800">Observación, sin nombre</span>
                <textarea
                  value={active.note}
                  maxLength={280}
                  rows={3}
                  onChange={(event) => update({ ...active, note: event.target.value })}
                  className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-2 py-1.5 text-sm text-stone-900"
                />
              </label>
              <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-lg border border-stone-200 bg-white p-3 font-mono text-[11px] leading-relaxed text-stone-700">
                {formatFicha(active)}
              </pre>
              <button
                type="button"
                onClick={() => {
                  onChange(removeFicha(fichas, active.id));
                  setActiveId('');
                }}
                className="mt-3 text-xs font-semibold text-stone-500 underline cursor-pointer"
              >
                Quitar esta ficha
              </button>
            </div>
          ) : (
            <p className="text-sm text-stone-600">Todavía no hay fichas. La primera no lleva nombre.</p>
          )}
        </div>
      </div>
    </section>
  );
}
