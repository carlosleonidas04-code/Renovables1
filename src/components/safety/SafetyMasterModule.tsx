import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  SAFETY_QUIZ,
  SAFETY_REFERENCE,
  SAFETY_SYLLABUS,
  SAFETY_WORKED_PROBLEMS,
} from '../../data/safetyBookData';
import {
  assessRisk,
  CONTROL_HIERARCHY,
  isLiveWorkAboveElv,
  LOTO_STEPS,
  workAtHeightRequiresHarness,
} from '../../utils/safetyEngine';
import { CatedraExamPanel } from '../campus/CatedraExamPanel';
import { LabNote, Metric, NumberField } from '../campus/CampusWidgets';

const BAND = {
  low: 'Bajo',
  medium: 'Medio',
  high: 'Alto',
  critical: 'Crítico',
} as const;

const CONTROL = {
  eliminate: 'Eliminar o no hacerla así',
  engineering: 'Control de ingeniería',
  administrative: 'Control administrativo',
  epp: 'EPP alcanza como medida principal',
} as const;

export function SafetyMasterModule() {
  const [track, setTrack] = useState<'iper' | 'exam'>('iper');
  const [probability, setProbability] = useState(4);
  const [severity, setSeverity] = useState(5);
  const [height, setHeight] = useState(4);
  const [vac, setVac] = useState(0);
  const [vdc, setVdc] = useState(400);
  const risk = assessRisk(probability, severity);

  return (
    <div className="space-y-4">
      <header className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="font-mono text-[11px] font-semibold text-red-800">MATERIA 3.07 · SEGURIDAD, SALUD Y AMBIENTE</p>
        <h3 className="font-display text-base font-bold text-slate-900">IPER, altura y bloqueo</h3>
        <p className="mt-1 text-xs text-slate-600">
          Un string al sol sigue en tensión aunque el inversor muestre cero. El casco no corrige un 20.
        </p>
        <p className="mt-2 inline-flex items-center gap-2 text-[11px] text-slate-500">
          <BookOpen className="h-3.5 w-3.5" /> {SAFETY_REFERENCE}
        </p>
      </header>
      <div role="tablist" className="grid gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1.5 sm:grid-cols-2">
        {(
          [
            ['iper', '1. Matriz y umbrales'],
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
      {track === 'iper' && (
        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <NumberField label="Probabilidad (1–5)" value={probability} min={1} max={5} step={1} onChange={setProbability} />
            <NumberField label="Severidad (1–5)" value={severity} min={1} max={5} step={1} onChange={setSeverity} />
            <NumberField label="Altura de trabajo (m)" value={height} min={0} max={40} step={0.1} onChange={setHeight} />
            <NumberField label="Tensión CA (V)" value={vac} min={0} max={1000} step={1} onChange={setVac} />
            <NumberField label="Tensión CC (V)" value={vdc} min={0} max={1500} step={1} onChange={setVdc} />
          </div>
          <div className="space-y-3">
            <div className="grid gap-2 sm:grid-cols-2">
              <Metric label="Puntaje" value={`${risk.score}`} hint={BAND[risk.band]} />
              <Metric label="Control mínimo" value={CONTROL[risk.minimumControl]} />
              <Metric label="Altura" value={workAtHeightRequiresHarness(height) ? 'Arnés y línea de vida' : 'No es trabajo en altura'} />
              <Metric label="Tensión" value={isLiveWorkAboveElv(vac, vdc) ? 'Por encima de MBTS' : 'Dentro de MBTS didáctica'} />
            </div>
            <LabNote>Jerarquía: {CONTROL_HIERARCHY.join(' → ')}. El EPP cierra, no abre.</LabNote>
            <ol className="list-decimal space-y-1 rounded-xl border border-slate-200 bg-white p-4 pl-8 text-xs text-slate-700">
              {LOTO_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      )}
      {track === 'exam' && (
        <CatedraExamPanel
          storageKey="cent18_safety_modules_done"
          syllabus={SAFETY_SYLLABUS}
          problems={SAFETY_WORKED_PROBLEMS}
          quiz={SAFETY_QUIZ}
        />
      )}
    </div>
  );
}
