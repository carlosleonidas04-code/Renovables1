// Pure Solar FV Engineering, Sizing, Structural & O&M Engine
// Grounded in: Manual "Energías Renovables (Solar Fotovoltaica)" — Edita / Cámara de Comercio de España

export type SeasonMode = 'winter' | 'summer' | 'annual';

export interface OptimalTiltResult {
  recommendedTiltDeg: number;
  orientationCardinal: 'Norte' | 'Sur';
  minDrainageWarning: boolean;
  snowZoneApplied: boolean;
  ruleExplanation: string;
}

/**
 * Manual §1.1.2 (pp. 10–11):
 * Winter: lat + 10°, Spring/Summer: lat, Annual uniform: lat + 10°.
 * Minimum > 15° for rain runoff; >= 45° in snow zones.
 */
export function getOptimalTiltRecommendation(
  latitudeDeg: number,
  season: SeasonMode,
  hasSnowRisk = false,
  hemisphere: 'south' | 'north' = 'south'
): OptimalTiltResult {
  const absLat = Math.max(0, Math.min(65, Math.abs(latitudeDeg)));
  let rawTilt = season === 'summer' ? absLat : absLat + 10;
  let minDrainageWarning = false;
  let snowZoneApplied = false;

  if (rawTilt < 16) {
    rawTilt = 16;
    minDrainageWarning = true;
  }
  if (hasSnowRisk && rawTilt < 45) {
    rawTilt = 45;
    snowZoneApplied = true;
  }

  const orientationCardinal = hemisphere === 'south' ? 'Norte' : 'Sur';
  const ruleExplanation =
    season === 'summer'
      ? `Primavera/Verano: β ≈ φ (${absLat.toFixed(1)}°) mirando al ${orientationCardinal}.`
      : season === 'winter'
      ? `Invierno: β = φ + 10° (${(absLat + 10).toFixed(1)}°) para captar sol bajo.`
      : `Anual uniforme: β = φ + 10° (${(absLat + 10).toFixed(1)}°) optimizado para estabilidad anual.`;

  return {
    recommendedTiltDeg: Number(rawTilt.toFixed(1)),
    orientationCardinal,
    minDrainageWarning,
    snowZoneApplied,
    ruleExplanation,
  };
}

export interface InclinedRadiationResult {
  sModuleKwhM2: number;
  geometricGainFactor: number;
  azimuthLossPct: number;
  effectiveModuleKwhM2: number;
  incidenceAngleDeg: number;
  opticalWarning: string | null;
}

/**
 * Manual §1.1.2 (pp. 9–11):
 * S_module = S_horizontal * sin(alpha + beta) / sin(alpha)
 * Azimuth deviation penalty ≈ 0.2% per degree away from optimal North/South.
 * Glass transmittance drops sharply beyond 60° incidence angle (120° acceptance cone).
 */
export function calculateInclinedSurfaceRadiation(
  sHorizontalKwhM2: number,
  solarElevationAlphaDeg: number,
  tiltBetaDeg: number,
  azimuthOffsetDeg = 0
): InclinedRadiationResult {
  const alpha = Math.max(10, Math.min(89, solarElevationAlphaDeg));
  const beta = Math.max(0, Math.min(90, tiltBetaDeg));
  const rad = (d: number) => (d * Math.PI) / 180;

  const sinAlpha = Math.sin(rad(alpha));
  const sumAngle = Math.min(170, alpha + beta);
  const geometricGainFactor = Math.sin(rad(sumAngle)) / sinAlpha;
  const sModuleKwhM2 = Math.max(0, sHorizontalKwhM2) * geometricGainFactor;

  const clampedAzimuth = Math.max(0, Math.min(90, Math.abs(azimuthOffsetDeg)));
  const azimuthLossPct = clampedAzimuth * 0.2; // ~0.2% per degree (§1.1.2 p. 11)
  const effectiveModuleKwhM2 = sModuleKwhM2 * (1 - azimuthLossPct / 100);

  // Incidence angle on tilted surface when sun is in meridian plane: |90 - (alpha + beta)| + azimuth effect
  const incidenceAngleDeg = Math.min(90, Math.abs(90 - (alpha + beta)) + clampedAzimuth * 0.35);
  const opticalWarning =
    incidenceAngleDeg > 60
      ? `Ángulo de incidencia (${incidenceAngleDeg.toFixed(0)}°) fuera del cono óptimo de 120° (>60°): cae la transmitancia del vidrio.`
      : null;

  return {
    sModuleKwhM2: Number(sModuleKwhM2.toFixed(2)),
    geometricGainFactor: Number(geometricGainFactor.toFixed(3)),
    azimuthLossPct: Number(azimuthLossPct.toFixed(1)),
    effectiveModuleKwhM2: Number(effectiveModuleKwhM2.toFixed(2)),
    incidenceAngleDeg: Number(incidenceAngleDeg.toFixed(1)),
    opticalWarning,
  };
}

