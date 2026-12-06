export interface OhmsLawResult {
  voltageV: number;
  resistanceOhm: number;
  currentA: number;
  powerW: number;
  energy1hWh: number;
  isTripped: boolean;
  loadRatio: number;
  statusLabel: string;
}

export function calculateOhmsLaw(
  voltageV: number,
  resistanceOhm: number,
  tripCurrentA = 16
): OhmsLawResult {
  const safeR = Math.max(0.5, resistanceOhm);
  const safeV = Math.max(0, voltageV);
  const currentA = safeV / safeR;
  const powerW = safeV * currentA;
  const energy1hWh = powerW; // 1 hour
  const loadRatio = tripCurrentA > 0 ? currentA / tripCurrentA : 0;
  const isTripped = currentA > tripCurrentA;

  let statusLabel = '● Nominal';
  if (isTripped) {
    statusLabel = '✖ Disparo térmico (Protección abierta)';
  } else if (loadRatio >= 0.8) {
    statusLabel = '▲ Carga elevada (>80% PIA)';
  }

  return {
    voltageV: safeV,
    resistanceOhm: safeR,
    currentA: Number(currentA.toFixed(2)),
    powerW: Number(powerW.toFixed(1)),
    energy1hWh: Number(energy1hWh.toFixed(1)),
    isTripped,
    loadRatio: Number(loadRatio.toFixed(2)),
    statusLabel,
  };
}

export interface PvModuleResult {
  vocV: number;
  iscA: number;
  vmpV: number;
  impA: number;
  pmpW: number;
  effectiveIrradianceWm2: number;
  efficiencyPct: number;
  arrayVocV: number;
  arrayIscA: number;
  arrayPmpW: number;
}

export interface IvPoint {
  v: number;
  i: number;
  p: number;
}

/**
 * Models a 550 Wp monocrystalline module (STC: 1000 W/m2, 25 °C)
 * tilted at `tiltDeg` for San Juan latitude (~31.5° S, optimal annual tilt ~30°).
 */
export function calculatePvModulePoint(
  irradianceWm2: number,
  cellTempC: number,
  tiltDeg: number,
  seriesCount = 6,
  parallelStrings = 1
): PvModuleResult {
  const stcVoc = 49.8;
  const stcIsc = 13.98;
  const stcVmp = 41.9;
  const stcImp = 13.13;
  const betaVoc = -0.0028; // -0.28% / °C
  const alphaIsc = 0.00045; // +0.045% / °C
  const gammaPmp = -0.0034; // -0.34% / °C
  const optimalTilt = 30;
  const angleLossFactor = Math.max(
    0.65,
    Math.cos(((tiltDeg - optimalTilt) * Math.PI) / 180)
  );

  const effectiveIrradianceWm2 = Math.max(0, irradianceWm2) * angleLossFactor;
  const gRatio = effectiveIrradianceWm2 / 1000;
  const deltaT = cellTempC - 25;

  const iscA = Math.max(0, stcIsc * gRatio * (1 + alphaIsc * deltaT));
  const vocAdjustment =
    gRatio > 0.02 ? 1 + betaVoc * deltaT + 0.025 * Math.log(gRatio) : 0;
  const vocV = Math.max(0, stcVoc * Math.max(0, vocAdjustment));

  const pmpStc = stcVmp * stcImp; // ~550 W
  const pmpW = Math.max(0, pmpStc * gRatio * (1 + gammaPmp * deltaT));
  const vmpV = Math.max(0, stcVmp * Math.max(0, vocAdjustment));
  const impA = vmpV > 0.5 ? pmpW / vmpV : 0;

  // 2.55 m² module reference area
  const moduleAreaM2 = 2.55;
  const efficiencyPct =
    effectiveIrradianceWm2 > 10
      ? (pmpW / (effectiveIrradianceWm2 * moduleAreaM2)) * 100
      : 0;

  return {
    vocV: Number(vocV.toFixed(1)),
    iscA: Number(iscA.toFixed(2)),
    vmpV: Number(vmpV.toFixed(1)),
    impA: Number(impA.toFixed(2)),
    pmpW: Number(pmpW.toFixed(1)),
    effectiveIrradianceWm2: Number(effectiveIrradianceWm2.toFixed(0)),
    efficiencyPct: Number(efficiencyPct.toFixed(1)),
    arrayVocV: Number((vocV * seriesCount).toFixed(1)),
    arrayIscA: Number((iscA * parallelStrings).toFixed(2)),
    arrayPmpW: Number((pmpW * seriesCount * parallelStrings).toFixed(0)),
  };
}

