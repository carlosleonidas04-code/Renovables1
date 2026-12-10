import { QuizQuestion, SyllabusBlock, WorkedProblem } from './catedraTypes';

export const BESS_REFERENCE =
  'Modelo didáctico Caucete: 45 MW pico y tope de evacuación 32 MW. Banco: E = V · Ah · DoD, antes del inversor. No es un despacho de CAMMESA ni una garantía de ciclo de vida.';

export const BESS_SYLLABUS: SyllabusBlock[] = [
  {
    id: 'banco',
    title: '1. El banco de una casa',
    detail: '48 V por 100 Ah son 4,8 kWh nominales. Con DoD 80% se usan 3,84 kWh. El inversor se lleva otra tajada.',
    outcomes: ['No llamar “autonomía” a la capacidad de catálogo.', 'Poner la carga en kW antes de prometer horas.'],
  },
  {
    id: 'planta',
    title: '2. Por qué una planta de 45 MW recorta',
    detail: 'Si la línea se lleva 32 MW, el resto se guarda o se tira. Sin batería, se tira.',
    outcomes: ['Leer recorte y energía entregada como cosas distintas.', 'Un banco chico no absorbe el mediodía entero.'],
  },
  {
    id: 'descarga',
    title: '3. La tarde',
    detail: 'El banco se carga con el excedente y se vacía cuando la demanda supera lo que entra. La potencia de descarga tiene techo.',
    outcomes: ['No pedir a la batería la potencia de toda la planta.', 'Mirar el SOC, no solo el mediodía.'],
  },
  {
    id: 'oficio',
    title: '4. Oficio',
    detail: 'Química de LiFePO₄, agua dura aparte, y la central real se opera con SCADA. Este laboratorio muestra el mecanismo.',
    outcomes: ['Decir qué número es didáctico.', 'Llevar el PR del parque al laboratorio de la central, no inventarlo.'],
  },
];

export const BESS_WORKED_PROBLEMS: WorkedProblem[] = [
  {
    id: 'casa',
    title: 'LiFePO₄ 48 V · 100 Ah',
    given: 'DoD 80%. Inversor al 94%. Carga nocturna de 0,32 kW.',
    steps: [
      'Nominal = 48 · 100 / 1000 = 4,8 kWh.',
      'Útil en continua = 4,8 · 0,8 = 3,84 kWh.',
      'En alterna = 3,84 · 0,94 = 3,61 kWh. Horas = 3,61 / 0,32.',
    ],
    result: 'Unas 11,3 h. Quien prometa “100 Ah de autonomía” no dijo la carga.',
  },
  {
    id: 'tope',
    title: 'Tope de 32 MW',
    given: 'La planta llega a 45 MW y la estación no se lleva más de 32.',
    steps: ['El excedente instantáneo es 13 MW.', 'Sin BESS, esos 13 MW son recorte.'],
    result: 'La batería vale por el recorte que evita, no por el tamaño del cartel.',
  },
  {
    id: 'dod',
    title: 'DoD no es un adorno',
    given: 'El mismo banco usado al 100% en la cuenta del cliente.',
    steps: ['4,8 kWh de catálogo no son 4,8 kWh ciclados todos los días.', 'El 20% que no se toca está en la química y en la vida útil.'],
    result: 'La autonomía se calcula con el DoD que el fabricante deja usar.',
  },
];

export const BESS_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: '48 V y 100 Ah son…',
    options: ['4,8 kW', '4,8 kWh nominales', '480 kWh', '100 horas'],
    correctIndex: 1,
    why: 'Volt por ampere-hora da energía, no potencia. Hay que dividir por 1000 para pasar a kWh.',
  },
  {
    id: 'q2',
    prompt: 'DoD 80% sobre 4,8 kWh deja…',
    options: ['4,8 kWh', '3,84 kWh', '80 kWh', '0,8 kW'],
    correctIndex: 1,
    why: 'Se multiplica. El resto no entra en la cuenta de autonomía.',
  },
  {
    id: 'q3',
    prompt: 'En el modelo de Caucete, por encima de 32 MW…',
    options: [
      'La red se lleva todo igual',
      'Hay excedente: se almacena o se recorta',
      'El parque se apaga por norma',
      'El PR pasa a 100%',
    ],
    correctIndex: 1,
    why: 'El tope de evacuación es el cuello. La batería existe para ese cuello.',
  },
  {
    id: 'q4',
    prompt: 'Autonomía en horas es…',
    options: ['kWh útiles / kW de carga', 'Ah · volt, sin más', 'Capacidad / DoD', '45 / 32'],
    correctIndex: 0,
    why: 'Sin la carga no hay horas. Un banco grande con un horno se vacía igual.',
  },
  {
    id: 'q5',
    prompt: 'Este despacho…',
    options: [
      'Es la orden diaria de CAMMESA',
      'Muestra el mecanismo de recorte y de SOC',
      'Garantiza 6.000 ciclos',
      'Reemplaza el SCADA de la planta',
    ],
    correctIndex: 1,
    why: 'Es un modelo de aula con un tope fijo de 32 MW.',
  },
  {
    id: 'q6',
    prompt: 'El inversor al 94%…',
    options: [
      'No cambia la energía que llega a la casa',
      'Entrega menos kWh en alterna que los que salieron de la batería',
      'Sube el DoD',
      'Anula el recorte del parque',
    ],
    correctIndex: 1,
    why: 'La eficiencia se aplica después del DoD. Son pérdidas distintas.',
  },
];
