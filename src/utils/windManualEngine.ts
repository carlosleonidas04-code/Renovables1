// Pure Wind Resource, Siting, Aerodynamics, Off-Grid Sizing & Economics Engine
// Grounded in:
// 1. Manual "Eólica" (BUN-CA / PNUD / GEF / FOCER, 48 pp.)
// 2. "Guía de Divulgación: Generadores Eólicos" (INTI / MINCYT Argentina, 28 pp.)

export interface AirAndWindResult {
  windSpeedMs: number;
  windSpeedKmh: number;
  airDensityKgM3: number;
  kineticEnergyJm3: number;
  sweptAreaM2: number;
  rawWindPowerW: number;
  betzMaxPowerW: number;
  modernSystemPowerW: number;
  viabilityBadge: string;
}

export function kmhToMs(kmh: number): number {
  return Number((Math.max(0, kmh) / 3.6).toFixed(2));
}

export function msToKmh(ms: number): number {
  return Number((Math.max(0, ms) * 3.6).toFixed(1));
}

/**
 * Standard density 1.225 kg/m³ at 15 °C and 0 m elevation (BUN-CA p. 41).
 * Adjusts for elevation (barometric scale height) and ambient temperature.
 */
export function calculateAirDensity(elevationM: number, tempC: number): number {
  const safeElev = Math.max(0, Math.min(5500, elevationM));
  const tempK = Math.max(223.15, tempC + 273.15);
  const pressurePa = 101325 * Math.exp(-0.0001185 * safeElev);
  const rho = pressurePa / (287.05 * tempK);
  return Number(rho.toFixed(3));
}

/**
 * Computes swept-area power P = 0.5 * rho * A * v^3 (BUN-CA p. 41),
 * Betz ceiling (59.3%) and BUN-CA modern overall rotor+generator efficiency (~35%).
 */
export function calculateWindResourcePhysics(
  windSpeedMs: number,
  rotorDiameterM: number,
  elevationM = 0,
  tempC = 15,
  overallEfficiency = 0.35
): AirAndWindResult {
  const v = Math.max(0, windSpeedMs);
  const diameter = Math.max(0.5, rotorDiameterM);
  const radius = diameter / 2;
  const rho = calculateAirDensity(elevationM, tempC);
  const area = Math.PI * radius * radius;
  const kineticEnergyJm3 = 0.5 * rho * v * v;
  const rawWindPowerW = 0.5 * rho * area * v * v * v;
  const betzMaxPowerW = rawWindPowerW * (16 / 27); // ~0.5926
  const safeEta = Math.min(0.55, Math.max(0.1, overallEfficiency));
  const modernSystemPowerW = rawWindPowerW * safeEta;

  let viabilityBadge = '○ Recurso insuficiente (<3,5 m/s)';
  if (v >= 6) {
    viabilityBadge = '● Apto pequeña y gran escala (≥6 m/s)';
  } else if (v >= 5) {
    viabilityBadge = '● Apto pequeña eólica (>5 m/s · INTI)';
  } else if (v >= 3.5) {
    viabilityBadge = '▲ Umbral mínimo arranque pequeño (≥3,5 m/s)';
  }

  return {
    windSpeedMs: Number(v.toFixed(2)),
    windSpeedKmh: msToKmh(v),
    airDensityKgM3: rho,
    kineticEnergyJm3: Number(kineticEnergyJm3.toFixed(1)),
    sweptAreaM2: Number(area.toFixed(2)),
    rawWindPowerW: Math.round(rawWindPowerW),
    betzMaxPowerW: Math.round(betzMaxPowerW),
    modernSystemPowerW: Math.round(modernSystemPowerW),
    viabilityBadge,
  };
}

export interface ObstacleWakeInput {
  obstacleHeightM: number; // H
  distanceDownwindM: number; // D downwind (positive = leeward of obstacle)
  towerHubHeightM: number; // hub height above ground
  baseWindSpeedMs: number;
  roughnessAlpha?: number; // wind shear exponent (0.14 open pasture, 0.25 rural trees)
}

export interface ObstacleWakeResult {
  wakeHeightM: number; // 2 * H
  upwindZoneM: number; // 2 * H
  downwindZoneM: number; // 20 * H
  ignoredByDistance: boolean; // > 150 m
  insideTurbulentBubble: boolean;
  recommendedMinTowerM: number;
  adjustedWindSpeedMs: number;
  powerPenaltyPct: number;
  verdictLabel: string;
}

