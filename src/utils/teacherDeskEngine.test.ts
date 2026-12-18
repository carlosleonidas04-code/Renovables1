import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_FICHAS,
  MAX_NOTE,
  TEACHER_DESK_DISCLAIMER,
  formatFicha,
  nextFicha,
  parseFichas,
  parseRole,
  removeFicha,
  upsertFicha,
} from './teacherDeskEngine';

test('a PPI ficha at 7.9 accredits the lab and the text is not an institutional acta', () => {
  const text = formatFicha({
    id: 'ficha-1',
    level: 'ppi',
    scores: { safety: 8, measurement: 8, report: 6, team: 10, nombre: 10 },
    note: '  sin   documento  ',
  });
  assert.match(text, /Nota 7\.90 · acredita el laboratorio/);
  assert.match(text, /Observación: sin documento/);
  assert.ok(text.endsWith(TEACHER_DESK_DISCLAIMER));
  assert.equal(text.includes('nombre'), false);
});

test('notes truncate at 280 and the ninth ficha is refused', () => {
  const long = 'a'.repeat(MAX_NOTE + 40);
  const first = upsertFicha([], {
    id: 'ficha-1',
    level: 'ppii',
    scores: { calculation: 12, drawings: -3 },
    note: long,
  });
  assert.equal(first[0].note.length, MAX_NOTE);
  assert.equal(first[0].scores.calculation, 10);
  assert.equal(first[0].scores.drawings, 0);
  assert.equal(first[0].scores.safety, 0);

  let fichas = first;
  for (let index = 2; index <= MAX_FICHAS; index += 1) {
    const created = nextFicha(fichas, 'ppiii');
    assert.ok(created);
    fichas = upsertFicha(fichas, created);
  }
  assert.equal(fichas.length, MAX_FICHAS);
  assert.equal(nextFicha(fichas), null);
  assert.equal(upsertFicha(fichas, { id: 'extra', level: 'ppi', scores: {}, note: '' }).length, MAX_FICHAS);
});

test('stored junk becomes a short list and the role defaults to alumno', () => {
  const parsed = parseFichas([
    { id: 'ficha-2', level: 'ppiii', scores: { defense: 9 }, note: 'mesa' },
    { level: 'no-es', note: 'basura' },
    null,
  ]);
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].scores.defense, 9);
  assert.equal(parsed[0].scores.diagnosis, 0);
  assert.equal(parseRole('docente'), 'docente');
  assert.equal(parseRole('admin'), 'alumno');
  assert.equal(parseRole(undefined), 'alumno');
});

test('al borrar una ficha, la próxima no repite un número en uso', () => {
  let fichas = upsertFicha([], nextFicha([])!);
  fichas = upsertFicha(fichas, nextFicha(fichas)!);
  fichas = removeFicha(fichas, 'ficha-1');
  const created = nextFicha(fichas)!;
  assert.equal(created.id, 'ficha-1');
  assert.equal(upsertFicha(fichas, created).length, 2);
});
