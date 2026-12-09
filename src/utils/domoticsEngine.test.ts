import test from 'node:test';
import assert from 'node:assert/strict';
import { divertPvSurplus, scheduleLoads } from './domoticsEngine';
import { DOMOTICS_QUIZ, DOMOTICS_SYLLABUS } from '../data/domoticsBookData';

test('overlapping heater and lights peak at 2100 W and use 6.4 kWh', () => {
  const day = scheduleLoads([
    { id: 'heater', watts: 2000, startHour: 18, hours: 3 },
    { id: 'lights', watts: 100, startHour: 19, hours: 4 },
  ]);
  assert.equal(day.energyKwhPerDay, 6.4);
  assert.equal(day.peakW, 2100);
  assert.equal(day.peakHour, 19);
  assert.equal(day.hourlyW[18], 2000);
  assert.equal(day.hourlyW[21], 100);
});

test('PV surplus charges the battery before the deferrable heater', () => {
  const flowing = divertPvSurplus({
    pvW: 3000,
    servedLoadW: 500,
    chargerW: 1500,
    batterySocPct: 50,
    batterySocMaxPct: 100,
    heaterRatingW: 2000,
  });
  assert.equal(flowing.surplusW, 2500);
  assert.equal(flowing.chargeW, 1500);
  assert.equal(flowing.heaterW, 1000);
  assert.equal(flowing.curtailedW, 0);
  assert.equal(flowing.gridImportW, 0);

  const full = divertPvSurplus({
    pvW: 3000,
    servedLoadW: 500,
    chargerW: 1500,
    batterySocPct: 100,
    batterySocMaxPct: 100,
    heaterRatingW: 2000,
  });
  assert.equal(full.chargeW, 0);
  assert.equal(full.heaterW, 2000);
  assert.equal(full.curtailedW, 500);
});

test('domotics syllabus is present', () => {
  assert.ok(DOMOTICS_SYLLABUS.length >= 4);
  assert.ok(DOMOTICS_QUIZ.length >= 6);
});
