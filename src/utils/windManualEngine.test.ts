import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAirDensity,
  calculateRayleighAnnualEnergy,
  calculateWindEconomicsAndFootprint,
  calculateWindHouseholdSizing,
  calculateWindResourcePhysics,
  evaluateObstacleTurbulence,
  kmhToMs,
  msToKmh,
} from './windManualEngine';
import { INTI_HOUSEHOLD_LOAD_TEMPLATE } from '../data/windManualBookData';

test('unit conversions km/h <-> m/s match INTI 3.6 factor', () => {
  assert.equal(kmhToMs(18), 5);
  assert.equal(kmhToMs(36), 10);
  assert.equal(msToKmh(5), 18);
});

test('air density equals 1.225 kg/m³ at 15 °C sea level and drops at altitude', () => {
  const seaLevel = calculateAirDensity(0, 15);
  assert.equal(seaLevel, 1.225);

  const andeanValley = calculateAirDensity(2500, 15);
  assert.ok(andeanValley < 0.96 && andeanValley > 0.88);
});

test('cubic wind law doubles wind -> 8x power and matches 7 m / 10 kW scale', () => {
  const v5 = calculateWindResourcePhysics(5, 7, 0, 15, 0.35);
  const v10 = calculateWindResourcePhysics(10, 7, 0, 15, 0.35);

  assert.equal(Math.round(v10.rawWindPowerW / v5.rawWindPowerW), 8);
  assert.ok(v10.modernSystemPowerW > 7500 && v10.modernSystemPowerW < 10000);
});

test('Ehrlich 2H x 20H obstacle wake rule triggers turbulence inside bubble and clears beyond 150 m', () => {
  const treeHeight = 10;
  const inside = evaluateObstacleTurbulence({
    obstacleHeightM: treeHeight,
    distanceDownwindM: 80, // <= 200 m (20H)
    towerHubHeightM: 14, // < 20 m (2H)
    baseWindSpeedMs: 6.5,
  });

  assert.equal(inside.wakeHeightM, 20);
  assert.equal(inside.upwindZoneM, 20);
  assert.equal(inside.downwindZoneM, 200);
  assert.equal(inside.insideTurbulentBubble, true);
  assert.equal(inside.recommendedMinTowerM, 22);
  assert.ok(inside.powerPenaltyPct > 20);

  const clearedByHeight = evaluateObstacleTurbulence({
    obstacleHeightM: treeHeight,
    distanceDownwindM: 80,
    towerHubHeightM: 22,
    baseWindSpeedMs: 6.5,
  });
  assert.equal(clearedByHeight.insideTurbulentBubble, false);
  assert.equal(clearedByHeight.powerPenaltyPct, 0);

  const clearedByDistance = evaluateObstacleTurbulence({
    obstacleHeightM: treeHeight,
    distanceDownwindM: 160,
    towerHubHeightM: 12,
    baseWindSpeedMs: 6.5,
  });
  assert.equal(clearedByDistance.ignoredByDistance, true);
  assert.equal(clearedByDistance.insideTurbulentBubble, false);
});

test('Rayleigh EAP curve exceeds 2,000 kWh/yr threshold around 5.5–6 m/s on INTI reference class turbine', () => {
  const at4 = calculateRayleighAnnualEnergy(4, 750);
  const at6 = calculateRayleighAnnualEnergy(6, 750);

  assert.ok(at4.annualEnergyKwh < 2000);
  assert.equal(at4.viableOver2000Kwh, false);
  assert.ok(at6.annualEnergyKwh >= 2000);
  assert.equal(at6.viableOver2000Kwh, true);
});

test('INTI 4-person household template computes exact 5,020 Wh/day energy and >5 kW surge', () => {
  const res = calculateWindHouseholdSizing(INTI_HOUSEHOLD_LOAD_TEMPLATE, 3, 24, 0.55, 1500);

  assert.equal(res.dailyEnergyWh, 5020);
  assert.equal(res.monthlyEnergyKwh, 150.6);
  assert.ok(res.totalNominalPowerW >= 1796);
  assert.ok(res.totalPeakSurgeW >= 5236);
  assert.equal(res.inverterContinuousW, 2300);
  assert.equal(res.dumpLoadMinW, 1875);
});

test('utility LCOE drops significantly from 7.2 m/s to 9.3 m/s and water saved is ~1.5 L/kWh', () => {
  const mod = calculateWindEconomicsAndFootprint(1000, 7.2, 51);
  const high = calculateWindEconomicsAndFootprint(1000, 9.3, 51);

  assert.ok(high.utilityLcoeCentsKwh < mod.utilityLcoeCentsKwh * 0.65);
  assert.ok(mod.waterSavedLitersYear > 1_000_000);
  assert.ok(mod.permanentLandHa < 0.5);
});
