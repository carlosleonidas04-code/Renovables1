import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SUBJECTS } from '../data/curriculumData';
import { parseRoute, routeHref } from './campusRoute';
import {
  availability,
  currentYear,
  nextActions,
  nextMoment,
  parseMomentMap,
  parseStatusMap,
  PathSubject,
  seededOrder,
  toggleMoment,
  yearSummary,
} from './studyPath';

const MINI: PathSubject[] = [
  { id: 'mate', name: 'Matemática', year: 1, prerequisites: [] },
  { id: 'elec', name: 'Electrotecnia', year: 1, prerequisites: ['mate'] },
  { id: 'fv', name: 'Solar FV', year: 2, prerequisites: ['elec'] },
];

test('correlativas: regularizada habilita por defecto, la regla aprobada es más estricta', () => {
  assert.deepEqual(availability(MINI[1], {}), { available: false, missing: ['mate'] });
  assert.equal(availability(MINI[1], { mate: 'regularizada' }).available, true);
  assert.equal(availability(MINI[1], { mate: 'regularizada' }, 'aprobada').available, false);
  assert.equal(availability(MINI[1], { mate: 'aprobada' }, 'aprobada').available, true);
});

test('momentos: siguen el orden entender → aplicar aunque se marquen salteados', () => {
  let m = toggleMoment({}, 'elec', 'comprobar');
  m = toggleMoment(m, 'elec', 'entender');
  assert.deepEqual(m.elec, ['entender', 'comprobar']);
  assert.equal(nextMoment(m, 'elec'), 'practicar');
  m = toggleMoment(m, 'elec', 'entender');
  assert.deepEqual(m.elec, ['comprobar']);
});

test('próximas acciones: primero lo que se cursa, después lo disponible del año más bajo', () => {
  const actions = nextActions(MINI, { mate: 'cursando' }, { mate: ['entender'] });
  assert.deepEqual(actions, [{ subjectId: 'mate', kind: 'continuar', moment: 'practicar' }]);
  const later = nextActions(MINI, { mate: 'regularizada' }, {});
  assert.deepEqual(later.map((a) => a.subjectId), ['elec']);
});

test('avance del año pondera aprobada 1, regularizada 0,75 y momentos hasta 0,5', () => {
  const s = yearSummary(MINI, 1, { mate: 'aprobada', elec: 'cursando' }, { elec: ['entender', 'practicar'] });
  assert.equal(s.total, 2);
  assert.equal(s.byStatus.aprobada, 1);
  assert.equal(s.progress, (1 + 0.25) / 2);
  assert.equal(currentYear(MINI, { mate: 'aprobada', elec: 'regularizada' }), 2);
});

test('mezcla estable: misma semilla, mismo orden, y es una permutación', () => {
  const a = seededOrder(4, 'pv:q3');
  assert.deepEqual(a, seededOrder(4, 'pv:q3'));
  assert.deepEqual([...a].sort(), [0, 1, 2, 3]);
});

test('datos guardados corruptos no rompen la cursada', () => {
  assert.deepEqual(parseStatusMap({ a: 'aprobada', b: 'otra', c: 3 }), { a: 'aprobada' });
  assert.deepEqual(parseMomentMap({ a: ['aplicar', 'x', 'entender'], b: 'no' }), { a: ['entender', 'aplicar'] });
  assert.deepEqual(parseStatusMap(null), {});
});

test('plan real: toda correlativa existe y primer año arranca sin correlativas pendientes', () => {
  const ids = new Set(SUBJECTS.map((s) => s.id));
  for (const s of SUBJECTS) for (const p of s.prerequisites) assert.ok(ids.has(p), `${s.id} → ${p}`);
  const first = nextActions(SUBJECTS, {}, {}, 50);
  assert.ok(first.length > 0);
  assert.ok(first.every((a) => SUBJECTS.find((s) => s.id === a.subjectId)?.year === 1));
});

test('rutas: hash del campus y anclas viejas de la portada', () => {
  assert.deepEqual(parseRoute(''), { screen: 'inicio' });
  assert.deepEqual(parseRoute('#materia/electrotecnia'), { screen: 'materia', param: 'electrotecnia' });
  assert.deepEqual(parseRoute('#materia'), { screen: 'carrera' });
  assert.deepEqual(parseRoute('#plan-estudio'), { screen: 'carrera' });
  assert.deepEqual(parseRoute('#cualquiera'), { screen: 'inicio' });
  assert.equal(routeHref({ screen: 'integrador', param: '2' }), '#integrador/2');
});