/**
 * INTI §4.3 (p. 23, Ehrlich 2010):
 * Obstacle of height H produces turbulence bubble of 2H height,
 * 2H upwind and 20H downwind. Obstacles >150 m away do not disturb flow.
 */
export function evaluateObstacleTurbulence(
  input: ObstacleWakeInput
): ObstacleWakeResult {
  const H = Math.max(1, input.obstacleHeightM);
  const D = Math.max(0, input.distanceDownwindM);
  const hub = Math.max(4, input.towerHubHeightM);
  const alpha = Math.max(0.1, Math.min(0.35, input.roughnessAlpha ?? 0.16));

  const wakeHeightM = 2 * H;
  const upwindZoneM = 2 * H;
  const downwindZoneM = 20 * H;
  const ignoredByDistance = D > 150;

  const insideHorizontalWake = !ignoredByDistance && D <= downwindZoneM;
  const insideTurbulentBubble = insideHorizontalWake && hub < wakeHeightM;
  const recommendedMinTowerM = ignoredByDistance ? hub : Number((wakeHeightM + 2).toFixed(1));

  // Wind shear boost vs 10 m meteorological reference
  const shearWind = input.baseWindSpeedMs * Math.pow(hub / 10, alpha);
  const turbulenceLossFactor = insideTurbulentBubble
    ? Math.max(0.65, 1 - 0.30 * (1 - Math.min(1, D / Math.max(1, downwindZoneM))))
    : 1;

  const adjustedWindSpeedMs = shearWind * turbulenceLossFactor;
  const unpenalizedPower = Math.pow(shearWind, 3);
  const actualPower = Math.pow(adjustedWindSpeedMs, 3);
  const powerPenaltyPct =
    unpenalizedPower > 0 ? Math.max(0, (1 - actualPower / unpenalizedPower) * 100) : 0;

  let verdictLabel = '● Fuera de burbuja turbulenta (flujo laminar)';
  if (ignoredByDistance) {
    verdictLabel = '● Distancia >150 m: el obstáculo no perturba la torre';
  } else if (insideTurbulentBubble) {
    verdictLabel = `✖ Dentro de burbuja turbulenta: elevar torre a ≥ ${recommendedMinTowerM} m o alejar > ${downwindZoneM.toFixed(0)} m`;
  }

  return {
    wakeHeightM: Number(wakeHeightM.toFixed(1)),
    upwindZoneM: Number(upwindZoneM.toFixed(1)),
    downwindZoneM: Number(downwindZoneM.toFixed(1)),
    ignoredByDistance,
    insideTurbulentBubble,
    recommendedMinTowerM,
    adjustedWindSpeedMs: Number(adjustedWindSpeedMs.toFixed(2)),
    powerPenaltyPct: Number(powerPenaltyPct.toFixed(1)),
    verdictLabel,
  };
}

export interface RayleighAepResult {
  meanWindSpeedMs: number;
  ratedPowerW: number;
  annualEnergyKwh: number;
  monthlyEnergyKwh: number;
  dailyEnergyKwh: number;
  capacityFactorPct: number;
  viableOver2000Kwh: boolean;
}

/**
 * Models INTI small-wind Rayleigh Annual Energy Production (Cap. 3 p. 17 reference table)
 * scaled by rated turbine capacity (reference unit ~700 W Cutral Có class) and cut-in/furling curve.
 */
