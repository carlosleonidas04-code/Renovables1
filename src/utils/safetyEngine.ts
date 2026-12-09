// Matriz IPER didáctica y umbrales de oficio.
// Altura: 2,00 m como criterio usual del Decreto 911/96 (construcción). Confirmá el texto vigente.
// Muy baja tensión: 50 V CA / 120 V CC, frontera IEC de MBTS. No autoriza a trabajar con tensión.

export type RiskBand = 'low' | 'medium' | 'high' | 'critical';
export type ControlTier = 'epp' | 'administrative' | 'engineering' | 'eliminate';

export const CONTROL_HIERARCHY: ControlTier[] = [
  'eliminate',
  'engineering',
  'administrative',
  'epp',
];

export interface RiskAssessment {
  score: number;
  band: RiskBand;
  minimumControl: ControlTier;
}

export function assessRisk(probability1to5: number, severity1to5: number): RiskAssessment {
  const probability = clampInt(probability1to5, 1, 5);
  const severity = clampInt(severity1to5, 1, 5);
  const score = probability * severity;
  if (score <= 4) return { score, band: 'low', minimumControl: 'epp' };
  if (score <= 9) return { score, band: 'medium', minimumControl: 'administrative' };
  if (score <= 16) return { score, band: 'high', minimumControl: 'engineering' };
  return { score, band: 'critical', minimumControl: 'eliminate' };
}

export function workAtHeightRequiresHarness(heightM: number): boolean {
  return heightM >= 2;
}

export function isLiveWorkAboveElv(voltageAc: number, voltageDc: number): boolean {
  return voltageAc > 50 || voltageDc > 120;
}

export const LOTO_STEPS = [
  'Identificar todas las fuentes: CA de red y CC del string.',
  'Apagar el inversor y abrir el seccionador CC.',
  'Bloquear y etiquetar (candado personal, una persona por candado).',
  'Verificar ausencia de tensión en CA y en CC con instrumento CAT adecuado.',
  'Poner a tierra o en cortocircuito solo si el procedimiento de la planta lo exige.',
] as const;

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}
