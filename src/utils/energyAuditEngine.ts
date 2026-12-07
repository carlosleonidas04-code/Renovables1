// Pure calculation engine for Energy Audits, Financial Evaluation (ANDI / BCIE / GIZ 2015)
// and Rational & Efficient Energy Use — Argentina (MINEM / FVSA / IAPG 2017)

export const ARG_GRID_EMISSION_FACTOR_KG_CO2_PER_KWH = 0.532; // MINEM 2017 p. 60
export const TEP_TO_JOULES = 41_868_000_000; // 1 tep = 41,868 GJ (IAE Argentina ref., ANDI p. 8)
export const THERMAL_HEATING_KCAL_PER_H_M3 = 50; // MINEM p. 64 temperate zone sizing

export interface ChainMitigationState {
  combinedCycleGeneration: boolean; // reduces 60% -> 42% loss
  hvdcTransmission: boolean; // reduces 5% -> 3% loss
  distributionReinforcement: boolean; // reduces 25% -> 12% loss
  endUseEfficiency: boolean; // reduces 20% -> 10% loss
}

export interface ElectricChainStage {
  id: 'primary' | 'generation' | 'transmission' | 'distribution' | 'end-use';
  label: string;
  lossPctApplied: number;
  lossUnits: number;
  remainingUnits: number;
  mitigationNote: string;
}

export interface ElectricChainResult {
  stages: ElectricChainStage[];
  usefulEnergyPct: number;
  totalLossesPct: number;
  baselineUsefulPct: number;
  gainVsBaselineMultiplier: number;
}

export function calculateElectricChainLosses(
  mitigations: ChainMitigationState
): ElectricChainResult {
  const genLossPct = mitigations.combinedCycleGeneration ? 42 : 60;
  const txLossPct = mitigations.hvdcTransmission ? 3 : 5;
  const dxLossPct = mitigations.distributionReinforcement ? 12 : 25;
  const endLossPct = mitigations.endUseEfficiency ? 10 : 20;

  let current = 100;
  const genLoss = current * (genLossPct / 100);
  current -= genLoss;

  const txLoss = current * (txLossPct / 100);
  current -= txLoss;

  const dxLoss = current * (dxLossPct / 100);
  current -= dxLoss;

  const endLoss = current * (endLossPct / 100);
  current -= endLoss;

  const baselineUsefulPct = 100 * 0.4 * 0.95 * 0.75 * 0.8; // 22.8% (~23% ANDI Fig. 2)

  return {
    stages: [
      {
        id: 'primary',
        label: 'Energía Primaria (Fósil)',
        lossPctApplied: 0,
        lossUnits: 0,
        remainingUnits: 100,
        mitigationNote: '100 unidades térmicas de partida (carbón, gas o fuel-oil).',
      },
      {
        id: 'generation',
        label: 'Generación Térmica',
        lossPctApplied: genLossPct,
        lossUnits: genLoss,
        remainingUnits: 100 - genLoss,
        mitigationNote: mitigations.combinedCycleGeneration
          ? 'Ciclo combinado o cogeneración activa (−18 pp pérdidas).'
          : 'Turbina de ciclo abierto convencional (pierde 60% en calor de escape).',
      },
      {
        id: 'transmission',
        label: 'Transmisión Alta Tensión',
        lossPctApplied: txLossPct,
        lossUnits: txLoss,
        remainingUnits: 100 - genLoss - txLoss,
        mitigationNote: mitigations.hvdcTransmission
          ? 'Mayor tensión nominal / enlaces optimizados.'
          : 'Pérdida estándar en líneas EAT/AT (5%).',
      },
      {
        id: 'distribution',
        label: 'Distribución MT / BT',
        lossPctApplied: dxLossPct,
        lossUnits: dxLoss,
        remainingUnits: 100 - genLoss - txLoss - dxLoss,
        mitigationNote: mitigations.distributionReinforcement
          ? 'Sección reforzada, transformadores cerca de carga y corrección de FP.'
          : 'Alimentadores largos/sobrecargados y pérdidas en trafos (25%).',
      },
      {
        id: 'end-use',
        label: 'Uso Final (Motores, Luz, Clima)',
        lossPctApplied: endLossPct,
        lossUnits: endLoss,
        remainingUnits: current,
        mitigationNote: mitigations.endUseEfficiency
          ? 'LED + motores IE3 + variadores VFD + URE aplicados.'
          : 'Tecnología ineficiente, iluminación vieja y motores sobredimensionados (20%).',
      },
    ],
    usefulEnergyPct: current,
    totalLossesPct: 100 - current,
    baselineUsefulPct,
    gainVsBaselineMultiplier: current / baselineUsefulPct,
  };
}

