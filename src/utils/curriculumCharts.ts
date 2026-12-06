export interface DegradationPoint {
  year: number;
  idealPct: number;
  degradedPct: number;
  hotDayPct: number;
}

export function computePvDegradationSeries(
  years = 25,
  annualDegradationPct = 0.55,
  cellTempC = 60,
  gammaPctPerC = -0.35
): DegradationPoint[] {
  const thermalFactor = Math.max(0.5, 1 + (gammaPctPerC / 100) * (cellTempC - 25));
  const points: DegradationPoint[] = [];
  for (let y = 0; y <= years; y += 5) {
    const degraded = 100 * Math.pow(1 - annualDegradationPct / 100, y);
    points.push({
      year: y,
      idealPct: 100,
      degradedPct: Number(degraded.toFixed(1)),
      hotDayPct: Number((degraded * thermalFactor).toFixed(1)),
    });
  }
  return points;
}

export interface ElectricalLineMetrics {
  activeKw: number;
  apparentKva: number;
  reactiveKvar: number;
  currentA: number;
  voltageDropPct: number;
  isDropAcceptable: boolean;
}

export function computePowerFactorAndDrop(
  activeKw: number,
  powerFactor: number,
  cableSectionMm2: number,
  lengthM = 30,
  voltageV = 220
): ElectricalLineMetrics {
  const clampedPf = Math.min(1, Math.max(0.5, powerFactor));
  const apparentKva = activeKw / clampedPf;
  const reactiveKvar = Math.sqrt(Math.max(0, apparentKva * apparentKva - activeKw * activeKw));
  const currentA = (apparentKva * 1000) / voltageV;
  // Single-phase copper resistivity rho = 0.0175 Ohm*mm2/m, factor 2 (ida y vuelta)
  const resistanceOhm = (2 * 0.0175 * lengthM) / Math.max(1.5, cableSectionMm2);
  const deltaV = currentA * resistanceOhm;
  const voltageDropPct = (deltaV / voltageV) * 100;

  return {
    activeKw: Number(activeKw.toFixed(2)),
    apparentKva: Number(apparentKva.toFixed(2)),
    reactiveKvar: Number(reactiveKvar.toFixed(2)),
    currentA: Number(currentA.toFixed(1)),
    voltageDropPct: Number(voltageDropPct.toFixed(2)),
    isDropAcceptable: voltageDropPct <= 3,
  };
}

export interface HourlyComplementPoint {
  hour: number;
  solarPct: number;
  windPct: number;
  hydroPct: number;
  biomassPct: number;
}

export function computeMultiTechDispatchProfile(): HourlyComplementPoint[] {
  const hours: HourlyComplementPoint[] = [];
  for (let h = 0; h < 24; h++) {
    const solar =
      h >= 7 && h <= 19 ? Math.round(Math.sin(((h - 7) / 12) * Math.PI) * 95) : 0;
    // Zonda/evening thermal breeze peaks late afternoon and night
    const wind = Math.round(38 + 26 * Math.sin(((h + 4) / 24) * 2 * Math.PI));
    // Run-of-river minihydro steady 24h
    const hydro = 72;
    // Biomass/biogas ramped for evening peak (18-23h)
    const biomass = h >= 18 && h <= 23 ? 85 : h >= 8 && h <= 17 ? 35 : 45;
    hours.push({
      hour: h,
      solarPct: solar,
      windPct: wind,
      hydroPct: hydro,
      biomassPct: biomass,
    });
  }
  return hours;
}

export interface PaybackPoint {
  year: number;
  ureCumulativeUsd: number;
  solarThermalCumulativeUsd: number;
  solarPvCumulativeUsd: number;
}

export function computePaybackComparisonSeries(
  electricityUsdPerKwh = 0.14
): PaybackPoint[] {
  // Normalized residential/pyme benchmarks:
  // URE (LED + standby + variadores): Capex $450, saves ~2.800 kWh/yr
  // Solar Thermal 200L: Capex $950, saves ~3.000 kWh_eq/yr
  // Solar PV 3.3 kWp: Capex $3.400, generates ~5.400 kWh/yr in San Juan
  const scale = electricityUsdPerKwh / 0.14;
  const ureAnnual = 390 * scale;
  const thermalAnnual = 420 * scale;
  const pvAnnual = 755 * scale;

  const points: PaybackPoint[] = [];
  for (let y = 0; y <= 10; y++) {
    points.push({
      year: y,
      ureCumulativeUsd: Math.round(-450 + ureAnnual * y),
      solarThermalCumulativeUsd: Math.round(-950 + thermalAnnual * y),
      solarPvCumulativeUsd: Math.round(-3400 + pvAnnual * y),
    });
  }
  return points;
}
