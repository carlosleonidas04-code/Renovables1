import test from 'node:test';
import assert from 'node:assert/strict';
import {
  autonomyHours,
  curtailmentAvoidedMwh,
  deliveredAcKwh,
  nominalBatteryKwh,
  usableBatteryKwh,
} from './bessCampusEngine';
import { BESS_QUIZ, BESS_SYLLABUS } from '../data/bessBookData';

test('48 V · 100 Ah at 80% DoD is 3.84 kWh before the inverter', () => {
  const nominal = nominalBatteryKwh(48, 100);
  assert.ok(Math.abs(nominal - 4.8) < 1e-9);
  const usable = usableBatteryKwh(nominal, 0.8);
  assert.ok(Math.abs(usable - 3.84) < 1e-9);
  const ac = deliveredAcKwh(usable, 0.94);
  assert.ok(Math.abs(ac - 3.6096) < 1e-9);
  const hours = autonomyHours(ac, 0.32);
  assert.ok(hours !== null && Math.abs(hours - 3.6096 / 0.32) < 1e-9);
  assert.equal(autonomyHours(ac, 0), null);
});

test('a 40 MWh bank avoids curtailment that a plant without storage throws away', () => {
  const compared = curtailmentAvoidedMwh(40);
  assert.ok(compared.withoutMwh > compared.withMwh);
  assert.ok(compared.avoidedMwh > 0);
  const none = curtailmentAvoidedMwh(0);
  assert.ok(Math.abs(none.avoidedMwh) < 1e-9);
});

test('bess syllabus and quiz are keyed', () => {
  assert.ok(BESS_SYLLABUS.length >= 4);
  assert.ok(BESS_QUIZ.length >= 6);
});