export interface FinancialProjectInput {
  capexUsd: number;
  annualGrossSavingsUsd: number;
  annualOmUsd: number;
  years: number;
  discountRatePct: number;
  annualDegradationPct?: number;
}

export interface CashflowYearPoint {
  year: number;
  netCashflowUsd: number;
  discountedCashflowUsd: number;
  cumulativeNominalUsd: number;
  cumulativeDiscountedUsd: number;
}

export interface FinancialEvaluationResult {
  vanUsd: number;
  tirPct: number | null;
  simplePaybackYears: number | null;
  discountedPaybackYears: number | null;
  benefitCostRatio: number;
  annualNetYear1Usd: number;
  viable: boolean;
  cashflows: CashflowYearPoint[];
}

export function calculateFinancialMetrics(
  input: FinancialProjectInput
): FinancialEvaluationResult {
  const capex = Math.max(0, input.capexUsd);
  const years = Math.max(1, Math.min(40, Math.round(input.years)));
  const r = Math.max(0, input.discountRatePct) / 100;
  const deg = Math.max(0, input.annualDegradationPct ?? 0) / 100;

  const cashflows: CashflowYearPoint[] = [];
  let cumulativeNominal = -capex;
  let cumulativeDiscounted = -capex;
  let pvBenefits = 0;

  cashflows.push({
    year: 0,
    netCashflowUsd: -capex,
    discountedCashflowUsd: -capex,
    cumulativeNominalUsd: cumulativeNominal,
    cumulativeDiscountedUsd: cumulativeDiscounted,
  });

  let simplePaybackYears: number | null = null;
  let discountedPaybackYears: number | null = null;

  for (let n = 1; n <= years; n++) {
    const gross = input.annualGrossSavingsUsd * Math.pow(1 - deg, n - 1);
    const net = gross - input.annualOmUsd;
    const disc = net / Math.pow(1 + r, n);

    const prevNom = cumulativeNominal;
    const prevDisc = cumulativeDiscounted;
    cumulativeNominal += net;
    cumulativeDiscounted += disc;
    pvBenefits += disc;

    if (simplePaybackYears === null && cumulativeNominal >= 0 && net > 0) {
      simplePaybackYears = n - 1 + Math.abs(prevNom) / net;
    }
    if (discountedPaybackYears === null && cumulativeDiscounted >= 0 && disc > 0) {
      discountedPaybackYears = n - 1 + Math.abs(prevDisc) / disc;
    }

    cashflows.push({
      year: n,
      netCashflowUsd: net,
      discountedCashflowUsd: disc,
      cumulativeNominalUsd: cumulativeNominal,
      cumulativeDiscountedUsd: cumulativeDiscounted,
    });
  }

  // Exact IRR (TIR) via bisection on NPV(rate) = 0 across [-0.60, 3.00]
  const npvAt = (rate: number) => {
    let total = -capex;
    for (let n = 1; n <= years; n++) {
      const cf = cashflows[n].netCashflowUsd;
      total += cf / Math.pow(1 + rate, n);
    }
    return total;
  };

  let tirPct: number | null = null;
  const totalNominalInflow = cashflows
    .slice(1)
    .reduce((acc, row) => acc + row.netCashflowUsd, 0);

  if (capex > 0 && totalNominalInflow > 0) {
    let lo = -0.75;
    let hi = 3.0;
    let fLo = npvAt(lo);
    let fHi = npvAt(hi);
    if (fLo > 0 && fHi < 0) {
      for (let i = 0; i < 64; i++) {
        const mid = (lo + hi) / 2;
        const fMid = npvAt(mid);
        if (fMid > 0) {
          lo = mid;
          fLo = fMid;
        } else {
          hi = mid;
          fHi = fMid;
        }
      }
      tirPct = ((lo + hi) / 2) * 100;
    } else if (fHi >= 0) {
      tirPct = 300;
    }
  }

  const vanUsd = cumulativeDiscounted;
  const annualNetYear1Usd = cashflows[1]?.netCashflowUsd ?? 0;

  return {
    vanUsd,
    tirPct,
    simplePaybackYears,
    discountedPaybackYears,
    benefitCostRatio: capex > 0 ? pvBenefits / capex : 0,
    annualNetYear1Usd,
    viable: vanUsd > 0,
    cashflows,
  };
}

export interface PowerFactorInput {
  activePowerKw: number;
  voltageV: number;
  cosPhiInitial: number;
  cosPhiTarget: number;
  feederResistanceOhmPerPhase?: number;
  annualOperatingHours?: number;
  tariffUsdPerKwh?: number;
}

