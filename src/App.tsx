import { useEffect, useMemo, useState } from 'react';
import { ChartsContextSection } from './components/ChartsContextSection';
import { LaboratoriesSection, LAB_TABS } from './components/LaboratoriesSection';
import { SanJuanContextAndSources } from './components/SanJuanContextAndSources';
import { SevenDayPlanAndDecision } from './components/SevenDayPlanAndDecision';
import { TeacherDesk } from './components/TeacherDesk';
import { LabAnchor, YearNumber } from './data/curriculumData';
import { useStoredState } from './hooks/useStoredState';
import { ScreenHeader, CampusShell } from './screens/CampusShell';
import { CAMPUS_KEYS, CampusActions, CampusData, parseQuizMap, parseStringMap } from './screens/campusState';
import { CareerScreen } from './screens/CareerScreen';
import { HomeScreen } from './screens/HomeScreen';
import { IntegradorScreen } from './screens/IntegradorScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { SubjectScreen } from './screens/SubjectScreen';
import { CampusRoute, parseRoute, routeHref } from './utils/campusRoute';
import { MomentMap, parseMomentMap, parseStatusMap, StatusMap, toggleMoment } from './utils/studyPath';
import { CampusRole, DeskFicha, parseFichas, parseRole } from './utils/teacherDeskEngine';

const ORIENTATION_KEYS = {
  days: 'cent18_completed_days',
  questions: 'cent18_checked_questions',
  decision: 'cent18_decision_scores',
};

const numberList = (raw: unknown) => (Array.isArray(raw) ? raw.filter((n): n is number => Number.isFinite(n)) : []);

function useHashRoute(): CampusRoute {
  const [route, setRoute] = useState<CampusRoute>(() => parseRoute(window.location.hash));
  useEffect(() => {
    const onHash = () => {
      setRoute(parseRoute(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}

export default function App() {
  const route = useHashRoute();

  const [statuses, setStatuses] = useStoredState<StatusMap>(CAMPUS_KEYS.statuses, {}, parseStatusMap);
  const [moments, setMoments] = useStoredState<MomentMap>(CAMPUS_KEYS.moments, {}, parseMomentMap);
  const [aportes, setAportes] = useStoredState<Record<string, string>>(CAMPUS_KEYS.aportes, {}, parseStringMap);
  const [quiz, setQuiz] = useStoredState<CampusData['quiz']>(CAMPUS_KEYS.quiz, {}, parseQuizMap);
  const [role, setRole] = useStoredState<CampusRole>('cent18_role', 'alumno', parseRole);
  const [fichas, setFichas] = useStoredState<DeskFicha[]>('cent18_teacher_fichas', [], parseFichas);

  const [completedDays, setCompletedDays] = useStoredState<number[]>(ORIENTATION_KEYS.days, [], numberList);
  const [checkedQuestions, setCheckedQuestions] = useStoredState<number[]>(ORIENTATION_KEYS.questions, [], numberList);
  const [decisionScores, setDecisionScores] = useStoredState<Record<string, number>>(ORIENTATION_KEYS.decision, {
    interest: 5,
    jobs: 4,
    schedule: 4,
    synergy: 5,
    cost: 4,
  });

  const data: CampusData = { statuses, moments, aportes, quiz };
  const actions: CampusActions = useMemo(
    () => ({
      setStatus: (id, status) => setStatuses((prev) => ({ ...prev, [id]: status })),
      toggleMoment: (id, moment) => setMoments((prev) => toggleMoment(prev, id, moment)),
      setAporte: (id, text) => setAportes((prev) => ({ ...prev, [id]: text.slice(0, 4000) })),
      saveQuiz: (id, result) => setQuiz((prev) => ({ ...prev, [id]: result })),
    }),
    [setStatuses, setMoments, setAportes, setQuiz]
  );

  const openLab = (lab: LabAnchor) => {
    window.location.hash = routeHref({ screen: 'laboratorios', param: lab });
  };
  const toggle = (list: number[], n: number) => (list.includes(n) ? list.filter((x) => x !== n) : [...list, n]);

  let screen;
  switch (route.screen) {
    case 'carrera':
      screen = <CareerScreen data={data} actions={actions} />;
      break;
    case 'materia':
      screen = <SubjectScreen id={route.param ?? ''} data={data} actions={actions} />;
      break;
    case 'laboratorios': {
      const lab = (LAB_TABS.find((t) => t.id === route.param)?.id ?? 'ohm') as LabAnchor;
      screen = <LaboratoriesSection activeLab={lab} onSelectLab={openLab} />;
      break;
    }
    case 'integrador': {
      const y = Number(route.param);
      const year: YearNumber = y === 2 || y === 3 ? y : 1;
      screen = <IntegradorScreen year={year} data={data} actions={actions} />;
      break;
    }
    case 'progreso':
      screen = <ProgressScreen data={data} actions={actions} onOpenLab={openLab} />;
      break;
    case 'orientacion':
      screen = (
        <>
          <ScreenHeader kicker="Para ingresantes" title="Orientación">
            Conocé la carrera por dentro en siete días, mirá cómo se ve el trabajo en gráficas y el contexto energético
            de San Juan.
          </ScreenHeader>
          <SevenDayPlanAndDecision
            completedDays={completedDays}
            onToggleDay={(d) => setCompletedDays((p) => toggle(p, d))}
            checkedQuestions={checkedQuestions}
            onToggleQuestion={(q) => setCheckedQuestions((p) => toggle(p, q))}
            decisionScores={decisionScores}
            onUpdateDecisionScore={(id, score) => setDecisionScores((p) => ({ ...p, [id]: score }))}
            onOpenLab={openLab}
          />
          <ChartsContextSection />
          <SanJuanContextAndSources />
        </>
      );
      break;
    case 'mesa':
      screen =
        role === 'docente' ? (
          <>
            <ScreenHeader kicker="Rol docente" title="Mesa docente">
              Fichas de Práctica Profesionalizante calificadas con la rúbrica de la cátedra. No es el acta del instituto.
            </ScreenHeader>
            <TeacherDesk fichas={fichas} onChange={setFichas} />
          </>
        ) : (
          <ScreenHeader title="Mesa docente">Cambiá el rol a Docente para ver la mesa.</ScreenHeader>
        );
      break;
    default:
      screen = <HomeScreen data={data} actions={actions} />;
  }

  return (
    <CampusShell screen={route.screen} role={role} onRoleChange={setRole}>
      {screen}
    </CampusShell>
  );
}