export function generateIvCurve(
  vocV: number,
  iscA: number,
  vmpV: number,
  impA: number,
  steps = 32
): IvPoint[] {
  if (vocV <= 0 || iscA <= 0) {
    return [{ v: 0, i: 0, p: 0 }];
  }
  const points: IvPoint[] = [];
  const k = vmpV < vocV ? Math.log(Math.max(0.01, 1 - impA / iscA)) / (vmpV / vocV - 1) : 12;
  const shapeExp = Math.max(4, Math.min(28, Math.abs(k)));

  for (let idx = 0; idx <= steps; idx++) {
    const v = (vocV * idx) / steps;
    const normV = v / vocV;
    const rawI = iscA * (1 - Math.pow(normV, shapeExp));
    const i = Math.max(0, rawI);
    const p = v * i;
    points.push({
      v: Number(v.toFixed(1)),
      i: Number(i.toFixed(2)),
      p: Number(p.toFixed(1)),
    });
  }
  return points;
}

export interface PvSizingResult {
  dailyDemandKwh: number;
  requiredKwp: number;
  panelCount: number;
  installedKwp: number;
  inverterKw: number;
  roofAreaM2: number;
  annualGenerationKwh: number;
  annualCo2SavedKg: number;
}

export function calculatePvResidentialSizing(
  monthlyKwh: number,
  hspHours: number,
  panelWp = 550,
  performanceRatio = 0.78
): PvSizingResult {
  const safeMonthly = Math.max(30, monthlyKwh);
  const safeHsp = Math.max(2, hspHours);
  const safePr = Math.max(0.5, Math.min(0.92, performanceRatio));

  const dailyDemandKwh = safeMonthly / 30;
  const requiredKwp = dailyDemandKwh / (safeHsp * safePr);
  const panelCount = Math.max(1, Math.ceil((requiredKwp * 1000) / panelWp));
  const installedKwp = (panelCount * panelWp) / 1000;
  const inverterKw = Number((installedKwp * 0.85).toFixed(1));
  const roofAreaM2 = Number((panelCount * 2.55).toFixed(1));
  const annualGenerationKwh = Math.round(installedKwp * safeHsp * safePr * 365);
  // Argentine grid emission factor ~0.41 kg CO2/kWh
  const annualCo2SavedKg = Math.round(annualGenerationKwh * 0.41);

  return {
    dailyDemandKwh: Number(dailyDemandKwh.toFixed(2)),
    requiredKwp: Number(requiredKwp.toFixed(2)),
    panelCount,
    installedKwp: Number(installedKwp.toFixed(2)),
    inverterKw: Math.max(1.5, inverterKw),
    roofAreaM2,
    annualGenerationKwh,
    annualCo2SavedKg,
  };
}

export interface SolarThermalResult {
  efficiencyPct: number;
  usefulPowerW: number;
  dailyEnergyKwh: number;
  tankFinalTempC: number;
  solarFractionPct: number;
}

export function calculateSolarThermal(
  irradianceWm2: number,
  collectorAreaM2: number,
  inletTempC: number,
  ambientTempC: number,
  dailyLiters: number
): SolarThermalResult {
  const eta0 = 0.76;
  const a1 = 3.8; // W/(m2*K)
  const tm = inletTempC + 18;
  const lossTerm =
    irradianceWm2 > 20 ? (a1 * Math.max(0, tm - ambientTempC)) / irradianceWm2 : 1;
  const efficiency = Math.max(0, Math.min(eta0, eta0 - lossTerm));
  const usefulPowerW = irradianceWm2 * collectorAreaM2 * efficiency;
  const equivalentPeakHours = 5.2;
  const dailyEnergyKwh = (usefulPowerW * equivalentPeakHours) / 1000;

  // Water specific heat cp = 1.163 Wh/(kg*K)
  const energyNeededFor55CKwh = (dailyLiters * 1.163 * Math.max(0, 55 - inletTempC)) / 1000;
  const deltaT =
    dailyLiters > 0 ? (dailyEnergyKwh * 1000) / (dailyLiters * 1.163) : 0;
  const tankFinalTempC = Math.min(88, inletTempC + deltaT);
  const solarFractionPct =
    energyNeededFor55CKwh > 0
      ? Math.min(100, (dailyEnergyKwh / energyNeededFor55CKwh) * 100)
      : 100;

  return {
    efficiencyPct: Number((efficiency * 100).toFixed(1)),
    usefulPowerW: Math.round(usefulPowerW),
    dailyEnergyKwh: Number(dailyEnergyKwh.toFixed(2)),
    tankFinalTempC: Number(tankFinalTempC.toFixed(1)),
    solarFractionPct: Number(solarFractionPct.toFixed(0)),
  };
}

