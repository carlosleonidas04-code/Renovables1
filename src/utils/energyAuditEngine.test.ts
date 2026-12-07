import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARG_GRID_EMISSION_FACTOR_KG_CO2_PER_KWH,
  calculateElectricChainLosses,
  calculateFinancialMetrics,
  calculateHouseholdUreSavings,
  calculateMotorAndVfdPerformance,
  calculatePowerFactorCorrection,
} from './energyAuditEngine';
import {
  AUDIT_MANUAL_REFERENCE,
  AVIARIA_AUDIT_ACTIONS,
  URE_AUDIT_SYLLABUS,
  URE_DOCENTE_REFERENCE,
  URE_MASTERY_QUIZ,
  URE_WORKED_PROBLEMS,
} from '../data/energyAuditBookData';

test('ANDI Fig. 2 fossil electricity loss chain delivers ~22.8% (~23%) useful energy at baseline and improves with mitigation', () => {
  const baseline = calculateElectricChainLosses({
    combinedCycleGeneration: false,
    hvdcTransmission: false,
    distributionReinforcement: false,
    endUseEfficiency: false,
  });

  assert.ok(Math.abs(baseline.usefulEnergyPct - 22.8) < 0.1);
  assert.ok(Math.abs(baseline.totalLossesPct - 77.2) < 0.1);

  const mitigated = calculateElectricChainLosses({
    combinedCycleGeneration: true,
    hvdcTransmission: true,
    distributionReinforcement: true,
    endUseEfficiency: true,
  });
  assert.ok(mitigated.usefulEnergyPct > 40);
  assert.ok(mitigated.gainVsBaselineMultiplier > 1.9);
});

test('ABB Power Factor worked example (300 kW @ 480 V, 0.80 -> 0.93) matches 106–108 kVAr and 452 A -> 388 A drop', () => {
  const pf = calculatePowerFactorCorrection({
    activePowerKw: 300,
    voltageV: 480,
    cosPhiInitial: 0.8,
    cosPhiTarget: 0.93,
  });

  assert.ok(pf.capacitorBankKvar > 105 && pf.capacitorBankKvar < 109);
  assert.ok(Math.abs(pf.lineCurrentInitialA - 451) < 2);
  assert.ok(Math.abs(pf.lineCurrentTargetA - 388) < 2);
  assert.ok(pf.lineLossReductionPct > 25);
  assert.equal(pf.penaltyAvoided, true);
});

test('Motor synchronous speed (50 Hz 4-pole = 1500 rpm, 60 Hz 4-pole = 1800 rpm) and VFD cubic power savings', () => {
  const arMotor = calculateMotorAndVfdPerformance({
    ratedPowerKw: 15,
    poles: 4,
    frequencyHz: 50,
    loadPct: 85,
    vfdSpeedPct: 88.9, // ~1600/1800 ratio from Esperanza case
    poorlyRewound: false,
    annualHours: 4000,
    tariffUsdPerKwh: 0.25,
  });

  assert.equal(arMotor.synchronousRpm, 1500);
  assert.equal(arMotor.oversizingStatus, 'óptimo (5–15% reserva)');
  assert.ok(arMotor.vfdPowerKw < arMotor.baselinePowerKw * 0.72);
  assert.ok(arMotor.annualKwhSaved > 10000);

  const oversizedRewound = calculateMotorAndVfdPerformance({
    ratedPowerKw: 15,
    poles: 4,
    frequencyHz: 60,
    loadPct: 60,
    vfdSpeedPct: 100,
    poorlyRewound: true,
    annualHours: 4000,
    tariffUsdPerKwh: 0.25,
  });
  assert.equal(oversizedRewound.synchronousRpm, 1800);
  assert.equal(oversizedRewound.oversizingStatus, 'sobredimensionado (>25%)');
  assert.equal(oversizedRewound.efficiencyPct, 82);
});

test('Financial evaluation computes positive VAN, exact IRR (TIR), and discounted payback', () => {
  const luzYEnergia = calculateFinancialMetrics({
    capexUsd: 13824.88,
    annualGrossSavingsUsd: 4927.5,
    annualOmUsd: 0,
    years: 10,
    discountRatePct: 3,
  });

  assert.ok(luzYEnergia.viable);
  assert.ok(luzYEnergia.vanUsd > 28000);
  assert.ok((luzYEnergia.tirPct ?? 0) > 30);
  assert.ok((luzYEnergia.simplePaybackYears ?? 99) < 3);

  // Banco Ahorro negative mid-life trafo retrofit over 10-yr horizon
  const bancoAhorroShort = calculateFinancialMetrics({
    capexUsd: 15000,
    annualGrossSavingsUsd: 1482.75,
    annualOmUsd: 0,
    years: 10,
    discountRatePct: 3,
  });
  assert.equal(bancoAhorroShort.viable, false);
  assert.ok(bancoAhorroShort.vanUsd < 0);
});

test('MINEM Argentine URE household baseline reproduces ~1,147 kWh/yr and ~610 kg CO2/yr savings plus 24% pilot reduction', () => {
  const ure = calculateHouseholdUreSavings({
    lampCount: 10,
    oldLampW: 60,
    newLampW: 18,
    lampHoursPerDay: 5,
    upgradeFridgeDtoA: true,
    upgradeAcDtoA: true,
    acSetpointC: 24,
    dirtyAcFilter: false,
    eliminateStandby: false,
    eliminateGasPilot: true,
    monthlyBaseElectricityKwh: 300,
  });

  assert.ok(Math.abs(ure.totalElectricitySavedKwhYr - 1146.5) < 1);
  assert.ok(
    Math.abs(
      ure.co2AvoidedKgYr - 1146.5 * ARG_GRID_EMISSION_FACTOR_KG_CO2_PER_KWH
    ) < 1
  );
  assert.ok(Math.abs(ure.co2AvoidedKgYr - 610) < 2);
  assert.ok(Math.abs(ure.gasPilotSavingsPct - 24.39) < 0.2);

  // Lowering AC setpoint to 20°C and dirty filter creates 28% + 10% = 38% penalty on 430 kWh = 163.4 kWh
  const badHabit = calculateHouseholdUreSavings({
    lampCount: 10,
    oldLampW: 60,
    newLampW: 18,
    lampHoursPerDay: 5,
    upgradeFridgeDtoA: true,
    upgradeAcDtoA: true,
    acSetpointC: 20,
    dirtyAcFilter: true,
    eliminateStandby: false,
    eliminateGasPilot: false,
    monthlyBaseElectricityKwh: 300,
  });
  assert.ok(Math.abs(badHabit.acHabitPenaltyKwhYr - 430 * 0.38) < 0.5);
});

test('energyAuditBookData includes 5 modules, AVIARIA audit actions, 6 worked problems, 10 quiz items, and bibliographic references', () => {
  assert.equal(URE_AUDIT_SYLLABUS.length, 5);
  assert.equal(AVIARIA_AUDIT_ACTIONS.length, 6);
  assert.equal(URE_WORKED_PROBLEMS.length, 6);
  assert.equal(URE_MASTERY_QUIZ.length, 10);
  assert.ok(AUDIT_MANUAL_REFERENCE.includes('ANDI / BCIE'));
  assert.ok(URE_DOCENTE_REFERENCE.includes('MINEM'));
});