export interface OffGridHybridInput {
  dailyDemandWh: number;        // W [Wh/day]
  autonomyDays: number;         // F (typically 5–10 days)
  systemVoltageV: 12 | 24 | 48; // Un [V]
  dodFraction: number;          // Pd (0.50 Pb-Ac to 0.85 LiFePO4)
  nonMpptMismatchLoss: boolean; // +10% if PWM/non-MPPT (§1.3.2 step 4)
  moduleShortCircuitIscA: number; // IR [A]
  parallelStrings: number;      // NR
  dcLoadPowerW: number;         // P_DC [W]
  acLoadPowerW: number;         // P_AC simultaneous [W]
  acVoltageV?: number;          // default 230 or 220 V
  gensetHeavyDuty: boolean;     // >3h continuous or T_amb > 28°C -> 1.6x else 1.4x (§1.3.6)
}

export interface OffGridHybridResult {
  totalLossCorrectionFactor: number;
  requiredGenerationWhDay: number;
  batteryNominalAh: number;
  batteryEnergyKwh: number;
  chargerMinA: number;
  chargerMaxA: number;
  regulatorGenCurrentA: number;
  regulatorLoadCurrentA: number;
  regulatorMinRatingA: number;
  inverterContinuousMinW: number;
  inverterSurgeMinW: number;
  inverterDcMinV: number;
  inverterDcMaxV: number;
  directBatteryWiringRequired: boolean;
  gensetFactor: number;
  gensetMinPowerW: number;
  recommendedPvRatioNote: string;
}

/**
 * Manual §1.2.3, §1.2.6, §1.3.2 (pp. 56–59) & §1.3.6 (p. 64)
 */
