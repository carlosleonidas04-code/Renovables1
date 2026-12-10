import { QuizQuestion, SyllabusBlock, WorkedProblem } from './catedraTypes';

export const THERMAL_REFERENCE =
  'Altitud solar 90° − |φ − δ| para 31,5° S, y recta η = η0 − a1·ΔT/G. Zona templada cálida de la ciudad de San Juan (IRAM 11603): no vale para la precordillera. Coeficientes didácticos, no un ensayo.';

export const THERMAL_SYLLABUS: SyllabusBlock[] = [
  {
    id: 'sol',
    title: '1. Sol de invierno y de verano',
    detail: 'En San Juan el mediodía de diciembre queda cerca de los 82° y el de junio cerca de los 35°. El mismo alero no se porta igual.',
    outcomes: ['Calcular la altitud con la latitud y la declinación.', 'No copiar un alero de otra latitud.'],
  },
  {
    id: 'colector',
    title: '2. Plano contra tubo evacuado',
    detail: 'Con poco salto de temperatura gana el plano (η0 más alto). Cuando el agua está muy por encima del aire, pierde menos el tubo evacuado.',
    outcomes: ['Leer ΔT/G.', 'No elegir tecnología por el folleto.'],
  },
  {
    id: 'envolvente',
    title: '3. Pérdida y ganancia',
    detail: 'La envolvente pierde UA·ΔT·24. La ventana gana según SHGC, pero solo la parte que el alero no tapa.',
    outcomes: ['Separar kWh de pérdida y kWh de ganancia.', 'Un vidrio grande al oeste no es “más bioclimático”.'],
  },
  {
    id: 'oficio',
    title: '4. Oficio en Cuyo',
    detail: 'Agua dura, termosifón y respaldo eléctrico. El colector no reemplaza la aislación si la casa pierde de noche.',
    outcomes: ['Nombrar el respaldo.', 'Medir antes de prometer fracción solar.'],
  },
];

export const THERMAL_WORKED_PROBLEMS: WorkedProblem[] = [
  {
    id: 'altitud',
    title: 'Mediodía en San Juan',
    given: 'Latitud −31,5°. Diciembre δ = −23,45°. Junio δ = +23,45°.',
    steps: [
      'Verano: |−31,5 − (−23,45)| = 8,05° → altitud 81,95°.',
      'Invierno: |−31,5 − 23,45| = 54,95° → altitud 35,05°.',
    ],
    result: 'El laboratorio redondea a 82° y 35°. El sol de invierno entra; el de verano pasa alto.',
  },
  {
    id: 'alero',
    title: 'Alero de 0,60 m y ventana de 1,20 m',
    given: 'Misma fachada norte en las dos altitudes.',
    steps: [
      'Sombra = profundidad / tan(altitud).',
      'En invierno la sombra cubre una fracción grande menos que en la cuenta mal hecha de “el alero siempre tapa”.',
    ],
    result: 'El alero corto deja pasar el sol bajo y recorta el sol alto. Hay que medir la fracción, no afirmarla.',
  },
  {
    id: 'recta',
    title: 'Quién gana a ΔT = 50 K y 600 W/m²',
    given: 'Plano η0 0,75 y a1 3,5. Evacuado η0 0,62 y a1 1,1.',
    steps: [
      'Plano: 0,75 − 3,5·50/600 = 0,458.',
      'Evacuado: 0,62 − 1,1·50/600 = 0,528.',
    ],
    result: 'A ese salto gana el tubo. Con el agua apenas tibia y 900 W/m², gana el plano.',
  },
];

export const THERMAL_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'En diciembre, al mediodía, el sol en San Juan está…',
    options: ['Casi en el horizonte', 'Cerca de los 35°', 'Cerca de los 82°', 'Siempre a 45°'],
    correctIndex: 2,
    why: 'La ciudad está al sur del trópico. En el solsticio de diciembre el sol pasa alto.',
  },
  {
    id: 'q2',
    prompt: 'Un alero bien puesto…',
    options: [
      'Tapa la ventana todo el año',
      'Sombra más cuando el sol está alto que cuando está bajo',
      'Solo sirve en la cordillera',
      'Reemplaza el colector',
    ],
    correctIndex: 1,
    why: 'La sombra horizontal es profundidad / tan(altitud). A mayor altitud, menor sombra.',
  },
  {
    id: 'q3',
    prompt: 'Con mucho ΔT/G conviene mirar primero…',
    options: ['El colector de menor a1', 'El de mayor η0, siempre', 'La marca del tanque', 'El color del techo'],
    correctIndex: 0,
    why: 'a1 es la pendiente de pérdidas. El tubo evacuado pierde menos por cada grado.',
  },
  {
    id: 'q4',
    prompt: 'UA·ΔT·24 / 1000 da…',
    options: ['Potencia del colector en W', 'kWh/día que se van por la envolvente', 'Litros de agua', 'La latitud'],
    correctIndex: 1,
    why: 'UA está en W/K. Por 24 h y dividido 1000 queda energía diaria.',
  },
  {
    id: 'q5',
    prompt: 'La ficha de la ciudad de San Juan…',
    options: [
      'Sirve igual en la precordillera',
      'Es zona templada cálida y no se traslada a la cordillera',
      'Es la misma que Ushuaia',
      'La fija la Ley 27.424',
    ],
    correctIndex: 1,
    why: 'IRAM 11603 cambia con la altura. Esta cátedra es la ciudad, no Iglesia.',
  },
  {
    id: 'q6',
    prompt: 'La fracción de sombra igual a 1 significa…',
    options: ['Ventana al sol', 'Ventana cubierta por la sombra del alero', 'Colector apagado', 'Noche'],
    correctIndex: 1,
    why: 'Es la parte de la altura de la ventana que ya quedó en sombra.',
  },
];