export interface WindPowerResult {
  sweptAreaM2: number;
  windPowerKw: number;
  electricalPowerKw: number;
  regimeLabel: string;
  rpmEstimate: number;
}

export function calculateWindPower(
  windSpeedMs: number,
  rotorRadiusM = 20,
  cp = 0.42
): WindPowerResult {
  const airDensity = 1.18; // slightly lower at San Juan elevation (~640 m)
  const sweptAreaM2 = Math.PI * rotorRadiusM * rotorRadiusM;
  const safeCp = Math.min(0.593, Math.max(0.1, cp)); // Betz limit 0.593

  const rawWindPowerKw =
    (0.5 * airDensity * sweptAreaM2 * Math.pow(windSpeedMs, 3)) / 1000;

  let electricalPowerKw = 0;
  let regimeLabel = '● En espera (<3 m/s arranque)';

  if (windSpeedMs >= 25) {
    electricalPowerKw = 0;
    regimeLabel = '✖ Corte por tormenta (Freno de seguridad >25 m/s)';
  } else if (windSpeedMs >= 12) {
    // Rated plateau at 12 m/s
    const ratedRaw = (0.5 * airDensity * sweptAreaM2 * Math.pow(12, 3)) / 1000;
    electricalPowerKw = ratedRaw * safeCp * 0.92;
    regimeLabel = '▲ Potencia nominal (Control de paso activo)';
  } else if (windSpeedMs >= 3) {
    electricalPowerKw = rawWindPowerKw * safeCp * 0.92;
    regimeLabel = '● Generación cúbica (Región MPPT)';
  }

  const tsr = 7;
  const rpmEstimate =
    windSpeedMs >= 3 && windSpeedMs < 25
      ? Math.round(((tsr * windSpeedMs) / (2 * Math.PI * rotorRadiusM)) * 60)
      : 0;

  return {
    sweptAreaM2: Math.round(sweptAreaM2),
    windPowerKw: Number(rawWindPowerKw.toFixed(1)),
    electricalPowerKw: Number(electricalPowerKw.toFixed(1)),
    regimeLabel,
    rpmEstimate,
  };
}

export interface HydroPowerResult {
  hydraulicPowerKw: number;
  electricalPowerKw: number;
  dailyEnergyKwh: number;
  homesPowered: number;
}

export function calculateHydroPower(
  flowM3s: number,
  headM: number,
  efficiency = 0.82
): HydroPowerResult {
  const rho = 1000;
  const g = 9.81;
  const hydraulicPowerKw = (rho * g * flowM3s * headM) / 1000;
  const electricalPowerKw = hydraulicPowerKw * efficiency;
  const dailyEnergyKwh = electricalPowerKw * 24;
  // Average household ~10 kWh/day
  const homesPowered = Math.round(dailyEnergyKwh / 10);

  return {
    hydraulicPowerKw: Number(hydraulicPowerKw.toFixed(1)),
    electricalPowerKw: Number(electricalPowerKw.toFixed(1)),
    dailyEnergyKwh: Math.round(dailyEnergyKwh),
    homesPowered,
  };
}

export interface BessHourPoint {
  hour: number;
  solarMw: number;
  demandMw: number;
  bessSocPct: number;
  gridExportMw: number;
  curtailedMw: number;
}

export interface BessSimulationSummary {
  hourly: BessHourPoint[];
  totalSolarMwh: number;
  totalDeliveredMwh: number;
  totalCurtailedMwh: number;
  performanceRatioPct: number;
}

/**
 * Simulates 24h operation of a 45 MW utility solar plant (modeled on Caucete, San Juan)
 * coupled with a BESS battery bank.
 */
