import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  FlaskConical,
  GitBranch,
  LayoutGrid,
  Search,
  X,
} from 'lucide-react';
import {
  CurriculumArea,
  LabAnchor,
  SUBJECTS,
  SubjectRecord,
  THREE_YEAR_OVERVIEW,
  YEAR1_SYNTHESIS_SIGNALS,
  YEAR2_SYNTHESIS_SIGNALS,
  YEAR3_SYNTHESIS_SIGNALS,
  YearNumber,
} from '../data/curriculumData';
import { SUBJECT_ENRICHMENTS } from '../data/subjectEnrichment';
import { SubjectVisualDiagram } from './SubjectVisualDiagram';

interface CurriculumExplorerProps {
  selectedYearFilter: YearNumber | 'all';
  onYearFilterChange: (year: YearNumber | 'all') => void;
  exploredIds: string[];
  onToggleExplored: (id: string) => void;
  onOpenLab: (lab: LabAnchor) => void;
}

type DossierTab = 'theory' | 'syllabus' | 'trial' | 'selfcheck';
type SelfCheckRating = 'yes' | 'practice' | 'hard';

const AREAS: (CurriculumArea | 'all')[] = [
  'all',
  'Ciencias Básicas',
  'Electricidad y Control',
  'Tecnologías Renovables',
  'Gestión, Legal y Seguridad',
  'Práctica Profesionalizante',
];

const TRIAL_STORAGE_KEY = 'cent18_year1_trial_steps';
const SELFCHECK_STORAGE_KEY = 'cent18_year1_selfcheck';

function loadMap<T>(key: string): Record<string, T> {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Record<string, T>) : {};
  } catch {
    return {};
  }
}

