import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateInclinedSurfaceRadiation,
  calculateMechanicsAndThermalExpansion,
  calculateOffGridAndHybridSizing,
  generatePreventiveMaintenancePlan,
  getOptimalTiltRecommendation,
} from './solarManualEngine';

test('getOptimalTiltRecommendation follows Edita manual latitude rules and snow/drainage guards', () => {
  // San Juan ~31.5°S -> winter/annual = 41.5° Norte; summer = 31.5° Norte
  const sjAnnual = getOptimalTiltRecommendation(31.5, 'annual', false, 'south');
  assert.equal(sjAnnual.recommendedTiltDeg, 41.5);
  assert.equal(sjAnnual.orientationCardinal, 'Norte');
  assert.equal(sjAnnual.minDrainageWarning, false);

  // Low latitude (<16°) enforces drainage slope > 15°
  const tropical = getOptimalTiltRecommendation(3, 'summer', false, 'south');
  assert.equal(tropical.recommendedTiltDeg, 16);
  assert.equal(tropical.minDrainageWarning, true);

  // Snow zone enforces >= 45°
  const cordillera = getOptimalTiltRecommendation(28, 'summer', true, 'south');
  assert.equal(cordillera.recommendedTiltDeg, 45);
  assert.equal(cordillera.snowZoneApplied, true);
});

test('calculateInclinedSurfaceRadiation computes S_module and azimuth penalty', () => {
  // S_hor = 5.0 kWh/m2, alpha = 40°, beta = 35° -> sin(75°)/sin(40°) ≈ 1.5028 -> S_mod ≈ 7.51
  const res = calculateInclinedSurfaceRadiation(5.0, 40, 35, 0);
  assert.ok(res.sModuleKwhM2 > 7.45 && res.sModuleKwhM2 < 7.6);
  assert.equal(res.azimuthLossPct, 0);
  assert.equal(res.opticalWarning, null);

  // 30° azimuth deviation -> 6% loss (0.2% per degree)
  const offAz = calculateInclinedSurfaceRadiation(5.0, 40, 35, 30);
  assert.equal(offAz.azimuthLossPct, 6);
  assert.ok(offAz.effectiveModuleKwhM2 < res.effectiveModuleKwhM2);

  // Extreme shallow angle causes >60° incidence optical warning
  const grazing = calculateInclinedSurfaceRadiation(5.0, 12, 10, 45);
  assert.ok(grazing.opticalWarning !== null);
});

test('calculateOffGridAndHybridSizing computes Cn, regulator max(IG, IC), charger & genset accurately', () => {
  const res = calculateOffGridAndHybridSizing({
    dailyDemandWh: 4800,
    autonomyDays: 5,
    systemVoltageV: 24,
    dodFraction: 0.5,
    nonMpptMismatchLoss: false,
    moduleShortCircuitIscA: 10,
    parallelStrings: 4,
    dcLoadPowerW: 240,
    acLoadPowerW: 2300,
    acVoltageV: 230,
    gensetHeavyDuty: true,
  });

  // Cn = (4800 * 5) / (24 * 0.5) = 2000 Ah
  assert.equal(res.batteryNominalAh, 2000);
  // Charger 10–20% of 2000 Ah = 200–400 A
  assert.equal(res.chargerMinA, 200);
  assert.equal(res.chargerMaxA, 400);
  // IG = 10 * 4 = 40 A; IC = 240/24 + 2300/230 = 10 + 10 = 20 A -> regulator max = 40 A
  assert.equal(res.regulatorGenCurrentA, 40);
  assert.equal(res.regulatorLoadCurrentA, 20);
  assert.equal(res.regulatorMinRatingA, 40);
  // Inverter continuous = 1.2 * 2540 = 3048 W; DC window 24V ± 15% = 20.4–27.6 V
  assert.equal(res.inverterContinuousMinW, 3048);
  assert.equal(res.inverterDcMinV, 20.4);
  assert.equal(res.inverterDcMaxV, 27.6);
  assert.equal(res.directBatteryWiringRequired, true);
  // Heavy duty genset = 1.6 * 2540 = 4064 W
  assert.equal(res.gensetFactor, 1.6);
  assert.equal(res.gensetMinPowerW, 4064);
});

test('calculateMechanicsAndThermalExpansion compares aluminum vs steel thermal expansion and wind force', () => {
  const al = calculateMechanicsAndThermalExpansion(150, 10, 30, 'aluminum', 10, 50);
  const steel = calculateMechanicsAndThermalExpansion(150, 10, 30, 'galvanized-steel', 10, 50);

  // ΔL = 23e-6 * 10 m * 50°C = 0.0115 m = 11.5 mm
  assert.equal(al.deltaLMm, 11.5);
  // Steel ΔL = 12e-6 * 10 * 50 = 6.0 mm
  assert.equal(steel.deltaLMm, 6);
  assert.equal(al.meets150KmhRequirement, true);
  assert.ok(al.windForceN > 5000);
});

test('generatePreventiveMaintenancePlan enforces exact 6m vs 12m thresholds from manual §2.1.1', () => {
  const smallOffgrid = generatePreventiveMaintenancePlan('offgrid', 600, 1000);
  assert.equal(smallOffgrid.generalInspectionMonths, 12);

  const largeOffgrid = generatePreventiveMaintenancePlan('offgrid', 1500, 5000);
  assert.equal(largeOffgrid.generalInspectionMonths, 6);
  assert.equal(largeOffgrid.annualOmCostLowUsd, 50);
  assert.equal(largeOffgrid.annualOmCostHighUsd, 150);

  const smallHybridWind = generatePreventiveMaintenancePlan('offgrid-wind', 500, 2000);
  assert.equal(smallHybridWind.generalInspectionMonths, 6);

  const smallGrid = generatePreventiveMaintenancePlan('grid-tied', 3300, 4000);
  assert.equal(smallGrid.generalInspectionMonths, 12);

  const largeGrid = generatePreventiveMaintenancePlan('grid-tied', 10000, 10000);
  assert.equal(largeGrid.generalInspectionMonths, 6);
});
