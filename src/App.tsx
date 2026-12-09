import { useEffect, useState } from 'react';
import { ChartsContextSection } from './components/ChartsContextSection';
import { CurriculumExplorer } from './components/CurriculumExplorer';
import { HeroSection } from './components/HeroSection';
import { LaboratoriesSection } from './components/LaboratoriesSection';
import { Navbar } from './components/Navbar';
import { SanJuanContextAndSources } from './components/SanJuanContextAndSources';
import { SevenDayPlanAndDecision } from './components/SevenDayPlanAndDecision';
import { LabAnchor, SUBJECTS, YearNumber } from './data/curriculumData';

const STORAGE_KEYS = {
  explored: 'cent18_explored_subjects',
  days: 'cent18_completed_days',
  questions: 'cent18_checked_questions',
  decision: 'cent18_decision_scores',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedYearFilter, setSelectedYearFilter] = useState<YearNumber | 'all'>('all');
  const [activeLab, setActiveLab] = useState<LabAnchor>('ohm');

  const [exploredIds, setExploredIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEYS.explored, ['electrotecnia', 'energia-solar-fotovoltaica'])
  );
  const [completedDays, setCompletedDays] = useState<number[]>(() =>
    loadJson<number[]>(STORAGE_KEYS.days, [])
  );
  const [checkedQuestions, setCheckedQuestions] = useState<number[]>(() =>
    loadJson<number[]>(STORAGE_KEYS.questions, [])
  );
  const [decisionScores, setDecisionScores] = useState<Record<string, number>>(() =>
    loadJson<Record<string, number>>(STORAGE_KEYS.decision, {
      interest: 5,
      jobs: 4,
      schedule: 4,
      synergy: 5,
      cost: 4,
    })
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.explored, JSON.stringify(exploredIds));
    } catch {
      // ignore storage quota errors
    }
  }, [exploredIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.days, JSON.stringify(completedDays));
    } catch {
      // ignore
    }
  }, [completedDays]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.questions, JSON.stringify(checkedQuestions));
    } catch {
      // ignore
    }
  }, [checkedQuestions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.decision, JSON.stringify(decisionScores));
    } catch {
      // ignore
    }
  }, [decisionScores]);

  const handleToggleExplored = (id: string) => {
    setExploredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleDay = (day: number) => {
    setCompletedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleToggleQuestion = (idx: number) => {
    setCheckedQuestions((prev) =>
      prev.includes(idx) ? prev.filter((q) => q !== idx) : [...prev, idx]
    );
  };

  const handleUpdateDecisionScore = (id: string, score: number) => {
    setDecisionScores((prev) => ({ ...prev, [id]: score }));
  };

  const jumpToLab = (lab: LabAnchor) => {
    setActiveLab(lab);
    const el = document.getElementById('laboratorios');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const selectYearAndScroll = (year: YearNumber) => {
    setSelectedYearFilter(year);
    const el = document.getElementById('plan-estudio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-stone-900">
      <Navbar onJumpToLab={jumpToLab} />

      <main>
        <HeroSection
          exploredCount={exploredIds.length}
          totalSubjects={SUBJECTS.length}
          onSelectYear={selectYearAndScroll}
          onJumpToLabs={() => jumpToLab(activeLab)}
        />

        <CurriculumExplorer
          selectedYearFilter={selectedYearFilter}
          onYearFilterChange={setSelectedYearFilter}
          exploredIds={exploredIds}
          onToggleExplored={handleToggleExplored}
          onOpenLab={jumpToLab}
        />

        <LaboratoriesSection activeLab={activeLab} onSelectLab={setActiveLab} />

        <ChartsContextSection />

        <SevenDayPlanAndDecision
          completedDays={completedDays}
          onToggleDay={handleToggleDay}
          checkedQuestions={checkedQuestions}
          onToggleQuestion={handleToggleQuestion}
          decisionScores={decisionScores}
          onUpdateDecisionScore={handleUpdateDecisionScore}
          onOpenLab={jumpToLab}
        />

        <SanJuanContextAndSources />
      </main>
    </div>
  );
}