export function CurriculumExplorer({
  selectedYearFilter,
  onYearFilterChange,
  exploredIds,
  onToggleExplored,
  onOpenLab,
}: CurriculumExplorerProps) {
  const [areaFilter, setAreaFilter] = useState<CurriculumArea | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'graph'>('grid');
  const [activeSubjectId, setActiveSubjectId] = useState<string>('electrotecnia');
  const [dossierTab, setDossierTab] = useState<DossierTab>('theory');
  const [synthesisYearTab, setSynthesisYearTab] = useState<YearNumber>(3);
  const [expandedUnits, setExpandedUnits] = useState<Record<string, boolean>>({});
  const [expandAllUnits, setExpandAllUnits] = useState<boolean>(true);

  const [completedTrialSteps, setCompletedTrialSteps] = useState<Record<string, boolean>>(() =>
    loadMap<boolean>(TRIAL_STORAGE_KEY)
  );
  const [selfCheckRatings, setSelfCheckRatings] = useState<Record<string, SelfCheckRating>>(() =>
    loadMap<SelfCheckRating>(SELFCHECK_STORAGE_KEY)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(TRIAL_STORAGE_KEY, JSON.stringify(completedTrialSteps));
    } catch {
      // ignore storage errors
    }
  }, [completedTrialSteps]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SELFCHECK_STORAGE_KEY, JSON.stringify(selfCheckRatings));
    } catch {
      // ignore storage errors
    }
  }, [selfCheckRatings]);

  const filteredSubjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SUBJECTS.filter((s) => {
      if (selectedYearFilter !== 'all' && s.year !== selectedYearFilter) {
        return false;
      }
      if (areaFilter !== 'all' && s.area !== areaFilter) {
        return false;
      }
      if (
        q &&
        !s.name.toLowerCase().includes(q) &&
        !s.summary.toLowerCase().includes(q) &&
        !s.theoryDeepDive.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedYearFilter, areaFilter, searchQuery]);

  const activeSubject: SubjectRecord = useMemo(
    () =>
      SUBJECTS.find((s) => s.id === activeSubjectId) ??
      filteredSubjects[0] ??
      SUBJECTS[0],
    [activeSubjectId, filteredSubjects]
  );

  const activeEnrichment = SUBJECT_ENRICHMENTS[activeSubject.id];

  const mergedResources = useMemo(() => {
    const base = [...activeSubject.resources];
    if (activeEnrichment?.additionalResources) {
      for (const extra of activeEnrichment.additionalResources) {
        if (!base.some((r) => r.label === extra.label)) {
          base.push(extra);
        }
      }
    }
    return base;
  }, [activeSubject, activeEnrichment]);

  const hasYear1Guide = Boolean(
    activeSubject.units?.length ||
      activeSubject.trialActivity ||
      activeSubject.selfCheckQuestions?.length
  );

  const effectiveDossierTab: DossierTab = hasYear1Guide ? dossierTab : 'theory';

  const unlockedSubjects = useMemo(
    () => SUBJECTS.filter((s) => s.prerequisites.includes(activeSubject.id)),
    [activeSubject.id]
  );

  const prerequisiteSubjects = useMemo(
    () => SUBJECTS.filter((s) => activeSubject.prerequisites.includes(s.id)),
    [activeSubject.prerequisites]
  );

  // Compute node positions for the interactive dependency graph
  const graphNodes = useMemo(() => {
    const byYear: Record<YearNumber, SubjectRecord[]> = {
      1: SUBJECTS.filter((s) => s.year === 1),
      2: SUBJECTS.filter((s) => s.year === 2),
      3: SUBJECTS.filter((s) => s.year === 3),
    };
    const positions = new Map<string, { x: number; y: number }>();
    const colX: Record<YearNumber, number> = { 1: 20, 2: 340, 3: 660 };
    ([1, 2, 3] as YearNumber[]).forEach((yr) => {
      byYear[yr].forEach((subj, idx) => {
        positions.set(subj.id, {
          x: colX[yr],
          y: 54 + idx * 52,
        });
      });
    });
    return { positions, byYear };
  }, []);

  const relatedSet = useMemo(() => {
    const set = new Set<string>([activeSubject.id]);
    activeSubject.prerequisites.forEach((p) => set.add(p));
    unlockedSubjects.forEach((u) => set.add(u.id));
    return set;
  }, [activeSubject, unlockedSubjects]);

  const getYearTrialStats = (year: YearNumber) => {
    const subs = SUBJECTS.filter((s) => s.year === year);
    const totalTrialMin = subs.reduce(
      (sum, s) => sum + (s.trialActivity?.totalMin ?? 0),
      0
    );
    const totalTrialSteps = subs.reduce(
      (sum, s) => sum + (s.trialActivity?.steps.length ?? 0),
      0
    );
    const doneTrialSteps = subs.reduce(
      (sum, s) =>
        sum +
        (s.trialActivity?.steps.filter(
          (_, idx) => completedTrialSteps[`${s.id}:${idx}`]
        ).length ?? 0),
      0
    );
    return {
      totalTrialHours: (totalTrialMin / 60).toFixed(1),
      totalTrialSteps,
      doneTrialSteps,
    };
  };

  const activeSynthesisYear: YearNumber =
    selectedYearFilter === 'all' ? synthesisYearTab : selectedYearFilter;
  const activeYearStats = useMemo(
    () => getYearTrialStats(activeSynthesisYear),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeSynthesisYear, completedTrialSteps]
  );

  const toggleTrialStep = (subjectId: string, stepIdx: number) => {
    const key = `${subjectId}:${stepIdx}`;
    setCompletedTrialSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const setSelfCheckRating = (
    subjectId: string,
    qIdx: number,
    rating: SelfCheckRating
  ) => {
    const key = `${subjectId}:${qIdx}`;
    setSelfCheckRatings((prev) => ({ ...prev, [key]: rating }));
  };

  return (
    <section
      id="plan-estudio"
      className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Plan de estudio completo · Diseño Curricular C.E.N.T. 18
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Explorador Teórico-Práctico de las 30 Materias
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              Las 30 materias de 1°, 2° y 3° Año incluyen programa por unidades, conceptos nucleares,
              actividad cronometrada (30–120 min) y autodiagnóstico vocacional. Hacé clic en
              cualquier espacio para abrir su dossier.
            </p>
          </div>

          {/* View Mode segmented control */}
          <div className="flex items-center gap-1 self-start rounded-lg border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Grilla de Materias
            </button>
            <button
              type="button"
              onClick={() => setViewMode('graph')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'graph'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GitBranch className="h-3.5 w-3.5" />
              Mapa de Correlatividades
            </button>
          </div>
        </div>

        {/* Filter bar */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { value: 'all', label: 'Todos los años (30)' },
                { value: 1, label: '1° Año · Base (11)' },
                { value: 2, label: '2° Año · Tecnologías (9)' },
                { value: 3, label: '3° Año · Gestión (10)' },
              ] as const
            ).map((btn) => (
              <button
                key={String(btn.value)}
                type="button"
                onClick={() => onYearFilterChange(btn.value)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedYearFilter === btn.value
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label htmlFor="area-filter" className="sr-only">
              Filtrar por área temática
            </label>
            <select
              id="area-filter"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value as CurriculumArea | 'all')}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 focus:border-amber-600 focus:outline-none"
            >
              {AREAS.map((area) => (
                <option key={area} value={area}>
                  {area === 'all' ? 'Todas las áreas temáticas' : area}
                </option>
              ))}
            </select>

            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <label htmlFor="subject-search" className="sr-only">
                Buscar materia o tema
              </label>
              <input
                id="subject-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar materia, Ley 27.191, AEA..."
                className="w-full sm:w-64 rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-8 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-amber-600 focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Limpiar búsqueda"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main Split: List/Graph on Left (7 cols) + Deep Dossier on Right (5 cols) */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left area */}
          <div className="lg:col-span-7">
            {viewMode === 'grid' ? (
              filteredSubjects.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                  <p className="text-sm font-medium text-slate-700">
                    No se encontraron materias con ese filtro.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onYearFilterChange('all');
                      setAreaFilter('all');
                      setSearchQuery('');
                    }}
                    className="mt-3 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                  >
                    Restablecer filtros
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {filteredSubjects.map((subject) => {
                    const isSelected = activeSubject.id === subject.id;
                    const isExplored = exploredIds.includes(subject.id);

                    return (
                      <button
                        key={subject.id}
                        type="button"
                        onClick={() => setActiveSubjectId(subject.id)}
                        className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-amber-600 bg-white ring-1 ring-amber-600'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                            <span className="font-mono tabular-nums">
                              {subject.code} · {subject.year}° Año · {subject.term}
                            </span>
                            {isExplored ? (
                              <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Vista
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-slate-400">
                                <Circle className="h-3 w-3" />
                              </span>
                            )}
                          </div>

                          <h3 className="mt-1.5 font-display text-sm font-bold text-slate-900 group-hover:text-amber-700">
                            {subject.name}
                          </h3>

                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {subject.summary}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">
                          <span>{subject.area}</span>
                          {subject.trialActivity ? (
                            <span className="font-mono font-medium text-sky-700 tabular-nums">
                              Prueba {subject.trialActivity.totalMin} min
                            </span>
                          ) : subject.labAnchor ? (
                            <span className="font-medium text-amber-700">
                              Con simulador
                            </span>
                          ) : null}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )
            ) : (
              /* Interactive SVG Curriculum Dependency Graph */
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-slate-600">
                    Hacé clic en cualquier materia para resaltar sus correlativas previas y las que
                    habilita hacia el egreso.
                  </p>
                  <span className="font-mono text-xs text-slate-500">
                    Activa: {activeSubject.code} {activeSubject.name}
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <svg
                    viewBox="0 0 920 650"
                    className="min-w-[740px] w-full h-auto"
                    role="img"
                    aria-label="Mapa de correlatividades de la tecnicatura"
                  >
                    <text x="20" y="28" fontSize="13" fontWeight="700" fill="#0F172A">
                      1° Año · Base (11)
                    </text>
                    <text x="340" y="28" fontSize="13" fontWeight="700" fill="#0F172A">
                      2° Año · Tecnologías (9)
                    </text>
                    <text x="660" y="28" fontSize="13" fontWeight="700" fill="#0F172A">
                      3° Año · Gestión (10)
                    </text>

                    {/* Edges */}
                    {SUBJECTS.map((subj) => {
                      const targetPos = graphNodes.positions.get(subj.id);
                      if (!targetPos) return null;
                      return subj.prerequisites.map((preId) => {
                        const sourcePos = graphNodes.positions.get(preId);
                        if (!sourcePos) return null;
                        const isHighlighted =
                          (subj.id === activeSubject.id && relatedSet.has(preId)) ||
                          (preId === activeSubject.id && relatedSet.has(subj.id));
                        const x1 = sourcePos.x + 236;
                        const y1 = sourcePos.y + 19;
                        const x2 = targetPos.x;
                        const y2 = targetPos.y + 19;
                        const cx = (x1 + x2) / 2;
                        return (
                          <path
                            key={`${preId}->${subj.id}`}
                            d={`M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`}
                            fill="none"
                            stroke={isHighlighted ? '#D97706' : '#E2E8F0'}
                            strokeWidth={isHighlighted ? 2.2 : 1.1}
                            opacity={isHighlighted ? 1 : 0.75}
                          />
                        );
                      });
                    })}

                    {/* Nodes */}
                    {SUBJECTS.map((subj) => {
                      const pos = graphNodes.positions.get(subj.id);
                      if (!pos) return null;
                      const isActive = subj.id === activeSubject.id;
                      const isRelated = relatedSet.has(subj.id);
                      return (
                        <g
                          key={subj.id}
                          transform={`translate(${pos.x}, ${pos.y})`}
                          onClick={() => setActiveSubjectId(subj.id)}
                          className="cursor-pointer"
                          role="button"
                          tabIndex={0}
                          aria-label={`Seleccionar materia ${subj.name}`}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ')
                              setActiveSubjectId(subj.id);
                          }}
                        >
                          <rect
                            width="236"
                            height="38"
                            rx="6"
                            fill={
                              isActive
                                ? '#FFFBEB'
                                : isRelated
                                ? '#F8FAFC'
                                : '#FFFFFF'
                            }
                            stroke={
                              isActive
                                ? '#D97706'
                                : isRelated
                                ? '#0284C7'
                                : '#CBD5E1'
                            }
                            strokeWidth={isActive ? 2 : 1}
                          />
                          <text
                            x="10"
                            y="15"
                            fontSize="9.5"
                            fontFamily="IBM Plex Mono"
                            fill={isActive ? '#B45309' : '#64748B'}
                          >
                            {subj.code} · {subj.term}
                          </text>
                          <text
                            x="10"
                            y="29"
                            fontSize="11"
                            fontWeight="600"
                            fill="#0F172A"
                          >
                            {subj.name.length > 26
                              ? `${subj.name.slice(0, 25)}…`
                              : subj.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            )}
          </div>

          {/* Right sticky Subject Dossier */}
          <aside
            aria-label="Dossier de materia seleccionada"
            className="lg:col-span-5 lg:sticky lg:top-20 rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span className="font-mono tabular-nums">
                {activeSubject.code} · {activeSubject.year}° Año · {activeSubject.term} ·{' '}
                {activeSubject.area}
              </span>
              <button
                type="button"
                onClick={() => onToggleExplored(activeSubject.id)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  exploredIds.includes(activeSubject.id)
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {exploredIds.includes(activeSubject.id)
                  ? 'Marcada como vista'
                  : 'Marcar como vista'}
              </button>
            </div>

            <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
              {activeSubject.name}
            </h3>

            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {activeSubject.objectives ?? activeSubject.summary}
            </p>

            {/* Year 1 Dossier Sub-navigation Tabs */}
            {hasYear1Guide && (
              <div
                role="tablist"
                aria-label="Secciones del dossier de estudio"
                className="mt-4 grid grid-cols-2 gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 sm:grid-cols-4"
              >
                {(
                  [
                    { id: 'theory', label: 'Teoría' },
                    {
                      id: 'syllabus',
                      label: `Unidades (${activeSubject.units?.length ?? 0})`,
                    },
                    {
                      id: 'trial',
                      label: `Prueba (${activeSubject.trialActivity?.totalMin ?? 0}m)`,
                    },
                    { id: 'selfcheck', label: 'Diagnóstico' },
                  ] as const
                ).map((t) => {
                  const isActive = effectiveDossierTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setDossierTab(t.id)}
                      className={`rounded-md px-2 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* TAB 1: Theory, Core Concepts, Formulas, Prerequisites & Resources */}
            {effectiveDossierTab === 'theory' && (
              <div>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <h4 className="text-xs font-semibold tracking-wide text-slate-900">
                    Teoría e Intuición Técnica
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {activeSubject.theoryDeepDive}
                  </p>

                  {activeSubject.keyFormula && (
                    <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                      <span className="block text-[11px] font-medium text-slate-500">
                        Ecuación de referencia
                      </span>
                      <code className="mt-0.5 block font-mono text-xs font-semibold text-slate-900">
                        {activeSubject.keyFormula}
                      </code>
                    </div>
                  )}

                  {activeEnrichment && (
                    <SubjectVisualDiagram
                      visualId={activeEnrichment.visualId}
                      title={activeEnrichment.visualTitle}
                      caption={activeEnrichment.visualCaption}
                    />
                  )}
                </div>

                {activeEnrichment && (
                  <div className="mt-4 border-t border-slate-100 pt-4">
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                      <p className="font-mono text-[11px] font-semibold text-sky-700">
                        EJEMPLO RESUELTO PASO A PASO
                      </p>
                      <h5 className="mt-0.5 text-xs font-bold text-slate-900">
                        {activeEnrichment.workedExample.title}
                      </h5>
                      <p className="mt-1 text-xs text-slate-600">
                        {activeEnrichment.workedExample.scenario}
                      </p>
                      <ol className="mt-2 space-y-1 text-xs leading-relaxed text-slate-700">
                        {activeEnrichment.workedExample.steps.map((st, idx) => (
                          <li key={st} className="flex items-start gap-2">
                            <span className="font-mono text-[11px] font-bold text-sky-700">
                              {idx + 1}.
                            </span>
                            <span>{st}</span>
                          </li>
                        ))}
                      </ol>
                      <p className="mt-2 border-t border-slate-200 pt-2 text-xs font-semibold text-emerald-800">
                        ● Resultado: {activeEnrichment.workedExample.result}
                      </p>
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3">
                        <p className="font-mono text-[10px] font-bold text-rose-800">
                          ▲ ERROR FRECUENTE A EVITAR
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-rose-950">
                          {activeEnrichment.commonPitfall}
                        </p>
                      </div>
                      <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3">
                        <p className="font-mono text-[10px] font-bold text-amber-800">
                          ● APLICACIÓN EN SAN JUAN
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-amber-950">
                          {activeEnrichment.regionalNote}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeSubject.coreConcepts && activeSubject.coreConcepts.length > 0 && (
                  <div className="mt-4 border-t border-slate-100 pt-4">
                    <h4 className="text-xs font-semibold tracking-wide text-slate-900">
                      Conceptos Nucleares a Dominar
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
                      {activeSubject.coreConcepts.map((concept) => (
                        <li key={concept} className="flex items-start gap-2">
                          <span className="mt-0.5 font-mono text-amber-600">▸</span>
                          <span>{concept}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {!hasYear1Guide && (
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <h4 className="text-xs font-semibold tracking-wide text-slate-900">
                      Práctica y Experimento Sugerido
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {activeSubject.practicalExperiment}
                    </p>
                  </div>
                )}

                {activeSubject.labAnchor && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenLab(activeSubject.labAnchor!)}
                      className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-700 cursor-pointer"
                    >
                      <FlaskConical className="h-3.5 w-3.5" />
                      {activeSubject.id === 'electrotecnia'
                        ? 'Abrir Cátedra Experimental Completa (5 Módulos Tacca)'
                        : 'Probar ahora en el Laboratorio Interactivo'}
                    </button>
                  </div>
                )}

                {(prerequisiteSubjects.length > 0 || unlockedSubjects.length > 0) && (
                  <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-700">
                        Se apoya en
                      </h4>
                      {prerequisiteSubjects.length === 0 ? (
                        <p className="mt-1 text-xs text-slate-500">Materia inicial de base</p>
                      ) : (
                        <ul className="mt-1 space-y-1">
                          {prerequisiteSubjects.map((pre) => (
                            <li key={pre.id}>
                              <button
                                type="button"
                                onClick={() => setActiveSubjectId(pre.id)}
                                className="text-left text-xs font-medium text-sky-700 hover:underline cursor-pointer"
                              >
                                {pre.code} {pre.name}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-slate-700">
                        Habilita hacia adelante
                      </h4>
                      {unlockedSubjects.length === 0 ? (
                        <p className="mt-1 text-xs text-slate-500">Espacio de cierre profesional</p>
                      ) : (
                        <ul className="mt-1 space-y-1">
                          {unlockedSubjects.map((next) => (
                            <li key={next.id}>
                              <button
                                type="button"
                                onClick={() => setActiveSubjectId(next.id)}
                                className="text-left text-xs font-medium text-amber-700 hover:underline cursor-pointer"
                              >
                                {next.code} {next.name}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                )}

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <h4 className="text-xs font-semibold tracking-wide text-slate-900">
                    Material Teórico Gratuito de Apoyo ({mergedResources.length})
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {mergedResources.map((res) => (
                      <li
                        key={res.label}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-900">
                            {res.label}
                          </span>
                          {res.url && (
                            <a
                              href={res.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 hover:underline shrink-0"
                            >
                              Abrir
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600">{res.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* TAB 2: Unit-by-unit syllabus with deep technical takeaways */}
            {effectiveDossierTab === 'syllabus' && activeSubject.units && (
              <div className="mt-5 border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold tracking-wide text-slate-900">
                    Programa Oficial y Claves por Tópico
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                      {activeSubject.units.length} unidades
                    </span>
                    <button
                      type="button"
                      onClick={() => setExpandAllUnits((prev) => !prev)}
                      className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
                    >
                      {expandAllUnits ? 'Compactar claves' : 'Expandir claves'}
                    </button>
                  </div>
                </div>
                <ol className="mt-3 space-y-2.5">
                  {activeSubject.units.map((unit, idx) => {
                    const unitKey = `${activeSubject.id}:${idx}`;
                    const takeaway = activeEnrichment?.unitTakeaways[idx];
                    const isOpen =
                      expandedUnits[unitKey] !== undefined
                        ? expandedUnits[unitKey]
                        : expandAllUnits;

                    return (
                      <li
                        key={unit.title}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-bold text-slate-900">{unit.title}</p>
                          {takeaway && (
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() =>
                                setExpandedUnits((prev) => ({
                                  ...prev,
                                  [unitKey]: !isOpen,
                                }))
                              }
                              className="text-[11px] font-semibold text-sky-700 hover:underline shrink-0 cursor-pointer"
                            >
                              {isOpen ? 'Ocultar' : 'Ver clave'}
                            </button>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {unit.detail}
                        </p>
                        {takeaway && isOpen && (
                          <p className="mt-2 border-t border-slate-200 pt-2 text-xs leading-relaxed text-slate-800">
                            <span className="font-mono text-[10px] font-bold text-amber-700">
                              CLAVE TÉCNICA ·{' '}
                            </span>
                            {takeaway}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}

            {/* TAB 3: Timed Trial Activity */}
            {effectiveDossierTab === 'trial' && activeSubject.trialActivity && (
              <div className="mt-5 border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold tracking-wide text-slate-900">
                    Actividad de Prueba Vocacional
                  </h4>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-amber-700 tabular-nums">
                    <Clock className="h-3.5 w-3.5" />
                    {activeSubject.trialActivity.totalMin} min totales
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {activeSubject.trialActivity.summary}
                </p>

                <ul className="mt-3 space-y-2">
                  {activeSubject.trialActivity.steps.map((step, idx) => {
                    const key = `${activeSubject.id}:${idx}`;
                    const checked = Boolean(completedTrialSteps[key]);
                    return (
                      <li key={step.label}>
                        <button
                          type="button"
                          onClick={() => toggleTrialStep(activeSubject.id, idx)}
                          className={`w-full flex items-start justify-between gap-3 rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                            checked
                              ? 'border-emerald-200 bg-emerald-50'
                              : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            {checked ? (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                            ) : (
                              <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                            )}
                            <span
                              className={`text-xs leading-relaxed ${
                                checked ? 'text-emerald-950 font-medium' : 'text-slate-700'
                              }`}
                            >
                              {step.label}
                            </span>
                          </div>
                          <span className="shrink-0 font-mono text-[11px] font-semibold text-slate-500 tabular-nums">
                            {step.durationMin}m
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] font-semibold text-slate-700">
                    Experimento aplicado en esta web
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {activeSubject.practicalExperiment}
                  </p>
                  {activeSubject.labAnchor && (
                    <button
                      type="button"
                      onClick={() => onOpenLab(activeSubject.labAnchor!)}
                      className="mt-2.5 inline-flex items-center gap-2 rounded-lg bg-amber-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-amber-700 cursor-pointer"
                    >
                      <FlaskConical className="h-3.5 w-3.5" />
                      Abrir Laboratorio
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: Self-Diagnostic Questions */}
            {effectiveDossierTab === 'selfcheck' && activeSubject.selfCheckQuestions && (
              <div className="mt-5 border-t border-slate-100 pt-4">
                <h4 className="text-xs font-semibold tracking-wide text-slate-900">
                  Autodiagnóstico de Inscripción
                </h4>
                <p className="mt-1 text-xs text-slate-600">
                  Respondé con honestidad después de probar la actividad de esta materia.
                </p>

                <div className="mt-3 space-y-3">
                  {activeSubject.selfCheckQuestions.map((question, idx) => {
                    const key = `${activeSubject.id}:${idx}`;
                    const current = selfCheckRatings[key];
                    return (
                      <div
                        key={question}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-3.5"
                      >
                        <p className="text-xs font-medium leading-relaxed text-slate-900">
                          {question}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {(
                            [
                              { val: 'yes', label: '● Sí, me entusiasma', activeClass: 'border-emerald-300 bg-emerald-50 text-emerald-800' },
                              { val: 'practice', label: '▲ A practicar', activeClass: 'border-amber-300 bg-amber-50 text-amber-800' },
                              { val: 'hard', label: '✖ Me paraliza', activeClass: 'border-rose-300 bg-rose-50 text-rose-800' },
                            ] as const
                          ).map((opt) => (
                            <button
                              key={opt.val}
                              type="button"
                              onClick={() =>
                                setSelfCheckRating(activeSubject.id, idx, opt.val)
                              }
                              className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                                current === opt.val
                                  ? opt.activeClass
                                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Year 1, Year 2 & Year 3 Synthesis Panel + 3-Year Overview */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-slate-100 pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-mono text-xs font-semibold text-amber-700">
                  {activeSynthesisYear === 1
                    ? 'CLAVE DEL 1° AÑO · EL FILTRO REAL DE LA CARRERA'
                    : activeSynthesisYear === 2
                    ? 'CLAVE DEL 2° AÑO · TECNOLOGÍAS, CAD Y GESTIÓN'
                    : 'CLAVE DEL 3° AÑO · GESTIÓN, LEY Y EMPRENDIMIENTO'}
                </p>
                {selectedYearFilter === 'all' && (
                  <div
                    role="tablist"
                    aria-label="Seleccionar síntesis por año"
                    className="inline-flex rounded-md border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-semibold"
                  >
                    {([1, 2, 3] as YearNumber[]).map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        role="tab"
                        aria-selected={activeSynthesisYear === yr}
                        onClick={() => setSynthesisYearTab(yr)}
                        className={`rounded px-2.5 py-0.5 cursor-pointer transition-colors ${
                          activeSynthesisYear === yr
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Síntesis {yr}° Año
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                Síntesis de {activeSynthesisYear}° Año para Tu Decisión (
                {activeYearStats.totalTrialHours} h de práctica previa)
              </h3>
              <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-600">
                {activeSynthesisYear === 1
                  ? 'Si el primer año te resulta atractivo aunque sea exigente, la tecnicatura es para vos. Si solo entusiasma la etiqueta verde pero Matemática Aplicada y Electrotecnia paralizan, conviene detectarlo antes de cursar.'
                  : activeSynthesisYear === 2
                  ? 'En 2° Año te convertís en el técnico que domina cada tecnología renovable más representación gráfica CAD y gestión de proyectos (WBS, Gantt, payback).'
                  : 'Este año explica por qué el título dice "Gestión" de Energías Renovables y no solo "Instalación". Acá está tu ventaja comparativa: la mayoría sabe poner paneles; pocos saben operar centrales, manejar normativa y convertir un proyecto en negocio.'}
              </p>
            </div>
            <div className="shrink-0 font-mono text-xs text-slate-600 tabular-nums">
              Pasos de prueba completados:{' '}
              <strong className="text-slate-900">
                {activeYearStats.doneTrialSteps}/{activeYearStats.totalTrialSteps}
              </strong>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {(activeSynthesisYear === 1
              ? YEAR1_SYNTHESIS_SIGNALS
              : activeSynthesisYear === 2
              ? YEAR2_SYNTHESIS_SIGNALS
              : YEAR3_SYNTHESIS_SIGNALS
            ).map((item) => (
              <div
                key={item.signal}
                className="rounded-lg border border-slate-200 bg-slate-50 p-3.5"
              >
                <p className="text-xs font-semibold text-slate-900">
                  <span
                    className={`mr-1.5 font-mono ${
                      item.tone === 'positive' ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {item.tone === 'positive' ? '●' : '▲'}
                  </span>
                  {item.signal}
                </p>
                <p className="mt-1 text-xs text-slate-600">{item.meaning}</p>
              </div>
            ))}
          </div>

          {/* 3-Year Overview Strip */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wide text-slate-500">
              Visión de conjunto · Los 3 años en una frase
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
              {THREE_YEAR_OVERVIEW.map((item) => {
                const isActiveYear = activeSynthesisYear === item.year;
                return (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => {
                      if (selectedYearFilter === 'all') {
                        setSynthesisYearTab(item.year);
                      } else {
                        onYearFilterChange(item.year);
                      }
                    }}
                    className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                      isActiveYear
                        ? 'border-amber-300 bg-amber-50/70'
                        : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                    }`}
                  >
                    <p className="font-display text-xs font-bold text-slate-900">
                      {item.headline}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.takeaway}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