export interface PowerFactorResult {
  tanPhiInitial: number;
  tanPhiTarget: number;
  reactiveInitialKvar: number;
  reactiveTargetKvar: number;
  capacitorBankKvar: number;
  apparentInitialKva: number;
  apparentTargetKva: number;
  kvaFreed: number;
  lineCurrentInitialA: number;
  lineCurrentTargetA: number;
  currentReductionPct: number;
  lineLossReductionPct: number;
  annualKwhSavedInFeeder: number;
  annualUsdSavedInFeeder: number;
  penaltyAvoided: boolean;
}

export function calculatePowerFactorCorrection(
  input: PowerFactorInput
): PowerFactorResult {
  const P = Math.max(1, input.activePowerKw);
  const V = Math.max(110, input.voltageV);
  const c1 = Math.min(0.995, Math.max(0.25, input.cosPhiInitial));
  const c2 = Math.min(0.999, Math.max(c1, input.cosPhiTarget));

  const phi1 = Math.acos(c1);
  const phi2 = Math.acos(c2);
  const tan1 = Math.tan(phi1);
  const tan2 = Math.tan(phi2);

  const q1 = P * tan1;
  const q2 = P * tan2;
  const qc = Math.max(0, q1 - q2);

  const s1 = P / c1;
  const s2 = P / c2;
  const i1 = (P * 1000) / (Math.sqrt(3) * V * c1);
  const i2 = (P * 1000) / (Math.sqrt(3) * V * c2);

  const rPhase = Math.max(0, input.feederResistanceOhmPerPhase ?? 0.04);
  const hours = Math.max(0, input.annualOperatingHours ?? 3500);
  const tariff = Math.max(0, input.tariffUsdPerKwh ?? 0.22);

  const deltaLossKw = (3 * (i1 * i1 - i2 * i2) * rPhase) / 1000;
  const annualKwhSavedInFeeder = Math.max(0, deltaLossKw * hours);

  return {
    tanPhiInitial: tan1,
    tanPhiTarget: tan2,
    reactiveInitialKvar: q1,
    reactiveTargetKvar: q2,
    capacitorBankKvar: qc,
    apparentInitialKva: s1,
    apparentTargetKva: s2,
    kvaFreed: Math.max(0, s1 - s2),
    lineCurrentInitialA: i1,
    lineCurrentTargetA: i2,
    currentReductionPct: i1 > 0 ? ((i1 - i2) / i1) * 100 : 0,
    lineLossReductionPct: i1 > 0 ? (1 - Math.pow(i2 / i1, 2)) * 100 : 0,
    annualKwhSavedInFeeder,
    annualUsdSavedInFeeder: annualKwhSavedInFeeder * tariff,
    penaltyAvoided: c1 < 0.9 && c2 >= 0.9,
  };
}

export interface MotorVfdInput {
  ratedPowerKw: number;
  poles: 2 | 4 | 6;
  frequencyHz: 50 | 60;
  loadPct: number;
  vfdSpeedPct: number;
  poorlyRewound: boolean;
  annualHours: number;
  tariffUsdPerKwh: number;
}

export interface MotorVfdResult {
  synchronousRpm: number;
  nominalRpm: number;
  vfdOperatingRpm: number;
  oversizingStatus: 'óptimo (5–15% reserva)' | 'sobredimensionado (>25%)' | 'sobrecargado';
  efficiencyPct: number;
  baselinePowerKw: number;
  vfdPowerKw: number;
  annualKwhSaved: number;
  annualUsdSaved: number;
  tenYearElectricityUsd: number;
  tenYearTotalTcoUsd: number;
}

export function calculateMotorAndVfdPerformance(
  input: MotorVfdInput
): MotorVfdResult {
  const syncRpm = (120 * input.frequencyHz) / input.poles;
  const nominalRpm = syncRpm * 0.97; // typical ~3% nominal slip (0.01-0.06)
  const speedRatio = Math.min(1, Math.max(0.4, input.vfdSpeedPct / 100));
  const vfdOperatingRpm = nominalRpm * speedRatio;

  let oversizingStatus: MotorVfdResult['oversizingStatus'] = 'óptimo (5–15% reserva)';
  if (input.loadPct < 75) {
    oversizingStatus = 'sobredimensionado (>25%)';
  } else if (input.loadPct > 100) {
    oversizingStatus = 'sobrecargado';
  }

  // Efficiency drops under partial load (<75%) and when poorly rewound (-3%)
  const baseEff = input.loadPct >= 75 ? 91.5 : 85.0;
  const efficiencyPct = Math.max(70, baseEff - (input.poorlyRewound ? 3 : 0));

  const shaftKw = (input.ratedPowerKw * Math.min(115, input.loadPct)) / 100;
  const baselinePowerKw = shaftKw / (efficiencyPct / 100);
  // Affinity law for centrifugal pumps/fans: P proportional to N^3
  const vfdPowerKw = baselinePowerKw * Math.pow(speedRatio, 3);

  const annualKwhSaved = Math.max(0, (baselinePowerKw - vfdPowerKw) * input.annualHours);
  const annualUsdSaved = annualKwhSaved * input.tariffUsdPerKwh;

  // ANDI §3.2.1.4.4 10-year motor lifecycle cost: 95% electricity, 3% maint, 1% purchase, 1% engineering
  const tenYearElectricityUsd = vfdPowerKw * input.annualHours * input.tariffUsdPerKwh * 10;
  const tenYearTotalTcoUsd = tenYearElectricityUsd / 0.95;

  return {
    synchronousRpm: syncRpm,
    nominalRpm,
    vfdOperatingRpm,
    oversizingStatus,
    efficiencyPct,
    baselinePowerKw,
    vfdPowerKw,
    annualKwhSaved,
    annualUsdSaved,
    tenYearElectricityUsd,
    tenYearTotalTcoUsd,
  };
}

