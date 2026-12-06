import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOhmsLaw,
  calculatePvModulePoint,
  generateIvCurve,
  calculatePvResidentialSizing,
  calculateSolarThermal,
  calculateWindPower,
  calculateHydroPower,
  simulateBessDispatch,
  calculateDecisionScore,
} from './energyPhysics';
import {
  SUBJECTS,
  SEVEN_DAY_PLAN,
  DIAGNOSTIC_QUESTIONS,
  THREE_YEAR_OVERVIEW,
  YEAR1_SYNTHESIS_SIGNALS,
  YEAR2_SYNTHESIS_SIGNALS,
  YEAR3_SYNTHESIS_SIGNALS,
} from '../data/curriculumData';
import { SUBJECT_ENRICHMENTS } from '../data/subjectEnrichment';
import {
  computeMultiTechDispatchProfile,
  computePaybackComparisonSeries,
  computePowerFactorAndDrop,
  computePvDegradationSeries,
} from './curriculumCharts';

test('calculateOhmsLaw computes current, power, and breaker trip accurately', () => {
  const nominal = calculateOhmsLaw(48, 20, 16);
  assert.equal(nominal.currentA, 2.4);
  assert.equal(nominal.powerW, 115.2);
  assert.equal(nominal.isTripped, false);
  assert.ok(nominal.statusLabel.includes('Nominal'));

  const tripped = calculateOhmsLaw(220, 10, 16);
  assert.equal(tripped.currentA, 22);
  assert.equal(tripped.isTripped, true);
  assert.ok(tripped.statusLabel.includes('Disparo'));
});

test('calculatePvModulePoint models temperature derating and irradiance scaling', () => {
  const stc = calculatePvModulePoint(1000, 25, 30, 6, 1);
  assert.ok(stc.pmpW > 540 && stc.pmpW < 560);
  assert.ok(stc.vocV > 49 && stc.vocV < 51);

  const hotSummer = calculatePvModulePoint(1000, 65, 30, 6, 1);
  assert.ok(hotSummer.vocV < stc.vocV, 'Voc must drop as cell temperature rises');
  assert.ok(hotSummer.pmpW < stc.pmpW, 'Power must drop as cell temperature rises');

  const curve = generateIvCurve(stc.vocV, stc.iscA, stc.vmpV, stc.impA);
  assert.ok(curve.length > 20);
  assert.equal(curve[0].v, 0);
  assert.equal(curve[curve.length - 1].i, 0);
});

test('calculatePvResidentialSizing produces realistic San Juan panel sizing', () => {
  const sizing = calculatePvResidentialSizing(300, 5.8, 550, 0.78);
  assert.equal(sizing.dailyDemandKwh, 10);
  assert.ok(sizing.panelCount >= 4 && sizing.panelCount <= 6);
  assert.ok(sizing.annualGenerationKwh > 3000);
  assert.ok(sizing.annualCo2SavedKg > 1200);
});

test('calculateSolarThermal computes collector efficiency and tank heating', () => {
  const res = calculateSolarThermal(950, 3, 18, 22, 200);
  assert.ok(res.efficiencyPct > 55 && res.efficiencyPct < 80);
  assert.ok(res.tankFinalTempC > 45);
  assert.ok(res.solarFractionPct >= 70);
});

test('calculateWindPower demonstrates cubic scaling and cut-out protection', () => {
  const v5 = calculateWindPower(5, 20, 0.42);
  const v10 = calculateWindPower(10, 20, 0.42);
  assert.ok(
    Math.abs(v10.electricalPowerKw / v5.electricalPowerKw - 8) < 0.05,
    'Doubling wind speed in MPPT region yields ~8x power'
  );

  const storm = calculateWindPower(27, 20, 0.42);
  assert.equal(storm.electricalPowerKw, 0);
  assert.ok(storm.regimeLabel.includes('Corte'));
});

test('calculateHydroPower computes hydraulic and electrical output', () => {
  const hydro = calculateHydroPower(2.5, 12, 0.82);
  assert.ok(hydro.hydraulicPowerKw > 290 && hydro.hydraulicPowerKw < 300);
  assert.ok(hydro.electricalPowerKw > 235 && hydro.electricalPowerKw < 250);
  assert.ok(hydro.homesPowered > 500);
});

test('simulateBessDispatch reduces curtailment as battery capacity increases', () => {
  const noBess = simulateBessDispatch(0, 1, false);
  const withBess = simulateBessDispatch(60, 1, false);
  assert.equal(noBess.hourly.length, 24);
  assert.ok(withBess.totalCurtailedMwh < noBess.totalCurtailedMwh);
  assert.ok(withBess.totalDeliveredMwh > noBess.totalDeliveredMwh);
});

