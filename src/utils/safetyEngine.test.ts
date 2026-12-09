import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LOTO_STEPS,
  assessRisk,
  isLiveWorkAboveElv,
  workAtHeightRequiresHarness,
} from './safetyEngine';
import { SAFETY_QUIZ, SAFETY_SYLLABUS } from '../data/safetyBookData';

test('IPER score is P×S and the band forces a minimum control tier', () => {
  assert.deepEqual(assessRisk(1, 2), { score: 2, band: 'low', minimumControl: 'epp' });
  assert.equal(assessRisk(2, 4).band, 'medium');
  assert.equal(assessRisk(4, 4).minimumControl, 'engineering');
  assert.equal(assessRisk(4, 5).band, 'critical');
  assert.equal(assessRisk(4, 5).minimumControl, 'eliminate');
});

test('harness starts at 2.00 m and live work starts above 50 V AC or 120 V DC', () => {
  assert.equal(workAtHeightRequiresHarness(1.99), false);
  assert.equal(workAtHeightRequiresHarness(2), true);
  assert.equal(isLiveWorkAboveElv(50, 0), false);
  assert.equal(isLiveWorkAboveElv(51, 0), true);
  assert.equal(isLiveWorkAboveElv(0, 120), false);
  assert.equal(isLiveWorkAboveElv(0, 121), true);
  assert.equal(LOTO_STEPS.length, 5);
});

test('safety syllabus is present', () => {
  assert.ok(SAFETY_SYLLABUS.length >= 4);
  assert.ok(SAFETY_QUIZ.length >= 6);
});
