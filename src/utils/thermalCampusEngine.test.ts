import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COLLECTOR_CURVES,
  SAN_JUAN_LATITUDE_DEG,
  SUMMER_SOLSTICE_DECLINATION_DEG,
  WINTER_SOLSTICE_DECLINATION_DEG,
  collectorEfficiency,
  dailyConductionLoadKwh,
  overhangShadeFraction,
  solarNoonAltitudeDeg,
  windowSolarGainKwh,
} from './thermalCampusEngine';
import { THERMAL_QUIZ, THERMAL_SYLLABUS } from '../data/thermalBookData';

test('San Juan noon altitude is ~82° in December and ~35° in June', () => {
  const summer = solarNoonAltitudeDeg(SAN_JUAN_LATITUDE_DEG, SUMMER_SOLSTICE_DECLINATION_DEG);
  const winter = solarNoonAltitudeDeg(SAN_JUAN_LATITUDE_DEG, WINTER_SOLSTICE_DECLINATION_DEG);
  assert.ok(Math.abs(summer - 81.95) < 1e-6);
  assert.ok(Math.abs(winter - 35.05) < 1e-6);
});

test('a 0.60 m overhang shades a high sun more than a low sun', () => {
  const summer = overhangShadeFraction(81.95, 0.6, 1.2);
  const winter = overhangShadeFraction(35.05, 0.6, 1.2);
  assert.ok(summer < 0.1);
  assert.ok(winter > 0.7);
  assert.ok(winter < 1);
});

test('evacuated tube beats the flat plate only when ΔT/G is high', () => {
  const [flat, evacuated] = COLLECTOR_CURVES;
  const hot = collectorEfficiency(evacuated, 600, 70, 20) - collectorEfficiency(flat, 600, 70, 20);
  const mild = collectorEfficiency(flat, 900, 30, 20) - collectorEfficiency(evacuated, 900, 30, 20);
  assert.ok(hot > 0);
  assert.ok(mild > 0);
  assert.ok(Math.abs(collectorEfficiency(flat, 600, 70, 20) - 0.458333) < 1e-4);
});

test('conduction load and shaded window gain are energies, not powers', () => {
  assert.ok(Math.abs(dailyConductionLoadKwh(80, 20, 8) - 23.04) < 1e-9);
  const open = windowSolarGainKwh(0.6, 500, 2, 4, 0);
  const shaded = windowSolarGainKwh(0.6, 500, 2, 4, 0.5);
  assert.ok(Math.abs(open - 2.4) < 1e-9);
  assert.ok(Math.abs(shaded - 1.2) < 1e-9);
});

test('thermal syllabus and quiz are keyed', () => {
  assert.ok(THERMAL_SYLLABUS.length >= 4);
  assert.ok(THERMAL_QUIZ.length >= 6);
  for (const question of THERMAL_QUIZ) {
    assert.ok(question.correctIndex >= 0 && question.correctIndex < question.options.length);
  }
});
