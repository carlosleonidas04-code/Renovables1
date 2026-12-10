// Banco domiciliario y recorte evitado en el modelo de 45 MW.
// E = V · Ah · DoD es la energía que se puede extraer de la celda, antes del inversor.
// El despacho de planta reutiliza simulateBessDispatch: no es una orden de CAMMESA.

import { simulateBessDispatch } from './energyPhysics';

export function nominalBatteryKwh(voltageV: number, capacityAh: number): number {
  return (Math.max(0, voltageV) * Math.max(0, capacityAh)) / 1000;
}

export function usableBatteryKwh(nominalKwh: number, depthOfDischarge: number): number {
  const dod = Math.min(1, Math.max(0, depthOfDischarge));
  return Math.max(0, nominalKwh) * dod;
}

export function deliveredAcKwh(usableKwh: number, inverterEfficiency: number): number {
  return Math.max(0, usableKwh) * Math.min(1, Math.max(0, inverterEfficiency));
}

export function autonomyHours(energyKwh: number, loadKw: number): number | null {
  if (loadKw <= 0) return null;
  return Math.max(0, energyKwh) / loadKw;
}

export interface CurtailmentCompare {
  withoutMwh: number;
  withMwh: number;
  avoidedMwh: number;
}

export function curtailmentAvoidedMwh(bessCapacityMwh: number): CurtailmentCompare {
  const withoutMwh = simulateBessDispatch(0).totalCurtailedMwh;
  const withMwh = simulateBessDispatch(Math.max(0, bessCapacityMwh)).totalCurtailedMwh;
  return {
    withoutMwh,
    withMwh,
    avoidedMwh: withoutMwh - withMwh,
  };
}