export function calculateRayleighAnnualEnergy(
  meanWindSpeedMs: number,
  ratedPowerW: number,
  cutInMs = 2.8,
  ratedMs = 9.5,
  furlOutMs = 22
): RayleighAepResult {
  const vMean = Math.max(1.5, Math.min(14, meanWindSpeedMs));
  const pRated = Math.max(100, ratedPowerW);

  // Numerical Rayleigh integral with step 0.25 m/s across 0..25 m/s
  // Models INTI Cutral Có measured curve shape (cut-in ~2.8-3 m/s, peak at ~9.5 m/s, passive furling plateau ~70% to 22 m/s)
  let annualWh = 0;
  const dv = 0.25;
  for (let v = 0.125; v <= 25; v += dv) {
    // Rayleigh PDF: f(v) = (pi * v / (2 * vMean^2)) * exp(-pi/4 * (v/vMean)^2)
    const pdf =
      ((Math.PI * v) / (2 * vMean * vMean)) *
      Math.exp((-Math.PI / 4) * Math.pow(v / vMean, 2));

    let pW = 0;
    if (v >= cutInMs && v <= ratedMs) {
      const ratio = (v - cutInMs) / Math.max(0.5, ratedMs - cutInMs);
      // Smooth aerodynamic ramp matching INTI p. 19 curve (~45% rated at 6 m/s, ~83% at 8 m/s)
      pW = pRated * Math.pow(ratio, 1.32);
    } else if (v > ratedMs && v <= furlOutMs) {
      // Passive tail furling tapers output down smoothly toward ~70% of peak at high wind (INTI p. 19)
      const furlRatio = (v - ratedMs) / Math.max(1, furlOutMs - ratedMs);
      pW = pRated * (1 - 0.3 * furlRatio);
    } else if (v > furlOutMs) {
      pW = 0;
    }

    annualWh += pdf * pW * dv * 8760;
  }

  const annualEnergyKwh = annualWh / 1000;
  const monthlyEnergyKwh = annualEnergyKwh / 12;
  const dailyEnergyKwh = annualEnergyKwh / 365;
  const capacityFactorPct = (annualEnergyKwh / ((pRated / 1000) * 8760)) * 100;

  return {
    meanWindSpeedMs: Number(vMean.toFixed(1)),
    ratedPowerW: Math.round(pRated),
    annualEnergyKwh: Math.round(annualEnergyKwh),
    monthlyEnergyKwh: Number(monthlyEnergyKwh.toFixed(1)),
    dailyEnergyKwh: Number(dailyEnergyKwh.toFixed(2)),
    capacityFactorPct: Number(capacityFactorPct.toFixed(1)),
    viableOver2000Kwh: annualEnergyKwh >= 2000,
  };
}

export interface HouseholdApplianceItem {
  id: string;
  name: string;
  quantity: number;
  nominalW: number;
  surgeW: number;
  hoursPerDay: number;
}

export interface WindOffGridSizingSummary {
  totalNominalPowerW: number;
  totalPeakSurgeW: number;
  dailyEnergyWh: number;
  monthlyEnergyKwh: number;
  annualEnergyKwh: number;
  batteryBankKwh: number;
  batteryBankAh: number;
  inverterContinuousW: number;
  inverterSurgeW: number;
  dumpLoadMinW: number;
  systemVoltageV: 12 | 24 | 48;
  windVsPvRecommendation: string;
}

/**
 * Sizes isolated wind + battery system (INTI Cap. 2-3, pp. 10-16 + BUN-CA Cap. 5-6, pp. 11-15).
 * Includes 220V / 50 Hz Argentina inverter rules, dump-load resistor protection, and >10 kWh/day threshold.
 */
export function calculateWindHouseholdSizing(
  appliances: HouseholdApplianceItem[],
  autonomyDays: number,
  systemVoltageV: 12 | 24 | 48,
  dodFraction = 0.55,
  turbineRatedW = 1500
): WindOffGridSizingSummary {
  const totalNominalPowerW = appliances.reduce(
    (sum, a) => sum + Math.max(0, a.quantity) * Math.max(0, a.nominalW),
    0
  );
  const totalPeakSurgeW = appliances.reduce(
    (sum, a) =>
      sum + Math.max(0, a.quantity) * Math.max(a.nominalW, a.surgeW),
    0
  );
  const dailyEnergyWh = appliances.reduce(
    (sum, a) =>
      sum + Math.max(0, a.quantity) * Math.max(0, a.nominalW) * Math.max(0, a.hoursPerDay),
    0
  );

  const monthlyEnergyKwh = (dailyEnergyWh * 30) / 1000;
  const annualEnergyKwh = (dailyEnergyWh * 365) / 1000;

  const safeDays = Math.max(1, Math.min(10, autonomyDays));
  const safeDod = Math.max(0.3, Math.min(0.9, dodFraction));
  const inverterEff = 0.9;
  const batteryBankKwh = (dailyEnergyWh * safeDays) / (1000 * safeDod * inverterEff);
  const batteryBankAh = (batteryBankKwh * 1000) / systemVoltageV;

  // Argentine standard 220 V / 50 Hz pure sine inverter
  const inverterContinuousW = Math.ceil((totalNominalPowerW * 1.2) / 100) * 100;
  const inverterSurgeW = Math.max(totalPeakSurgeW, Math.round(totalNominalPowerW * 2));
  const dumpLoadMinW = Math.round(turbineRatedW * 1.25);

  const dailyKwh = dailyEnergyWh / 1000;
  const windVsPvRecommendation =
    dailyKwh >= 10
      ? '● Demanda ≥10 kWh/día: según BUN-CA (Cap. 5), un sistema eólico centralizado/comunitario resulta más competitivo que PV individual si v ≥ 5 m/s.'
      : '● Demanda <10 kWh/día: rango típico residencial; un esquema híbrido Solar FV + Eólica nocturna reduce hasta 40% el banco de baterías.';

  return {
    totalNominalPowerW: Math.round(totalNominalPowerW),
    totalPeakSurgeW: Math.round(totalPeakSurgeW),
    dailyEnergyWh: Math.round(dailyEnergyWh),
    monthlyEnergyKwh: Number(monthlyEnergyKwh.toFixed(1)),
    annualEnergyKwh: Math.round(annualEnergyKwh),
    batteryBankKwh: Number(batteryBankKwh.toFixed(2)),
    batteryBankAh: Math.round(batteryBankAh),
    inverterContinuousW,
    inverterSurgeW,
    dumpLoadMinW,
    systemVoltageV,
    windVsPvRecommendation,
  };
}