export function simulateBessDispatch(
  bessCapacityMwh: number,
  demandScale = 1,
  cloudDip = false
): BessSimulationSummary {
  const plantPeakMw = 45;
  const gridLimitMw = 32; // substation evacuation cap to show BESS value
  let storedMwh = bessCapacityMwh * 0.25;
  let totalSolarMwh = 0;
  let totalDeliveredMwh = 0;
  let totalCurtailedMwh = 0;
  const hourly: BessHourPoint[] = [];

  for (let hour = 0; hour < 24; hour++) {
    let solarFactor = 0;
    if (hour >= 7 && hour <= 19) {
      solarFactor = Math.sin(((hour - 7) / 12) * Math.PI);
    }
    if (cloudDip && hour >= 13 && hour <= 14) {
      solarFactor *= 0.42;
    }
    const solarMw = Number((plantPeakMw * solarFactor).toFixed(1));
    const baseDemand =
      hour >= 18 && hour <= 22
        ? 30
        : hour >= 9 && hour <= 17
        ? 24
        : 14;
    const demandMw = Number((baseDemand * demandScale).toFixed(1));

    let gridExportMw = Math.min(solarMw, gridLimitMw);
    let surplusMw = Math.max(0, solarMw - gridLimitMw);
    let curtailedMw = 0;

    // Charge BESS with surplus
    if (surplusMw > 0 && bessCapacityMwh > 0) {
      const spaceMwh = Math.max(0, bessCapacityMwh - storedMwh);
      const chargeMwh = Math.min(surplusMw, spaceMwh);
      storedMwh += chargeMwh;
      curtailedMw = surplusMw - chargeMwh;
    } else if (surplusMw > 0) {
      curtailedMw = surplusMw;
    }

    // Discharge BESS during evening/cloud deficit
    const deficitMw = Math.max(0, demandMw - gridExportMw);
    if (deficitMw > 0 && storedMwh > 0 && bessCapacityMwh > 0) {
      const maxPowerMw = bessCapacityMwh * 0.5; // 2h C-rate
      const dischargeMwh = Math.min(deficitMw, storedMwh, maxPowerMw);
      storedMwh -= dischargeMwh;
      gridExportMw += dischargeMwh;
    }

    const bessSocPct =
      bessCapacityMwh > 0 ? Math.round((storedMwh / bessCapacityMwh) * 100) : 0;

    totalSolarMwh += solarMw;
    totalDeliveredMwh += gridExportMw;
    totalCurtailedMwh += curtailedMw;

    hourly.push({
      hour,
      solarMw,
      demandMw,
      bessSocPct,
      gridExportMw: Number(gridExportMw.toFixed(1)),
      curtailedMw: Number(curtailedMw.toFixed(1)),
    });
  }

  const performanceRatioPct =
    totalSolarMwh > 0
      ? Number(
          (((totalSolarMwh - totalCurtailedMwh) / totalSolarMwh) * 84).toFixed(1)
        )
      : 0;

  return {
    hourly,
    totalSolarMwh: Number(totalSolarMwh.toFixed(1)),
    totalDeliveredMwh: Number(totalDeliveredMwh.toFixed(1)),
    totalCurtailedMwh: Number(totalCurtailedMwh.toFixed(1)),
    performanceRatioPct,
  };
}

export interface DecisionCriterionScore {
  id: string;
  weight: number; // e.g. 0.30
  score: number; // 1 to 5
}

export interface DecisionSummary {
  weightedScore: number;
  percentage: number;
  verdictTitle: string;
  verdictDetail: string;
}

export function calculateDecisionScore(
  criteria: DecisionCriterionScore[]
): DecisionSummary {
  const totalWeight = criteria.reduce((acc, c) => acc + c.weight, 0);
  const rawSum = criteria.reduce(
    (acc, c) => acc + Math.max(1, Math.min(5, c.score)) * c.weight,
    0
  );
  const weightedScore =
    totalWeight > 0 ? Number((rawSum / totalWeight).toFixed(2)) : 0;
  const percentage = Math.round((weightedScore / 5) * 100);

  let verdictTitle = 'Evaluación equilibrada: profundizar en visita al CENT 18';
  let verdictDetail =
    'Los números sugieren potencial, pero conviene validar horarios y correlatividades en persona el Día 7 antes de confirmar.';

  if (weightedScore >= 4.0) {
    verdictTitle = 'Alta compatibilidad para iniciar la inscripción 2027';
    verdictDetail =
      'Tu interés práctico, la proyección laboral en San Juan y la articulación con tus proyectos respaldan avanzar con el turno en el Ministerio de Educación.';
  } else if (weightedScore < 2.8) {
    verdictTitle = 'Compatibilidad moderada o baja: revisar carga horaria y foco';
    verdictDetail =
      'Antes de comprometer 3 años presenciales, analizá si podés ajustar agenda o elegir módulos introductorios de capacitación corta.';
  }

  return {
    weightedScore,
    percentage,
    verdictTitle,
    verdictDetail,
  };
}