export function calculateOffGridAndHybridSizing(
  input: OffGridHybridInput
): OffGridHybridResult {
  const safeW = Math.max(50, input.dailyDemandWh);
  const safeF = Math.max(1, Math.min(15, input.autonomyDays));
  const safeUn = input.systemVoltageV;
  const safePd = Math.max(0.2, Math.min(0.95, input.dodFraction));
  const acV = Math.max(110, input.acVoltageV ?? 220);

  // Manual §1.3.2 step 4: deduct ~30% global system losses + optional 10% battery mismatch if non-MPPT
  const totalLossPct = input.nonMpptMismatchLoss ? 0.40 : 0.30;
  const totalLossCorrectionFactor = 1 / (1 - totalLossPct);
  const requiredGenerationWhDay = safeW * totalLossCorrectionFactor;

  // Battery capacity: Cn = (W * F) / (Un * Pd)
  const batteryNominalAh = (safeW * safeF) / (safeUn * safePd);
  const batteryEnergyKwh = (batteryNominalAh * safeUn) / 1000;

  // Battery charger current: 10% to 20% of nominal battery Ah capacity (§1.3.2 p. 58)
  const chargerMinA = batteryNominalAh * 0.1;
  const chargerMaxA = batteryNominalAh * 0.2;

  // Regulator rating: max(IG, IC) where IG = IR * NR and IC = P_DC / V_bat + P_AC / V_ac
  const regulatorGenCurrentA = Math.max(0, input.moduleShortCircuitIscA) * Math.max(1, input.parallelStrings);
  const regulatorLoadCurrentA =
    Math.max(0, input.dcLoadPowerW) / safeUn + Math.max(0, input.acLoadPowerW) / acV;
  const regulatorMinRatingA = Math.max(regulatorGenCurrentA, regulatorLoadCurrentA);

  // Autonomous inverter: 1.2x simultaneous loads, 200% surge, ±15% DC window, >500W direct to batteries
  const simultaneousPowerW = Math.max(0, input.dcLoadPowerW) + Math.max(0, input.acLoadPowerW);
  const inverterContinuousMinW = simultaneousPowerW * 1.2;
  const inverterSurgeMinW = simultaneousPowerW * 2.0;
  const inverterDcMinV = safeUn * 0.85;
  const inverterDcMaxV = safeUn * 1.15;
  const directBatteryWiringRequired = inverterContinuousMinW > 500;

  // Hybrid genset sizing: x1.4 normal, x1.6 if >3h continuous or T_amb > 28°C (§1.3.6 p. 64)
  const gensetFactor = input.gensetHeavyDuty ? 1.6 : 1.4;
  const gensetMinPowerW = simultaneousPowerW * gensetFactor;

  return {
    totalLossCorrectionFactor: Number(totalLossCorrectionFactor.toFixed(3)),
    requiredGenerationWhDay: Number(requiredGenerationWhDay.toFixed(0)),
    batteryNominalAh: Number(batteryNominalAh.toFixed(1)),
    batteryEnergyKwh: Number(batteryEnergyKwh.toFixed(2)),
    chargerMinA: Number(chargerMinA.toFixed(1)),
    chargerMaxA: Number(chargerMaxA.toFixed(1)),
    regulatorGenCurrentA: Number(regulatorGenCurrentA.toFixed(1)),
    regulatorLoadCurrentA: Number(regulatorLoadCurrentA.toFixed(1)),
    regulatorMinRatingA: Number(regulatorMinRatingA.toFixed(1)),
    inverterContinuousMinW: Number(inverterContinuousMinW.toFixed(0)),
    inverterSurgeMinW: Number(inverterSurgeMinW.toFixed(0)),
    inverterDcMinV: Number(inverterDcMinV.toFixed(1)),
    inverterDcMaxV: Number(inverterDcMaxV.toFixed(1)),
    directBatteryWiringRequired,
    gensetFactor,
    gensetMinPowerW: Number(gensetMinPowerW.toFixed(0)),
    recommendedPvRatioNote:
      'En conexión a red, el manual recomienda relación inversor/FV W/Wp ≈ 0,80 (aprox. 150 W por m² de superficie).',
  };
}

export type StructureMaterialId =
  | 'aluminum'
  | 'galvanized-steel'
  | 'copper'
  | 'glass'
  | 'pyrex';

export interface StructureMaterialSpec {
  id: StructureMaterialId;
  name: string;
  alphaPerC: number;
  note: string;
}

// Manual §1.5.13 (p. 97) linear thermal expansion coefficients
export const THERMAL_EXPANSION_MATERIALS: Record<StructureMaterialId, StructureMaterialSpec> = {
  aluminum: {
    id: 'aluminum',
    name: 'Aluminio anodizado (perfilería FV)',
    alphaPerC: 23e-6,
    note: 'Alto coeficiente térmico: exige juntas de dilatación en hileras largas.',
  },
  'galvanized-steel': {
    id: 'galvanized-steel',
    name: 'Acero / Hierro galvanizado',
    alphaPerC: 12e-6,
    note: 'Perforar ANTES del baño de zinc; mitad de dilatación que aluminio.',
  },
  copper: {
    id: 'copper',
    name: 'Cobre (conductores y embarrados)',
    alphaPerC: 17e-6,
    note: 'Considerar holgura en bandejas y reapriete anual de bornes.',
  },
  glass: {
    id: 'glass',
    name: 'Vidrio común / templado',
    alphaPerC: 9e-6,
    note: 'Sellado elástico EVA/silicona absorbe diferencia térmica con marco de Al.',
  },
  pyrex: {
    id: 'pyrex',
    name: 'Vidrio Pyrex / borosilicato',
    alphaPerC: 3.3e-6,
    note: 'Muy baja dilatación; resistente a choque térmico en colectores.',
  },
};