export interface WindEconomicsResult {
  offGridCapexLowUsd: number;
  offGridCapexHighUsd: number;
  annualOmUsd: number;
  utilityLcoeCentsKwh: number;
  waterSavedLitersYear: number;
  permanentLandHa: number;
  sharedAgroLandHa: number;
}

/**
 * Models BUN-CA Cap. 6-7 cost benchmarks and environmental footprint:
 * - Off-grid CAPEX: US$ 2,000–4,000/kW complete, 3%–5% O&M, batteries every 3–5 yrs
 * - Utility LCOE sensitivity: 7.2 m/s ~4.8 c/kWh vs 9.3 m/s ~2.6 c/kWh; scale 3 MW (5.9) vs 51 MW (3.6)
 * - Water: 0.004 L/kWh (wind) vs 1.5 L/kWh (thermal average 1-2 L/kWh)
 * - Land: <8 ha/MW nominal, 1%–5% permanent footprint
 */
export function calculateWindEconomicsAndFootprint(
  installedKw: number,
  meanWindSpeedMs: number,
  farmScaleMw = 51
): WindEconomicsResult {
  const safeKw = Math.max(0.3, installedKw);
  const offGridCapexLowUsd = Math.round(safeKw * 2000);
  const offGridCapexHighUsd = Math.round(safeKw * 4000);
  const annualOmUsd = Math.round(((offGridCapexLowUsd + offGridCapexHighUsd) / 2) * 0.04);

  // Utility LCOE sensitivity anchor: ~4.8 c/kWh at 7.2 m/s scaled by (7.2 / v)^1.9 and scale factor
  const safeV = Math.max(4, Math.min(12, meanWindSpeedMs));
  const speedRatio = Math.pow(7.2 / safeV, 2.38); // 7.2->9.3 gives ~0.54x (4.8 -> 2.6 c/kWh)
  const scaleMultiplier = farmScaleMw < 10 ? 1.28 : farmScaleMw < 30 ? 1.08 : 0.94;
  const utilityLcoeCentsKwh = Number((4.8 * speedRatio * scaleMultiplier).toFixed(2));

  // Estimate annual kWh from ~32% typical capacity factor adjusted by speed
  const estCf = Math.min(0.55, Math.max(0.12, 0.35 * Math.pow(safeV / 7.5, 1.5)));
  const estAnnualKwh = safeKw * 8760 * estCf;
  const waterSavedLitersYear = Math.round(estAnnualKwh * (1.5 - 0.004));

  const mw = safeKw / 1000;
  const totalNominalHa = mw * 8;
  const permanentLandHa = Number((totalNominalHa * 0.03).toFixed(3)); // ~3% middle of 1-5%
  const sharedAgroLandHa = Number((totalNominalHa - permanentLandHa).toFixed(3));

  return {
    offGridCapexLowUsd,
    offGridCapexHighUsd,
    annualOmUsd,
    utilityLcoeCentsKwh,
    waterSavedLitersYear,
    permanentLandHa,
    sharedAgroLandHa,
  };
}
