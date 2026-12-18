import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CAMPUS_QUIZZES } from '../data/campusQuizzes';
import { SUBJECTS } from '../data/curriculumData';
import { hitoOf, INTEGRADORES } from '../data/integradores';

test('cada materia aporta a exactamente un hito del integrador de su año', () => {
  for (const s of SUBJECTS) {
    const hits = INTEGRADORES.flatMap((i) => i.hitos.filter((h) => h.subjects.includes(s.id)).map(() => i.year));
    assert.equal(hits.length, 1, `${s.id} aparece ${hits.length} veces`);
    assert.equal(hits[0], s.year, `${s.id} cae en otro año`);
    assert.ok(hitoOf(s.id));
  }
});

test('los hitos solo nombran materias del plan y cada integrador cierra en su práctica', () => {
  const ids = new Set(SUBJECTS.map((s) => s.id));
  for (const i of INTEGRADORES) {
    for (const h of i.hitos) for (const id of h.subjects) assert.ok(ids.has(id), id);
    assert.ok(i.hitos.at(-1)?.subjects.includes(i.practicum));
  }
});

test('cada cátedra tiene quiz con respuesta válida y explicación', () => {
  for (const [anchor, quiz] of Object.entries(CAMPUS_QUIZZES)) {
    assert.ok(quiz.length > 0, anchor);
    for (const q of quiz) {
      assert.ok(q.prompt.length > 0 && q.why.length > 0, `${anchor}:${q.id}`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length, `${anchor}:${q.id}`);
    }
  }
});
