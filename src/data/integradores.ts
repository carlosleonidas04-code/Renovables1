// Integradores anuales: el hilo que une las materias de cada año.
// Cada materia del plan aporta a exactamente un hito del integrador de su año
// (lo verifica integradores.test.ts). Es una propuesta de la plataforma:
// falta confirmarla con los docentes de PP I, II y III.

import { YearNumber } from './curriculumData';

export interface IntegradorHito {
  id: string;
  title: string;
  detail: string;
  subjects: string[];
}

export interface Integrador {
  year: YearNumber;
  title: string;
  question: string;
  client: string;
  deliverable: string;
  practicum: string;
  hitos: IntegradorHito[];
}

export const INTEGRADORES: Integrador[] = [
  {
    year: 1,
    title: 'Relevamiento energético de un edificio sanjuanino',
    question: '¿Cuánta energía usa y pierde un edificio real?',
    client: 'Una vivienda o una escuela de tu departamento, con factura de los últimos 12 meses.',
    deliverable: 'Informe de relevamiento con inventario de cargas, unifilar y propuesta solar térmica.',
    practicum: 'practica-profesionalizante-1',
    hitos: [
      {
        id: 'cargas',
        title: 'Inventario de cargas y consumo',
        detail: 'Listá cada artefacto con potencia y horas de uso. Contrastá el total con la factura.',
        subjects: ['electrotecnia', 'matematica-aplicada', 'informatica-aplicada'],
      },
      {
        id: 'instalacion',
        title: 'Estado de la instalación eléctrica',
        detail: 'Dibujá el unifilar, revisá secciones y protecciones, anotá riesgos a la vista.',
        subjects: ['instalaciones-electricas', 'quimica-aplicada'],
      },
      {
        id: 'termica',
        title: 'Propuesta solar térmica',
        detail: 'Dimensioná un colector para agua caliente y estimá el gas o la electricidad que ahorra.',
        subjects: ['energia-solar-termica', 'fisica-aplicada', 'energias-renovables-intro'],
      },
      {
        id: 'informe-1',
        title: 'Informe y presentación',
        detail: 'Redactá el informe con estructura técnica y presentalo con su impacto ambiental y social.',
        subjects: ['alfabetizacion-academica', 'tecnologia-ambiente-sociedad', 'practica-profesionalizante-1'],
      },
    ],
  },
  {
    year: 2,
    title: 'Proyecto integrador San Juan',
    question: '¿Qué sistema renovable le conviene a ese cliente?',
    client: 'El mismo edificio del primer año, u otro cliente real de San Juan.',
    deliverable: 'Memoria técnica de una instalación FV conectada a red, con alternativas evaluadas.',
    practicum: 'practica-profesionalizante-2',
    hitos: [
      {
        id: 'fv',
        title: 'Recurso solar y generador FV',
        detail: 'Inclinación a 31,5° S, strings verificados en frío y en calor, inversor y producción mensual.',
        subjects: ['energia-solar-fotovoltaica'],
      },
      {
        id: 'alternativas',
        title: 'Alternativas renovables evaluadas',
        detail: 'Compará con eólica, minihidráulica o biomasa según el sitio y justificá la elección.',
        subjects: ['energia-eolica', 'energia-minihidraulica', 'energia-biomasa', 'instalaciones-termicas-eficientes'],
      },
      {
        id: 'planos',
        title: 'Planos y documentación',
        detail: 'Planta de techo, unifilar FV y detalles de montaje con normas IRAM.',
        subjects: ['representacion-grafica'],
      },
      {
        id: 'proyecto',
        title: 'Plan de obra y equipo',
        detail: 'Cronograma, costos, roles del equipo y riesgos del proyecto.',
        subjects: ['gestion-de-proyectos', 'habilidades-socioemocionales'],
      },
      {
        id: 'memoria',
        title: 'Memoria técnica y defensa',
        detail: 'Memoria completa con cálculos verificados, presentada en la Práctica Profesionalizante II.',
        subjects: ['practica-profesionalizante-2'],
      },
    ],
  },
  {
    year: 3,
    title: 'Auditoría, operación y negocio',
    question: '¿Cómo se habilita, se opera y se financia?',
    client: 'Una pyme, una finca o un edificio público de San Juan.',
    deliverable: 'Carpeta de obra: auditoría, encuadre legal, plan de seguridad, O&M y modelo de negocio.',
    practicum: 'practica-profesionalizante-3',
    hitos: [
      {
        id: 'auditoria',
        title: 'Auditoría energética y mejoras',
        detail: 'Línea de base, medidas de uso racional y mejoras bioclimáticas con su ahorro.',
        subjects: ['uso-racional-energia', 'arquitectura-bioclimatica'],
      },
      {
        id: 'legal',
        title: 'Encuadre legal y conexión',
        detail: 'Régimen que corresponde (Ley 27.424 o 27.191), trámite ante EPRE y facturación neta.',
        subjects: ['marco-juridico', 'etica-deontologia'],
      },
      {
        id: 'operacion',
        title: 'Operación, seguridad y control',
        detail: 'Matriz IPER, bloqueo y etiquetado, plan de O&M, almacenamiento y automatización del excedente.',
        subjects: ['seguridad-salud-ambiente', 'gestion-centrales-renovables', 'inmotica-domotica'],
      },
      {
        id: 'negocio',
        title: 'Modelo de negocio',
        detail: 'VAN, TIR, propuesta de valor y cómo se ofrece el servicio en el mercado local.',
        subjects: ['emprendedorismo'],
      },
      {
        id: 'defensa',
        title: 'Carpeta de obra y defensa oral',
        detail: 'Carpeta completa con resumen en inglés técnico, defendida en la Práctica Profesionalizante III.',
        subjects: ['ingles-tecnico', 'practica-profesionalizante-3'],
      },
    ],
  },
];

export function integradorOf(year: YearNumber): Integrador {
  return INTEGRADORES.find((i) => i.year === year) ?? INTEGRADORES[0];
}

export function hitoOf(subjectId: string): { integrador: Integrador; hito: IntegradorHito } | null {
  for (const integrador of INTEGRADORES) {
    const hito = integrador.hitos.find((h) => h.subjects.includes(subjectId));
    if (hito) return { integrador, hito };
  }
  return null;
}
