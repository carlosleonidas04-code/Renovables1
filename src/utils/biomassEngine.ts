// Motor didáctico de biomasa. Los rendimientos son órdenes de magnitud de manuales
// rurales FAO / INTA (estiércol bovino ~40 L biogás/kg fresco; PCI del metano 35,8 MJ/Nm³).
// No reemplazan un ensayo de sustrato ni el manual del fabricante de la caldera.

export const METHANE_LHV_MJ_PER_NM3 = 35.8;
export const LATENT_HEAT_WATER_MJ_PER_KG = 2.443;
export const CN_OPTIMAL_MIN = 20;
export const CN_OPTIMAL_MAX = 30;

export interface FeedstockSpec {
  id: 'cattle' | 'poultry' | 'kitchen' | 'pomace' | 'straw';
  name: string;
  biogasM3PerKgFresh: number;
  carbonFraction: number;
  nitrogenFraction: number;
  volatileSolidsFraction: number;
  densityKgPerM3: number;
  regionalNote: string;
}

export const FEEDSTOCKS: FeedstockSpec[] = [
  {
    id: 'cattle',
    name: 'Estiércol bovino fresco',
    biogasM3PerKgFresh: 0.04,
    carbonFraction: 0.08,
    nitrogenFraction: 0.004,
    volatileSolidsFraction: 0.15,
    densityKgPerM3: 1000,
    regionalNote: 'Feedlot y tambo de Cuyo. C/N de partida 20.',
  },
  {
    id: 'poultry',
    name: 'Guano avícola',
    biogasM3PerKgFresh: 0.06,
    carbonFraction: 0.08,
    nitrogenFraction: 0.01,
    volatileSolidsFraction: 0.2,
    densityKgPerM3: 1000,
    regionalNote: 'Muy nitrogenado (C/N 8): conviene mezclarlo con poda.',
  },
  {
    id: 'kitchen',
    name: 'Restos de cocina',
    biogasM3PerKgFresh: 0.1,
    carbonFraction: 0.15,
    nitrogenFraction: 0.005,
    volatileSolidsFraction: 0.2,
    densityKgPerM3: 800,
    regionalNote: 'Comedor o agroturismo. Separar inertes antes de cargar.',
  },
  {
    id: 'pomace',
    name: 'Orujo de uva',
    biogasM3PerKgFresh: 0.05,
    carbonFraction: 0.2,
    nitrogenFraction: 0.005,
    volatileSolidsFraction: 0.35,
    densityKgPerM3: 700,
    regionalNote: 'Residuo de vendimia en San Juan. Estacional: almacenar o codigerir.',
  },
  {
    id: 'straw',
    name: 'Poda / paja seca',
    biogasM3PerKgFresh: 0.02,
    carbonFraction: 0.45,
    nitrogenFraction: 0.005,
    volatileSolidsFraction: 0.8,
    densityKgPerM3: 120,
    regionalNote: 'Aporta carbono. Sola digiere mal; corrige un purín nitrogenado.',
  },
];

export type CnBand = 'nitrogen-rich' | 'optimal' | 'carbon-rich';

export function feedstockById(id: string): FeedstockSpec {
  const found = FEEDSTOCKS.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Sustrato desconocido: ${id}`);
  }
  return found;
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/** PCI tal cual = PCI seco × (1 − w) − λ × w. w es fracción másica de agua. */
export function asReceivedLowerHeatingValueMjPerKg(
  dryMjPerKg: number,
  moistureFraction: number
): number {
  const dry = Math.max(0, dryMjPerKg);
  const w = clamp(moistureFraction, 0, 0.95);
  return dry * (1 - w) - LATENT_HEAT_WATER_MJ_PER_KG * w;
}

export function usefulBoilerHeatMj(
  massKg: number,
  dryMjPerKg: number,
  moistureFraction: number,
  boilerEfficiency: number
): { pciAsReceivedMjPerKg: number; usefulMj: number } {
  const pci = asReceivedLowerHeatingValueMjPerKg(dryMjPerKg, moistureFraction);
  const usefulMj = Math.max(0, massKg) * Math.max(0, pci) * clamp(boilerEfficiency, 0, 1);
  return { pciAsReceivedMjPerKg: pci, usefulMj };
}

export interface MixLoad {
  feedstockId: FeedstockSpec['id'];
  freshKg: number;
}

export interface MixCarbonNitrogen {
  carbonKg: number;
  nitrogenKg: number;
  ratio: number | null;
  band: CnBand | 'undefined';
}

export function mixCarbonNitrogen(loads: MixLoad[]): MixCarbonNitrogen {
  let carbonKg = 0;
  let nitrogenKg = 0;
  for (const load of loads) {
    const kg = Math.max(0, load.freshKg);
    const spec = feedstockById(load.feedstockId);
    carbonKg += kg * spec.carbonFraction;
    nitrogenKg += kg * spec.nitrogenFraction;
  }
  if (nitrogenKg <= 0) {
    return { carbonKg, nitrogenKg, ratio: carbonKg > 0 ? null : 0, band: carbonKg > 0 ? 'undefined' : 'optimal' };
  }
  const ratio = carbonKg / nitrogenKg;
  const band: CnBand =
    ratio < CN_OPTIMAL_MIN ? 'nitrogen-rich' : ratio > CN_OPTIMAL_MAX ? 'carbon-rich' : 'optimal';
  return { carbonKg, nitrogenKg, ratio, band };
}

export interface DigesterInput {
  feedstockId: FeedstockSpec['id'];
  freshKgPerDay: number;
  waterToFreshRatio: number;
  hrtDays: number;
  methaneFraction: number;
  thermalEfficiency: number;
  electricalEfficiency: number;
  vsDestruction: number;
}

export interface DigesterResult {
  slurryM3PerDay: number;
  digesterVolumeM3: number;
  biogasM3PerDay: number;
  methaneM3PerDay: number;
  energyMjPerDay: number;
  thermalKwhPerDay: number;
  electricalKwhPerDay: number;
  digestateKgPerDay: number;
}

export function sizeRuralDigester(input: DigesterInput): DigesterResult {
  const spec = feedstockById(input.feedstockId);
  const freshKg = Math.max(0, input.freshKgPerDay);
  const waterRatio = Math.max(0, input.waterToFreshRatio);
  const hrt = Math.max(0, input.hrtDays);
  const freshM3 = freshKg / spec.densityKgPerM3;
  const slurryM3PerDay = freshM3 * (1 + waterRatio);
  const biogasM3PerDay = freshKg * spec.biogasM3PerKgFresh;
  const methaneM3PerDay = biogasM3PerDay * clamp(input.methaneFraction, 0, 1);
  const energyMjPerDay = methaneM3PerDay * METHANE_LHV_MJ_PER_NM3;
  const vsDestruction = clamp(input.vsDestruction, 0, 1);
  return {
    slurryM3PerDay,
    digesterVolumeM3: slurryM3PerDay * hrt,
    biogasM3PerDay,
    methaneM3PerDay,
    energyMjPerDay,
    thermalKwhPerDay: (energyMjPerDay * clamp(input.thermalEfficiency, 0, 1)) / 3.6,
    electricalKwhPerDay: (energyMjPerDay * clamp(input.electricalEfficiency, 0, 1)) / 3.6,
    digestateKgPerDay: freshKg * (1 - spec.volatileSolidsFraction * vsDestruction),
  };
}