export interface HouseholdUreInput {
  lampCount: number;
  oldLampW: number;
  newLampW: number;
  lampHoursPerDay: number;
  upgradeFridgeDtoA: boolean; // saves 290 kWh/yr (690 -> 400)
  upgradeAcDtoA: boolean; // saves 90 kWh/yr (520 -> 430)
  acSetpointC: number; // baseline 24°C; every 1°C lower adds +7%
  dirtyAcFilter: boolean; // +10% AC penalty
  eliminateStandby: boolean; // 8% of residential kWh
  eliminateGasPilot: boolean; // 0.5 m3/day (24% of 2.05 m3/d summer gas)
  monthlyBaseElectricityKwh: number;
}

export interface HouseholdUreResult {
  lightingSavedKwhYr: number;
  fridgeSavedKwhYr: number;
  acLabelSavedKwhYr: number;
  acHabitPenaltyKwhYr: number;
  standbySavedKwhYr: number;
  totalElectricitySavedKwhYr: number;
  co2AvoidedKgYr: number;
  gasPilotSavedM3Yr: number;
  gasPilotSavingsPct: number;
}

export function calculateHouseholdUreSavings(
  input: HouseholdUreInput
): HouseholdUreResult {
  const lightingSavedKwhYr = Math.max(
    0,
    ((input.lampCount * (input.oldLampW - input.newLampW) * input.lampHoursPerDay * 365) /
      1000)
  );
  const fridgeSavedKwhYr = input.upgradeFridgeDtoA ? 290 : 0; // 690 -> 400 kWh/yr (MINEM p. 60)
  const acLabelSavedKwhYr = input.upgradeAcDtoA ? 90 : 0; // 520 -> 430 kWh/yr (MINEM p. 60)

  const acBaseKwhYr = input.upgradeAcDtoA ? 430 : 520;
  const degreesBelow24 = Math.max(0, 24 - input.acSetpointC);
  const setpointPenaltyFraction = degreesBelow24 * 0.07; // +7% per °C below 24°C
  const filterPenaltyFraction = input.dirtyAcFilter ? 0.1 : 0; // +10% dirty filter
  const acHabitPenaltyKwhYr =
    acBaseKwhYr * (setpointPenaltyFraction + filterPenaltyFraction);

  const standbySavedKwhYr = input.eliminateStandby
    ? input.monthlyBaseElectricityKwh * 12 * 0.08
    : 0;

  const totalElectricitySavedKwhYr = Math.max(
    0,
    lightingSavedKwhYr +
      fridgeSavedKwhYr +
      acLabelSavedKwhYr +
      standbySavedKwhYr -
      acHabitPenaltyKwhYr
  );

  const co2AvoidedKgYr =
    totalElectricitySavedKwhYr * ARG_GRID_EMISSION_FACTOR_KG_CO2_PER_KWH;

  // Dr. Salvador Gil UNSAM 2011 (MINEM p. 19): pilot 0.5 m3/day on 2.05 m3/day summer load = 24.39%
  const gasPilotSavedM3Yr = input.eliminateGasPilot ? 0.5 * 365 : 0;
  const gasPilotSavingsPct = input.eliminateGasPilot ? (0.5 / 2.05) * 100 : 0;

  return {
    lightingSavedKwhYr,
    fridgeSavedKwhYr,
    acLabelSavedKwhYr,
    acHabitPenaltyKwhYr,
    standbySavedKwhYr,
    totalElectricitySavedKwhYr,
    co2AvoidedKgYr,
    gasPilotSavedM3Yr,
    gasPilotSavingsPct,
  };
}
