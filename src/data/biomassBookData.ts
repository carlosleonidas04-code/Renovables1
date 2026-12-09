import { QuizQuestion, SyllabusBlock, WorkedProblem } from './catedraTypes';

export const BIOMASS_REFERENCE =
  'FAO — manuales de biodigestores rurales (español) e IDAE — biomasa térmica. Rendimientos didácticos, no un ensayo de laboratorio.';

export const BIOMASS_SYLLABUS: SyllabusBlock[] = [
  {
    id: 'recurso',
    title: '1. Recurso y humedad',
    detail: 'Orujo, alperujo, poda, estiércol y fracción orgánica. El PCI útil cae con el agua porque hay menos combustible y hay que evaporarla.',
    outcomes: ['Distinguir PCI seco y PCI tal cual.', 'Elegir combustión solo si el residuo está seco.'],
  },
  {
    id: 'cn',
    title: '2. Relación C/N',
    detail: 'La mezcla se calcula con masas de carbono y de nitrógeno, no promediando los C/N. La ventana de trabajo es 20 a 30.',
    outcomes: ['Corregir un guano con poda.', 'Reconocer inhibición por amoníaco.'],
  },
  {
    id: 'digestor',
    title: '3. Digestor rural',
    detail: 'Volumen = caudal de mezcla × TRH. El biogás se estima con un rendimiento por kilo fresco y se parte en metano, calor y electricidad.',
    outcomes: ['Dimensionar el tanque.', 'Pasar m³ de metano a kWh con 35,8 MJ/Nm³.'],
  },
  {
    id: 'oficio',
    title: '4. Oficio en Cuyo',
    detail: 'La vendimia es estacional. El digestato vuelve al suelo solo si no arrastra inertes ni patógenos sin tratar.',
    outcomes: ['Nombrar el residuo local.', 'No prometer biogás de poda seca sin codigestión.'],
  },
];

export const BIOMASS_WORKED_PROBLEMS: WorkedProblem[] = [
  {
    id: 'tambo',
    title: 'Tambo de 100 kg/día',
    given: 'Estiércol bovino, dilución 1:1, TRH 30 días, 60% de metano, cocina al 55%.',
    steps: [
      'Caudal de mezcla = 100/1000 × 2 = 0,20 m³/día.',
      'Volumen = 0,20 × 30 = 6 m³.',
      'Biogás = 100 × 0,04 = 4 m³/día; metano = 2,4 m³.',
    ],
    result: '85,92 MJ/día y 13,12 kWh térmicos útiles en la cocina.',
  },
  {
    id: 'poda',
    title: 'Corregir C/N',
    given: '100 kg de estiércol bovino (C/N 20) y 10 kg de poda (C/N 90).',
    steps: [
      'Carbono = 8,0 + 4,5 = 12,5 kg.',
      'Nitrógeno = 0,40 + 0,05 = 0,45 kg.',
      'C/N = 12,5 / 0,45 = 27,8.',
    ],
    result: 'La mezcla entra en la ventana 20–30. Promediar 20 y 90 habría dado un número falso.',
  },
  {
    id: 'leña',
    title: 'Leña húmeda en caldera',
    given: 'PCI seco 18 MJ/kg, humedad 20%, rendimiento de caldera 80%, 100 kg.',
    steps: [
      'PCI tal cual = 18 × 0,8 − 2,443 × 0,2 = 13,911 MJ/kg.',
      'Calor útil = 100 × 13,911 × 0,8.',
    ],
    result: '1.113 MJ útiles. Secar el combustible vale más que agrandar la caldera.',
  },
];

export const BIOMASS_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: '¿Cómo se combina el C/N de dos sustratos?',
    options: [
      'Promedio simple de los dos C/N',
      'Suma de carbonos sobre suma de nitrógenos, pesada por masa',
      'Siempre 25, si el manual lo dice',
      'Solo cuenta el sustrato mayoritario',
    ],
    correctIndex: 1,
    why: 'El C/N es un cociente de masas. Promediar los cocientes cambia el resultado.',
  },
  {
    id: 'q2',
    prompt: '100 kg de estiércol bovino fresco, con el rendimiento didáctico de 0,04 m³/kg, producen…',
    options: ['0,4 m³', '4 m³', '40 m³', '100 m³'],
    correctIndex: 1,
    why: '0,04 m³/kg × 100 kg = 4 m³ de biogás, no de metano puro.',
  },
  {
    id: 'q3',
    prompt: 'Subir la humedad del combustible…',
    options: [
      'Aumenta el PCI tal cual',
      'No cambia nada si el PCI seco se mantiene',
      'Baja el PCI tal cual y obliga a evaporar agua',
      'Solo importa en biogás, no en caldera',
    ],
    correctIndex: 2,
    why: 'Hay menos masa seca y el calor latente del agua sale del proceso.',
  },
  {
    id: 'q4',
    prompt: 'El volumen del digestor didáctico es…',
    options: [
      'Caudal de mezcla × TRH',
      'Biogás × TRH',
      'Masa fresca × PCI',
      'Solo el volumen de agua',
    ],
    correctIndex: 0,
    why: 'El tiempo de retención hidráulica retiene la mezcla, no el gas.',
  },
  {
    id: 'q5',
    prompt: '¿Por qué el orujo de San Juan no se trata como un caudal constante?',
    options: [
      'Porque no tiene carbono',
      'Porque la vendimia es estacional',
      'Porque el biogás no se puede almacenar',
      'Porque AEA 90364 lo prohíbe',
    ],
    correctIndex: 1,
    why: 'El recurso aparece en la cosecha. Hay que almacenar, codigerir o aceptar un factor de capacidad bajo.',
  },
  {
    id: 'q6',
    prompt: 'El digestato del modelo…',
    options: [
      'Desaparece por completo',
      'Es casi toda la masa fresca menos los sólidos volátiles destruidos',
      'Es solo metano líquido',
      'No se puede aplicar al suelo nunca',
    ],
    correctIndex: 1,
    why: 'La mayor parte de la masa sigue siendo agua y sólidos. El gas es una fracción.',
  },
];