export interface MechanicsThermalResult {
  windSpeedMs: number;
  dynamicPressurePa: number;
  windForceN: number;
  windForceKgf: number;
  meets150KmhRequirement: boolean;
  deltaLMm: number;
  finalLengthM: number;
  recommendedRowGapMm: number;
  upliftWarning: string;
}

/**
 * Manual §1.2.2 (p. 25) Wind load F = p * S * sin(a), min 150 km/h design
 * Manual §1.5.13 (p. 97) Linear thermal expansion ΔL = α * L0 * ΔT
 */
export function calculateMechanicsAndThermalExpansion(
  windSpeedKmh: number,
  arrayAreaM2: number,
  tiltDeg: number,
  materialId: StructureMaterialId,
  lengthL0M: number,
  deltaTC: number
): MechanicsThermalResult {
  const safeWindKmh = Math.max(20, windSpeedKmh);
  const windSpeedMs = safeWindKmh / 3.6;
  // Standard aerodynamic dynamic pressure p = 0.5 * rho * v^2 (rho = 1.225 kg/m3)
  const dynamicPressurePa = 0.5 * 1.225 * windSpeedMs * windSpeedMs;
  const sinA = Math.sin((Math.max(5, Math.min(90, tiltDeg)) * Math.PI) / 180);
  const windForceN = dynamicPressurePa * Math.max(0.5, arrayAreaM2) * sinA;
  const windForceKgf = windForceN / 9.81;

  const mat = THERMAL_EXPANSION_MATERIALS[materialId];
  const safeL0 = Math.max(0.5, lengthL0M);
  const deltaLM = mat.alphaPerC * safeL0 * Math.max(0, deltaTC);
  const deltaLMm = deltaLM * 1000;
  const finalLengthM = safeL0 + deltaLM;
  const recommendedRowGapMm = Math.max(10, Math.ceil(deltaLMm * 1.5));

  return {
    windSpeedMs: Number(windSpeedMs.toFixed(1)),
    dynamicPressurePa: Number(dynamicPressurePa.toFixed(0)),
    windForceN: Number(windForceN.toFixed(0)),
    windForceKgf: Number(windForceKgf.toFixed(0)),
    meets150KmhRequirement: safeWindKmh >= 150,
    deltaLMm: Number(deltaLMm.toFixed(2)),
    finalLengthM: Number(finalLengthM.toFixed(4)),
    recommendedRowGapMm,
    upliftWarning:
      'El viento posterior (componente de tracción/arranque hacia arriba) es más crítico que la compresión; mantener 3 cm entre módulos para ventilación.',
  };
}

export type SystemCategory = 'offgrid' | 'offgrid-wind' | 'grid-tied';

export interface MaintenanceTaskItem {
  subsystem: string;
  intervalMonths: 6 | 12 | 24;
  task: string;
  criticalRule: string;
}

export interface MaintenanceScheduleResult {
  generalInspectionMonths: 6 | 12;
  classificationLabel: string;
  annualOmCostLowUsd: number;
  annualOmCostHighUsd: number;
  soilingLossPctMax: number;
  tasks: MaintenanceTaskItem[];
}

/**
 * Manual §2.1.1 (p. 111), §2.9–2.10 (pp. 124–131), §1.5.14 (p. 103)
 */
