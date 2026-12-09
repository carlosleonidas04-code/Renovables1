import test from 'node:test';
import assert from 'node:assert/strict';
import {
  asReceivedLowerHeatingValueMjPerKg,
  mixCarbonNitrogen,
  sizeRuralDigester,
  usefulBoilerHeatMj,
} from './biomassEngine';
import { BIOMASS_QUIZ, BIOMASS_SYLLABUS, BIOMASS_WORKED_PROBLEMS } from '../data/biomassBookData';

test('as-received LHV drops wood from 18 MJ/kg dry to 13.9114 MJ/kg at 20% moisture', () => {
  const pci = asReceivedLowerHeatingValueMjPerKg(18, 0.2);
  assert.ok(Math.abs(pci - 13.9114) < 1e-6);
  const boiler = usefulBoilerHeatMj(100, 18, 0.2, 0.8);
  assert.ok(Math.abs(boiler.usefulMj - 1112.912) < 1e-4);
});

test('cattle plus straw lands inside the 20–30 C/N window', () => {
  const mix = mixCarbonNitrogen([
    { feedstockId: 'cattle', freshKg: 100 },
    { feedstockId: 'straw', freshKg: 10 },
  ]);
  assert.ok(Math.abs(mix.carbonKg - 12.5) < 1e-9);
  assert.ok(Math.abs(mix.nitrogenKg - 0.45) < 1e-9);
  assert.ok(mix.ratio !== null && Math.abs(mix.ratio - 12.5 / 0.45) < 1e-9);
  assert.equal(mix.band, 'optimal');
  assert.equal(
    mixCarbonNitrogen([{ feedstockId: 'poultry', freshKg: 50 }]).band,
    'nitrogen-rich'
  );
});

test('FAO-scale cattle digester: 100 kg/day, 1:1 water, 30 d HRT yields 6 m³ and 4 m³ biogas', () => {
  const result = sizeRuralDigester({
    feedstockId: 'cattle',
    freshKgPerDay: 100,
    waterToFreshRatio: 1,
    hrtDays: 30,
    methaneFraction: 0.6,
    thermalEfficiency: 0.55,
    electricalEfficiency: 0.3,
    vsDestruction: 0.5,
  });
  assert.ok(Math.abs(result.slurryM3PerDay - 0.2) < 1e-9);
  assert.ok(Math.abs(result.digesterVolumeM3 - 6) < 1e-9);
  assert.ok(Math.abs(result.biogasM3PerDay - 4) < 1e-9);
  assert.ok(Math.abs(result.methaneM3PerDay - 2.4) < 1e-9);
  assert.ok(Math.abs(result.energyMjPerDay - 85.92) < 1e-6);
  assert.ok(Math.abs(result.thermalKwhPerDay - (85.92 * 0.55) / 3.6) < 1e-6);
  assert.ok(Math.abs(result.electricalKwhPerDay - 7.16) < 1e-6);
  assert.ok(Math.abs(result.digestateKgPerDay - 92.5) < 1e-9);
});

test('biomass syllabus, problems and quiz are complete and keyed', () => {
  assert.ok(BIOMASS_SYLLABUS.length >= 4);
  assert.ok(BIOMASS_WORKED_PROBLEMS.length >= 3);
  assert.ok(BIOMASS_QUIZ.length >= 6);
  for (const question of BIOMASS_QUIZ) {
    assert.ok(question.correctIndex >= 0 && question.correctIndex < question.options.length);
  }
});
