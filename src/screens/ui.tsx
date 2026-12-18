import { Lock } from 'lucide-react';
import { SubjectRecord } from '../data/curriculumData';
import { routeHref } from '../utils/campusRoute';
import { MOMENT_LABEL, STATUS_LABEL, STUDY_MOMENTS, StudyMoment, SubjectStatus } from '../utils/studyPath';

const STATUS_STYLE: Record<SubjectStatus, string> = {
  pendiente: 'bg-paper text-ink-muted border-hairline',
  cursando: 'bg-amber-50 text-solar-deep border-amber-200',
  regularizada: 'bg-sky-50 text-sky-800 border-sky-200',
  aprobada: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

export function StatusBadge({ status }: { status: SubjectStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold ${STATUS_STYLE[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}

export function MomentDots({ done }: { done: StudyMoment[] }) {
  return (
    <span className="flex items-center gap-1" aria-label={`${done.length} de 4 momentos hechos`}>
      {STUDY_MOMENTS.map((m) => (
        <span
          key={m}
          title={MOMENT_LABEL[m]}
          className={`h-1.5 w-5 rounded-full ${done.includes(m) ? 'bg-solar' : 'bg-hairline'}`}
        />
      ))}
    </span>
  );
}

export function SubjectCard({
  subject,
  status,
  done,
  locked,
  missingNames,
}: {
  subject: SubjectRecord;
  status: SubjectStatus;
  done: StudyMoment[];
  locked: boolean;
  missingNames: string[];
}) {
  return (
    <a
      href={routeHref({ screen: 'materia', param: subject.id })}
      className={`group flex flex-col gap-2 rounded-xl border bg-surface p-3.5 lab-transition hover:border-solar hover:shadow-sm ${
        locked ? 'border-dashed border-hairline' : 'border-hairline'
      }`}
    >
      <span className="flex items-start justify-between gap-2">
        <span className="font-mono text-xs text-ink-muted">{subject.code} · {subject.term}</span>
        <StatusBadge status={status} />
      </span>
      <span className={`font-display text-[15px] font-bold leading-snug ${locked ? 'text-ink-muted' : 'text-ink'}`}>{subject.name}</span>
      <span className="mt-auto flex items-center justify-between gap-2">
        <MomentDots done={done} />
        {locked && (
          <span className="flex items-center gap-1 text-xs text-ink-muted" title={`Falta: ${missingNames.join(', ')}`}>
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            {missingNames.length} correlativa{missingNames.length > 1 ? 's' : ''}
          </span>
        )}
      </span>
    </a>
  );
}