export function generatePreventiveMaintenancePlan(
  category: SystemCategory,
  installedPowerW: number,
  capexUsd: number
): MaintenanceScheduleResult {
  let generalInspectionMonths: 6 | 12 = 12;
  let classificationLabel = '';

  if (category === 'offgrid-wind') {
    generalInspectionMonths = 6;
    classificationLabel = 'Aislada Híbrida FV + Eólica (cualquier potencia): inspección cada 6 meses';
  } else if (category === 'offgrid') {
    if (installedPowerW > 750) {
      generalInspectionMonths = 6;
      classificationLabel = 'Aislada FV > 750 W: mínimo cada 6 meses';
    } else {
      generalInspectionMonths = 12;
      classificationLabel = 'Aislada FV ≤ 750 W: mínimo cada 12 meses';
    }
  } else {
    if (installedPowerW > 5000) {
      generalInspectionMonths = 6;
      classificationLabel = 'Conectada a Red > 5 kW: mínimo cada 6 meses';
    } else {
      generalInspectionMonths = 12;
      classificationLabel = 'Conectada a Red ≤ 5 kW: mínimo cada 12 meses';
    }
  }

  const tasks: MaintenanceTaskItem[] = [
    {
      subsystem: 'Captadores FV',
      intervalMonths: 6,
      task: 'Inspección visual de suciedad, manchas, fisuras o roturas y limpieza superficial.',
      criticalRule: 'Lavar SOLO con agua (sin detergentes ni raspar en seco). Suciedad no tratada causa hasta ~5% de pérdida.',
    },
    {
      subsystem: 'Captadores FV',
      intervalMonths: 12,
      task: 'Revisión de marcos, juntas de estanqueidad, torque de borneras, diodos bypass y toma a tierra.',
      criticalRule: 'Verificar ausencia de puntos calientes por sombras parciales o conectores oxidados.',
    },
    {
      subsystem: 'Estructura Soporte',
      intervalMonths: 12,
      task: 'Control de corrosión, deformaciones, apriete con llave dinamométrica y sellado de cubierta.',
      criticalRule: 'Asegurar resistencia mínima a rachas de 150 km/h y separación de 3 cm entre placas.',
    },
    {
      subsystem: 'Electrónica y Protecciones',
      intervalMonths: 12,
      task: 'Comprobar alarmas, fusibles, varistores SPD, disyuntor diferencial (≤ 30 mA) y caídas de tensión.',
      criticalRule: 'Probar corte automático anti-isla y verificar estanqueidad de cajas de conexión.',
    },
    {
      subsystem: 'Monitorización / Registro',
      intervalMonths: 6,
      task: 'Verificar conexión remota, descarga de datos del datalogger y desviaciones de rendimiento.',
      criticalRule: 'Comparar energía generada vs irradiación medida para detectar fallos de rama.',
    },
  ];

  if (category === 'offgrid' || category === 'offgrid-wind') {
    tasks.push(
      {
        subsystem: 'Acumuladores (Baterías)',
        intervalMonths: 6,
        task: 'Medir densidad del electrolito con densímetro en vasos abiertos y verificar sulfatación.',
        criticalRule: 'Agitar suavemente y esperar 1 hora antes de medir; añadir agua destilada DESPUÉS de medir densidad.',
      },
      {
        subsystem: 'Acumuladores (Baterías)',
        intervalMonths: 12,
        task: 'Limpieza de bornes con cepillo de alambre fino, grasa protectora y apriete de puentes.',
        criticalRule: 'Mantener sala ventilada (20–25 °C) sin chispas por riesgo de H₂/O₂.',
      },
      {
        subsystem: 'Acumuladores (Nivel)',
        intervalMonths: 24,
        task: 'Control periódico de nivel de electrolito en cubas (mínimo cada 2 años o según fabricante).',
        criticalRule: 'Nunca permitir placas expuestas al aire ni rellenar con agua común (solo destilada).',
      }
    );
  }

  if (category === 'offgrid-wind') {
    tasks.push({
      subsystem: 'Aerogenerador de Apoyo',
      intervalMonths: 6,
      task: 'Engrase de articulaciones móviles en torre/orientación y revisión de regulador eólico.',
      criticalRule: 'Control de amarres, vientos de torre y palas cada 12 meses.',
    });
  }

  const safeCapex = Math.max(0, capexUsd);
  // Manual §1.5.14 (p. 103): annual O&M cost = 1% to 3% of installation value
  const annualOmCostLowUsd = Math.round(safeCapex * 0.01);
  const annualOmCostHighUsd = Math.round(safeCapex * 0.03);

  return {
    generalInspectionMonths,
    classificationLabel,
    annualOmCostLowUsd,
    annualOmCostHighUsd,
    soilingLossPctMax: 5,
    tasks,
  };
}
