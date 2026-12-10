// Geometría solar y balance térmico didácticos para San Juan (31,5° S).
// η = η0 − a1·ΔT/G es la recta de un colector plano; no es un ensayo INTI.
// La altitud al mediodía sale de 90° − |φ − δ|. Diciembre: δ = −23,45°. Junio: δ = +23,45°.

export const SAN_JUAN_LATITUDE_DEG = -31.5;
export const SUMMER_SOLSTICE_DECLINATION_DEG = -23.45;
export const WINTER_SOLSTICE_DECLINATION_DEG = 23.45;

export interface CollectorCurve {
  id: 'flat' | 'evacuated';
  label: string;
  eta0: number;
  a1WPerM2K: number;
}

export const COLLECTOR_CURVES: CollectorCurve[] = [
  { id: 'flat', label: 'Plano', eta0: 0.75, a1WPerM2K: 3.5 },
  { id: 'evacuated', label: 'Tubo evacuado', eta0: 0.62, a1WPerM2K: 1.1 },
];

export function solarNoonAltitudeDeg(latitudeDeg: number, declinationDeg: number): number {
  return 90 - Math.abs(latitudeDeg - declinationDeg);
}

export function collectorEfficiency(
  curve: CollectorCurve,
  irradianceWm2: number,
  meanFluidC: number,
  ambientC: number
): number {
  if (irradianceWm2 <= 20) return 0;
  const eta = curve.eta0 - (curve.a1WPerM2K * Math.max(0, meanFluidC - ambientC)) / irradianceWm2;
  return Math.min(curve.eta0, Math.max(0, eta));
}

/** Sombra del alero sobre la ventana, de arriba hacia abajo. 1 = ventana cubierta. */
export function overhangShadeFraction(
  altitudeDeg: number,
  overhangDepthM: number,
  windowHeightM: number
): number {
  if (windowHeightM <= 0 || overhangDepthM <= 0 || altitudeDeg <= 0 || altitudeDeg >= 90) {
    return 0;
  }
  const shadowM = overhangDepthM / Math.tan((altitudeDeg * Math.PI) / 180);
  return Math.min(1, Math.max(0, shadowM / windowHeightM));
}

/** Pérdida diaria por la envolvente cuando el exterior está más frío que el interior. */
export function dailyConductionLoadKwh(uaWK: number, indoorC: number, outdoorMeanC: number): number {
  const delta = Math.max(0, indoorC - outdoorMeanC);
  return (Math.max(0, uaWK) * delta * 24) / 1000;
}

export function windowSolarGainKwh(
  shgc: number,
  irradianceWm2: number,
  areaM2: number,
  sunHours: number,
  shadeFraction: number
): number {
  const admitted = 1 - Math.min(1, Math.max(0, shadeFraction));
  const gainW =
    Math.min(1, Math.max(0, shgc)) *
    Math.max(0, irradianceWm2) *
    Math.max(0, areaM2) *
    admitted;
  return (gainW * Math.max(0, sunHours)) / 1000;
}
