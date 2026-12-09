// Cálculo didáctico de instalación de BT. ρ = 0,0225 Ω·mm²/m es un valor de diseño
// en caliente (~70 °C), no la resistividad a 20 °C. La tabla de admisible es de
// orden de magnitud para Cu/PVC: la sección de obra sale de AEA 90364 vigente.

export const COPPER_RHO_OHM_MM2_PER_M = 0.0225;
export const DROP_LIMIT_LIGHTING_PCT = 3;
export const DROP_LIMIT_POWER_PCT = 5;

export interface AmpacityRow {
  sectionMm2: number;
  amps: number;
}

export const PVC_CU_AMPACITY: AmpacityRow[] = [
  { sectionMm2: 1.5, amps: 15 },
  { sectionMm2: 2.5, amps: 21 },
  { sectionMm2: 4, amps: 28 },
  { sectionMm2: 6, amps: 36 },
  { sectionMm2: 10, amps: 50 },
  { sectionMm2: 16, amps: 66 },
  { sectionMm2: 25, amps: 88 },
];

export type SupplySystem = 'single-phase' | 'three-phase';
export type CircuitUse = 'lighting' | 'power';
export type SelectivityClass = 'none' | 'partial' | 'total';

export interface VoltageDropInput {
  currentA: number;
  lengthM: number;
  sectionMm2: number;
  system: SupplySystem;
  voltageV: number;
  powerFactor: number;
  use: CircuitUse;
}

export interface VoltageDropResult {
  dropV: number;
  dropPct: number;
  limitPct: number;
  acceptable: boolean;
}

export function selectCopperSectionMm2(designCurrentA: number): number | null {
  const current = Math.max(0, designCurrentA);
  const row = PVC_CU_AMPACITY.find((item) => item.amps >= current);
  return row ? row.sectionMm2 : null;
}

export function voltageDrop(input: VoltageDropInput): VoltageDropResult {
  const current = Math.max(0, input.currentA);
  const length = Math.max(0, input.lengthM);
  const section = Math.max(0.1, input.sectionMm2);
  const voltage = Math.max(1, input.voltageV);
  const pf = Math.min(1, Math.max(0, input.powerFactor));
  const ohmic = (COPPER_RHO_OHM_MM2_PER_M * length * current) / section;
  const dropV =
    input.system === 'single-phase' ? 2 * ohmic : Math.sqrt(3) * ohmic * pf;
  const dropPct = (dropV / voltage) * 100;
  const limitPct = input.use === 'lighting' ? DROP_LIMIT_LIGHTING_PCT : DROP_LIMIT_POWER_PCT;
  return { dropV, dropPct, limitPct, acceptable: dropPct <= limitPct + 1e-9 };
}

/** Regla didáctica de selectividad entre térmicas de la misma familia. No sustituye la tabla del fabricante. */
export function thermalSelectivity(upstreamInA: number, downstreamInA: number): SelectivityClass {
  const down = Math.max(0.1, downstreamInA);
  const ratio = upstreamInA / down;
  if (!(upstreamInA > downstreamInA)) return 'none';
  if (ratio >= 2.5) return 'total';
  if (ratio >= 1.6) return 'partial';
  return 'none';
}
