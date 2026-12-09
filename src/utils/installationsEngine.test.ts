import test from 'node:test';
import assert from 'node:assert/strict';
import { selectCopperSectionMm2, thermalSelectivity, voltageDrop } from './installationsEngine';
import {
  INSTALLATIONS_QUIZ,
  INSTALLATIONS_SYLLABUS,
  INSTALLATIONS_WORKED_PROBLEMS,
} from '../data/installationsBookData';

test('16 A on 30 m of 2.5 mm² single-phase drops 8.64 V (3.93% of 220 V)', () => {
  const drop = voltageDrop({
    currentA: 16,
    lengthM: 30,
    sectionMm2: 2.5,
    system: 'single-phase',
    voltageV: 220,
    powerFactor: 1,
    use: 'lighting',
  });
  assert.ok(Math.abs(drop.dropV - 8.64) < 1e-6);
  assert.ok(Math.abs(drop.dropPct - (8.64 / 220) * 100) < 1e-6);
  assert.equal(drop.acceptable, false);
  assert.equal(drop.limitPct, 3);
});

test('copper section steps at the didactic PVC ampacity boundaries', () => {
  assert.equal(selectCopperSectionMm2(16), 2.5);
  assert.equal(selectCopperSectionMm2(21), 2.5);
  assert.equal(selectCopperSectionMm2(21.1), 4);
  assert.equal(selectCopperSectionMm2(100), null);
});

test('thermal selectivity is none, partial or total by the 1.6 and 2.5 ratios', () => {
  assert.equal(thermalSelectivity(16, 16), 'none');
  assert.equal(thermalSelectivity(20, 16), 'none');
  assert.equal(thermalSelectivity(32, 16), 'partial');
  assert.equal(thermalSelectivity(40, 16), 'total');
});

test('installations book data is internally consistent', () => {
  assert.ok(INSTALLATIONS_SYLLABUS.length >= 4);
  assert.ok(INSTALLATIONS_WORKED_PROBLEMS.length >= 3);
  assert.ok(INSTALLATIONS_QUIZ.length >= 6);
});
