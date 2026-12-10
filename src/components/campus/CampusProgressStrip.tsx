import { useEffect, useState } from 'react';
import { LabAnchor } from '../../data/curriculumData';
import { CAMPUS_TRACKS, completedTrackCount, summarizeProgress, TrackProgress } from '../../utils/campusProgress';

interface CampusProgressStripProps {
  activeLab: LabAnchor;
  onSelectLab: (lab: LabAnchor) => void;
}

function readStored(): Record<string, unknown> {
  const stored: Record<string, unknown> = {};
  for (const track of CAMPUS_TRACKS) {
    try {
      const raw = window.localStorage.getItem(track.storageKey);
      stored[track.storageKey] = raw ? JSON.parse(raw) : null;
    } catch {
      stored[track.storageKey] = null;
    }
  }
  return stored;
}

export function CampusProgressStrip({ activeLab, onSelectLab }: CampusProgressStripProps) {
  const [rows, setRows] = useState<TrackProgress[]>(() => summarizeProgress({}));

  useEffect(() => {
    const refresh = () => setRows(summarizeProgress(readStored()));
    refresh();
    window.addEventListener('cent18-progress', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      window.removeEventListener('cent18-progress', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, [activeLab]);

  const doneTracks = completedTrackCount(rows);

  return (
    <div className="mt-5 rounded-xl border border-stone-200 bg-[#FAFAF8] p-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-[11px] font-semibold text-stone-500">
          Recorrido en este navegador · {doneTracks}/13 cátedras con el programa marcado
        </p>
        <p className="text-[11px] text-stone-500">Sin cuenta. Si se borra el navegador, vuelve a cero.</p>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {rows.map((row) => {
          const active = row.anchor === activeLab;
          return (
            <button
              key={row.anchor}
              type="button"
              onClick={() => onSelectLab(row.anchor)}
              className={`rounded-full border px-2.5 py-1 text-left font-mono text-[10.5px] tabular-nums cursor-pointer ${
                active
                  ? 'border-amber-600/50 bg-white text-stone-900'
                  : row.complete
                    ? 'border-emerald-700/30 bg-emerald-50 text-emerald-900'
                    : 'border-stone-200 bg-white text-stone-600'
              }`}
            >
              {row.label} {row.done}/{row.total}
            </button>
          );
        })}
      </div>
    </div>
  );
}
