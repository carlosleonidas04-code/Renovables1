// Despacho didáctico de cargas diferibles. No habla Modbus ni reemplaza un BMS.

export interface ScheduledLoad {
  id: string;
  watts: number;
  startHour: number;
  hours: number;
}

export interface LoadScheduleResult {
  energyKwhPerDay: number;
  peakW: number;
  peakHour: number;
  hourlyW: number[];
}

export function scheduleLoads(loads: ScheduledLoad[]): LoadScheduleResult {
  const hourlyW = Array.from({ length: 24 }, () => 0);
  let energyWh = 0;
  for (const load of loads) {
    const watts = Math.max(0, load.watts);
    const hours = Math.min(24, Math.max(0, load.hours));
    const start = ((Math.trunc(load.startHour) % 24) + 24) % 24;
    energyWh += watts * hours;
    const whole = Math.floor(hours);
    const fraction = hours - whole;
    for (let step = 0; step < whole; step += 1) {
      hourlyW[(start + step) % 24] += watts;
    }
    if (fraction > 0) {
      hourlyW[(start + whole) % 24] += watts * fraction;
    }
  }
  let peakW = 0;
  let peakHour = 0;
  hourlyW.forEach((value, hour) => {
    if (value > peakW) {
      peakW = value;
      peakHour = hour;
    }
  });
  return { energyKwhPerDay: energyWh / 1000, peakW, peakHour, hourlyW };
}

export interface SurplusRelayInput {
  pvW: number;
  servedLoadW: number;
  chargerW: number;
  batterySocPct: number;
  batterySocMaxPct: number;
  heaterRatingW: number;
}

export interface SurplusRelayResult {
  surplusW: number;
  chargeW: number;
  heaterW: number;
  curtailedW: number;
  gridImportW: number;
}

/** Prioridad: carga servida, después batería si no está llena, después termotanque diferible. */
export function divertPvSurplus(input: SurplusRelayInput): SurplusRelayResult {
  const pv = Math.max(0, input.pvW);
  const served = Math.max(0, input.servedLoadW);
  const gridImportW = Math.max(0, served - pv);
  const surplusW = Math.max(0, pv - served);
  const batteryFull = input.batterySocPct >= input.batterySocMaxPct;
  const chargeW = batteryFull ? 0 : Math.min(surplusW, Math.max(0, input.chargerW));
  const afterCharge = surplusW - chargeW;
  const heaterW = Math.min(afterCharge, Math.max(0, input.heaterRatingW));
  return {
    surplusW,
    chargeW,
    heaterW,
    curtailedW: afterCharge - heaterW,
    gridImportW,
  };
}
