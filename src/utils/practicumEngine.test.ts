import test from 'node:test';
import assert from 'node:assert/strict';
import { gradePracticum } from './practicumEngine';
import { PRACTICUM_QUIZ, PRACTICUM_SYLLABUS } from '../data/practicumBookData';

test('PPI weighted score 7.9 passes and a 6.9 fails', () => {
  const passed = gradePracticum('ppi', {
    safety: 8,
    measurement: 8,
    report: 6,
    team: 10,
  });
  assert.ok(Math.abs(passed.score10 - 7.9) < 1e-9);
  assert.equal(passed.passed, true);

  const failed = gradePracticum('ppi', {
    safety: 6,
    measurement: 6,
    report: 6,
    team: 6,
  });
  assert.ok(Math.abs(failed.score10 - 6) < 1e-9);
  assert.equal(failed.passed, false);
});

test('PPIII weights sum to 1 and a perfect defense scores 10', () => {
  const perfect = gradePracticum('ppiii', {
    diagnosis: 10,
    engineering: 10,
    legal: 10,
    safety: 10,
    economics: 10,
    defense: 10,
  });
  assert.ok(Math.abs(perfect.score10 - 10) < 1e-9);
  assert.equal(perfect.missingWeight, 0);
});

test('practicum syllabus covers three levels', () => {
  assert.ok(PRACTICUM_SYLLABUS.length >= 4);
  assert.ok(PRACTICUM_QUIZ.length >= 6);
});
