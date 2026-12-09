// Lectura didáctica de normas públicas argentinas. No es asesoramiento jurídico.
// Metas: Ley 27.191 (modificatoria de la 26.190) sobre consumo eléctrico.
// Factura: Ley 27.424 es facturación neta (precio de inyección), no canje 1:1 de kWh.

export interface RenewableTarget {
  year: number;
  minimumSharePct: number;
  law: string;
}

export const RENEWABLE_TARGETS: RenewableTarget[] = [
  { year: 2017, minimumSharePct: 8, law: 'Ley 27.191' },
  { year: 2019, minimumSharePct: 12, law: 'Ley 27.191' },
  { year: 2021, minimumSharePct: 16, law: 'Ley 27.191' },
  { year: 2023, minimumSharePct: 18, law: 'Ley 27.191' },
  { year: 2025, minimumSharePct: 20, law: 'Ley 27.191' },
];

export type ProjectPathwayId =
  | 'user-generator'
  | 'wholesale'
  | 'efficiency'
  | 'water-rights';

export interface PathwayDecision {
  id: ProjectPathwayId;
  statute: string;
  why: string;
  sanJuanNote: string;
}

export function classifyEnergyProject(pathway: ProjectPathwayId): PathwayDecision {
  switch (pathway) {
    case 'user-generator':
      return {
        id: pathway,
        statute: 'Ley 27.424 — régimen de generación distribuida',
        why: 'Hay inyección de excedentes desde un usuario de la distribuidora. El crédito es monetario, al precio de inyección.',
        sanJuanNote: 'El trámite de conexión se verifica ante EPRE y la distribuidora. Esta ficha no reemplaza la reglamentación provincial vigente.',
      };
    case 'wholesale':
      return {
        id: pathway,
        statute: 'Ley 26.190 modificada por Ley 27.191 — mercado mayorista / MATER',
        why: 'El proyecto vende energía renovable al sistema o cubre la obligación de un gran usuario. No es un trámite de usuario-generador.',
        sanJuanNote: 'Un parque como Caucete (45 MW) vive en este régimen, no en la Ley 27.424.',
      };
    case 'efficiency':
      return {
        id: pathway,
        statute: 'Fuera de la meta eléctrica de la Ley 27.191',
        why: 'Aislación, solar térmica o URE reducen demanda. No suman MWh renovables inyectados salvo que haya generación eléctrica.',
        sanJuanNote: 'Igual puede exigir habilitación municipal y, si hay gas o electricidad, normas AEA / ENARGAS según el vector.',
      };
    case 'water-rights':
      return {
        id: pathway,
        statute: 'Concesión de agua provincial + Ley 27.191 si vende electricidad',
        why: 'En Cuyo el agua de riego no se usa porque haya un salto útil. Primero está el derecho de agua.',
        sanJuanNote: 'Departamento de Hidráulica / autoridad de riego antes del proyecto eléctrico.',
      };
    default: {
      const _never: never = pathway;
      return _never;
    }
  }
}

export function targetForYear(year: number): RenewableTarget | null {
  const eligible = RENEWABLE_TARGETS.filter((item) => item.year <= year);
  if (eligible.length === 0) return null;
  return eligible[eligible.length - 1];
}

export interface NetBillingInput {
  selfConsumedKwh: number;
  exportedKwh: number;
  importedKwh: number;
  retailArsPerKwh: number;
  injectionArsPerKwh: number;
  fixedChargeArs: number;
}

export interface NetBillingResult {
  generationKwh: number;
  consumptionKwh: number;
  energyChargeArs: number;
  injectionCreditArs: number;
  totalArs: number;
  balanceCloses: boolean;
}

export function calculateNetBilling(input: NetBillingInput): NetBillingResult {
  const self = Math.max(0, input.selfConsumedKwh);
  const exported = Math.max(0, input.exportedKwh);
  const imported = Math.max(0, input.importedKwh);
  const retail = Math.max(0, input.retailArsPerKwh);
  const injection = Math.max(0, input.injectionArsPerKwh);
  const fixed = input.fixedChargeArs;
  const energyChargeArs = imported * retail;
  const injectionCreditArs = exported * injection;
  return {
    generationKwh: self + exported,
    consumptionKwh: self + imported,
    energyChargeArs,
    injectionCreditArs,
    totalArs: energyChargeArs - injectionCreditArs + fixed,
    balanceCloses: true,
  };
}
