import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { YearNumber } from '../data/curriculumData';
import { INTEGRADORES, integradorOf } from '../data/integradores';
import { routeHref } from '../utils/campusRoute';
import { statusOf } from '../utils/studyPath';
import { Bar, ScreenHeader } from './CampusShell';
import { CampusProps, subjectById } from './campusState';
import { StatusBadge } from './ui';

export function IntegradorScreen({ year, data }: CampusProps & { year: YearNumber }) {
  const integrador = integradorOf(year);
  const [copied, setCopied] = useState(false);
  const withAporte = (id: string) => (data.aportes[id] ?? '').trim().length > 0;
  const subjects = integrador.hitos.flatMap((h) => h.subjects);
  const covered = subjects.filter(withAporte).length;

  const draft = [
    integrador.title,
    integrador.question,
    `Cliente: ${integrador.client}`,
    `Entregable: ${integrador.deliverable}`,
    '',
    ...integrador.hitos.flatMap((h, i) => [
      `${i + 1}. ${h.title}`,
      ...h.subjects.filter(withAporte).map((id) => `${subjectById(id)?.name}: ${data.aportes[id].trim()}`),
      '',
    ]),
  ].join('\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <ScreenHeader kicker={`Integrador de ${year}° año`} title={integrador.title}>
        {integrador.question} {integrador.client}
      </ScreenHeader>
      <div className="mx-auto max-w-6xl px-4 py-6 md:px-8">
        <div className="flex gap-2" role="tablist" aria-label="Año del integrador">
          {INTEGRADORES.map((i) => (
            <a
              key={i.year}
              role="tab"
              aria-selected={i.year === year}
              href={routeHref({ screen: 'integrador', param: String(i.year) })}
              className={`inline-flex min-h-11 items-center rounded-lg border px-4 font-semibold ${
                i.year === year ? 'border-ink bg-ink text-white' : 'border-hairline bg-surface text-ink-muted'
              }`}
            >
              {i.year}° año
            </a>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <ol className="space-y-4">
            {integrador.hitos.map((h, i) => {
              const ok = h.subjects.every(withAporte);
              return (
                <li key={h.id} className="rounded-2xl border border-hairline bg-surface p-4 md:p-5">
                  <div className="flex items-start gap-3">
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full font-bold ${ok ? 'bg-nominal text-white' : 'bg-hairline'}`}>
                      {ok ? <Check className="h-4 w-4" aria-hidden="true" /> : i + 1}
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-display text-lg font-bold">{h.title}</h2>
                      <p className="text-ink-muted">{h.detail}</p>
                    </div>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {h.subjects.map((id) => {
                      const s = subjectById(id);
                      const text = (data.aportes[id] ?? '').trim();
                      return (
                        <li key={id} className="rounded-lg bg-paper px-3 py-2.5">
                          <span className="flex flex-wrap items-center justify-between gap-2">
                            <a href={routeHref({ screen: 'materia', param: id })} className="font-semibold underline decoration-hairline underline-offset-4">
                              {s?.name}
                            </a>
                            <StatusBadge status={statusOf(data.statuses, id)} />
                          </span>
                          <span className={`mt-1 block text-sm ${text ? 'text-ink' : 'text-ink-muted'}`}>
                            {text || 'Sin aporte todavía. Se escribe en el momento Aplicar de la materia.'}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            })}
          </ol>

          <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-2xl bg-ink p-5 text-white">
              <p className="text-sm text-stone-300">Entregable</p>
              <p className="mt-1 font-display text-lg font-bold leading-snug">{integrador.deliverable}</p>
              <p className="mt-4 font-display text-3xl font-extrabold tabular-nums text-amber-300">
                {covered} de {subjects.length}
              </p>
              <p className="text-sm text-stone-300">materias con aporte</p>
              <div className="mt-3">
                <Bar value={subjects.length ? covered / subjects.length : 0} />
              </div>
              <a
                href={routeHref({ screen: 'materia', param: integrador.practicum })}
                className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-solar px-4 font-semibold text-ink"
              >
                Se defiende en {subjectById(integrador.practicum)?.name}
              </a>
            </div>
            <div className="rounded-2xl border border-hairline bg-surface p-5">
              <p className="font-semibold">Borrador del entregable</p>
              <p className="text-sm text-ink-muted">Junta tus aportes en el orden de los hitos, listo para pasar al informe.</p>
              <pre className="mt-3 max-h-72 overflow-auto whitespace-pre-wrap rounded-lg bg-paper p-3 text-sm">{draft}</pre>
              <button type="button" onClick={copy} className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg border border-hairline px-4 font-semibold">
                <Copy className="h-4 w-4" aria-hidden="true" /> {copied ? 'Copiado' : 'Copiar borrador'}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
