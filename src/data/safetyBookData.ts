import { QuizQuestion, SyllabusBlock, WorkedProblem } from './catedraTypes';

export const SAFETY_REFERENCE =
  'Criterio didáctico: IPER = probabilidad × severidad (1 a 5). Altura desde 2,00 m (criterio usual del Decreto 911/96). MBTS: 50 V CA / 120 V CC. Confirmar textos vigentes de la SRT antes de una obra.';

export const SAFETY_SYLLABUS: SyllabusBlock[] = [
  {
    id: 'iper',
    title: '1. IPER',
    detail: 'El número es probabilidad por severidad. 20 no se “cuida con un casco”: exige eliminar o no hacer la tarea así.',
    outcomes: ['Puntuar las dos escalas por separado.', 'No promediar riesgo de caída con riesgo de polvo.'],
  },
  {
    id: 'jerarquia',
    title: '2. Jerarquía de control',
    detail: 'Eliminar, ingeniería, administrativo, EPP. El EPP es el último escalón, no el primero.',
    outcomes: ['Proponer una baranda antes que un arnés como única medida.', 'Escribir el control que corresponde a la banda.'],
  },
  {
    id: 'altura-cc',
    title: '3. Altura y corriente continua',
    detail: 'Desde 2 m hay trabajo en altura. Por encima de 50 V CA o 120 V CC no es muy baja tensión: un string FV es trabajo con energía peligrosa aunque el inversor esté en “standby”.',
    outcomes: ['No abrir un conector MC4 bajo carga.', 'Pedir línea de vida en cubierta.'],
  },
  {
    id: 'loto',
    title: '4. LOTO',
    detail: 'Identificar CA y CC, abrir, bloquear con candado personal, verificar ausencia de tensión, y solo entonces intervenir.',
    outcomes: ['Un cartel sin candado no es bloqueo.', 'Verificar con instrumento, no con la luz del display.'],
  },
];

export const SAFETY_WORKED_PROBLEMS: WorkedProblem[] = [
  {
    id: 'cubierta',
    title: 'Cubierta a 4 m',
    given: 'Probabilidad 4, severidad 5, altura 4 m, string de 400 V CC.',
    steps: ['Puntaje = 20, banda crítica: no se empieza así.', 'Hay altura y hay tensión por encima de MBTS.'],
    result: 'Se rediseña la tarea (andamio, línea de vida, string abierto y verificado) antes de subir.',
  },
  {
    id: 'taller',
    title: 'Fuente de 24 V en el banco',
    given: '24 V CC, mesa a 0,9 m, probabilidad 2, severidad 2.',
    steps: ['Puntaje = 4, banda baja.', '24 V no supera 120 V CC. 0,9 m no es trabajo en altura.'],
    result: 'Alcanza el cuidado de banco y EPP menor. No se copia el procedimiento de un parque.',
  },
  {
    id: 'loto',
    title: 'Display apagado',
    given: 'El inversor muestra 0 W y alguien va a desconectar el string.',
    steps: ['0 W no es ausencia de tensión.', 'Seccionador CC, candado, medición CAT.'],
    result: 'Sin verificación medida, la tarea no empieza.',
  },
];

export const SAFETY_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'Un riesgo 4 × 5 exige como mínimo…',
    options: ['Casco', 'Un cartel', 'Control de ingeniería', 'Eliminar o no hacer la tarea en esas condiciones'],
    correctIndex: 3,
    why: '20 está en la banda crítica. El EPP no alcanza como medida principal.',
  },
  {
    id: 'q2',
    prompt: 'El arnés entra en el criterio didáctico desde…',
    options: ['0,5 m', '1 m', '2,00 m', '10 m'],
    correctIndex: 2,
    why: 'Es el umbral usual de trabajo en altura que usa este laboratorio, alineado al Decreto 911/96.',
  },
  {
    id: 'q3',
    prompt: '¿Cuál sigue siendo muy baja tensión en el criterio del laboratorio?',
    options: ['48 V CC', '230 V CA', '400 V CC de string', '380 V CA'],
    correctIndex: 0,
    why: 'El corte didáctico es 50 V CA y 120 V CC. 48 V CC queda debajo.',
  },
  {
    id: 'q4',
    prompt: 'LOTO exige…',
    options: [
      'Avisar por WhatsApp',
      'Candado personal y verificación de ausencia de tensión',
      'Solo bajar la térmica de iluminación',
      'Trabajar rápido para no bloquear',
    ],
    correctIndex: 1,
    why: 'Sin candado y sin medición no hay bloqueo.',
  },
  {
    id: 'q5',
    prompt: 'La jerarquía correcta empieza por…',
    options: ['EPP', 'Eliminar el peligro', 'Más carteles', 'Un seguro más caro'],
    correctIndex: 1,
    why: 'El EPP es el último recurso de la jerarquía.',
  },
  {
    id: 'q6',
    prompt: 'Un string fotovoltaico al sol…',
    options: [
      'Está seguro si el inversor está apagado y nadie midió',
      'Puede seguir en tensión continua y sostener un arco',
      'Es MBTS por ser renovable',
      'Se desconecta solo al sacar el medidor de la distribuidora',
    ],
    correctIndex: 1,
    why: 'La continua del string no pasa por cero. Apagar el inversor no alcanza.',
  },
];