test('calculateDecisionScore computes weighted average and verdict', () => {
  const high = calculateDecisionScore([
    { id: 'interest', weight: 0.3, score: 5 },
    { id: 'jobs', weight: 0.25, score: 4 },
    { id: 'schedule', weight: 0.2, score: 4 },
    { id: 'synergy', weight: 0.15, score: 5 },
    { id: 'cost', weight: 0.1, score: 4 },
  ]);
  assert.equal(high.weightedScore, 4.45);
  assert.ok(high.verdictTitle.includes('Alta compatibilidad'));
});

test('curriculum dataset covers all 30 subjects, 7 days, 5 diagnostics, and Years 1, 2 & 3 deep guides', () => {
  assert.equal(SUBJECTS.length, 30);
  const year1 = SUBJECTS.filter((s) => s.year === 1);
  const year2 = SUBJECTS.filter((s) => s.year === 2);
  const year3 = SUBJECTS.filter((s) => s.year === 3);
  assert.equal(year1.length, 11);
  assert.equal(year2.length, 9);
  assert.equal(year3.length, 10);
  assert.equal(SEVEN_DAY_PLAN.length, 7);
  assert.equal(DIAGNOSTIC_QUESTIONS.length, 5);
  assert.equal(YEAR1_SYNTHESIS_SIGNALS.length, 4);
  assert.equal(YEAR2_SYNTHESIS_SIGNALS.length, 4);
  assert.equal(YEAR3_SYNTHESIS_SIGNALS.length, 5);
  assert.equal(THREE_YEAR_OVERVIEW.length, 3);

  for (const subj of SUBJECTS) {
    assert.ok(subj.objectives && subj.objectives.length > 10, `${subj.name} missing objectives`);
    assert.ok(subj.units && subj.units.length >= 3, `${subj.name} missing unit syllabus`);
    assert.ok(subj.coreConcepts && subj.coreConcepts.length >= 2, `${subj.name} missing coreConcepts`);
    assert.ok(
      subj.trialActivity && subj.trialActivity.steps.length >= 1 && subj.trialActivity.totalMin >= 30,
      `${subj.name} missing timed trialActivity`
    );
    assert.ok(
      subj.selfCheckQuestions && subj.selfCheckQuestions.length >= 1,
      `${subj.name} missing selfCheckQuestions`
    );

    const enrich = SUBJECT_ENRICHMENTS[subj.id];
    assert.ok(enrich, `${subj.name} missing enrichment entry`);
    assert.ok(enrich.visualTitle.length > 5 && enrich.visualCaption.length > 10);
    assert.ok(enrich.workedExample.steps.length >= 2 && enrich.workedExample.result.length > 5);
    assert.ok(enrich.commonPitfall.length > 10 && enrich.regionalNote.length > 10);
    assert.equal(
      enrich.unitTakeaways.length,
      subj.units.length,
      `${subj.name} unitTakeaways count (${enrich.unitTakeaways.length}) must match units (${subj.units.length})`
    );
    assert.ok(
      subj.resources.length + enrich.additionalResources.length >= 2,
      `${subj.name} must have >= 2 theoretical resources`
    );
  }
});

test('multi-axis curriculum chart helpers produce valid quantitative curves', () => {
  const deg = computePvDegradationSeries(25, 0.55, 60, -0.35);
  assert.equal(deg.length, 6);
  assert.equal(deg[0].degradedPct, 100);
  assert.ok(deg[5].degradedPct > 85 && deg[5].degradedPct < 90);
  assert.ok(deg[5].hotDayPct < deg[5].degradedPct);

  const lowPf = computePowerFactorAndDrop(4.5, 0.72, 2.5, 30, 220);
  const goodPf = computePowerFactorAndDrop(4.5, 0.98, 6, 30, 220);
  assert.ok(lowPf.currentA > goodPf.currentA);
  assert.equal(lowPf.isDropAcceptable, false);
  assert.equal(goodPf.isDropAcceptable, true);

  const profile = computeMultiTechDispatchProfile();
  assert.equal(profile.length, 24);
  assert.equal(profile[0].solarPct, 0);
  assert.ok(profile[13].solarPct > 80);

  const payback = computePaybackComparisonSeries(0.14);
  assert.equal(payback.length, 11);
  assert.ok(payback[0].ureCumulativeUsd < 0);
  assert.ok(payback[10].ureCumulativeUsd > 0);
  assert.ok(payback[10].solarPvCumulativeUsd > 0);
});
