import { QuizQuestion, SyllabusBlock, WorkedProblem } from './catedraTypes';

export const DOMOTICS_REFERENCE =
  'Lógica de despacho didáctica para viviendas con FV. Protocolos (KNX, Modbus, Matter) se nombran; no se simula la trama.';

export const DOMOTICS_SYLLABUS: SyllabusBlock[] = [
  {
    id: 'cargas',
    title: '1. Cargas y coincidencia',
    detail: 'La energía del día es la suma de potencia por horas. El pico es otra cuenta: depende de qué esté encendido a la vez.',
    outcomes: ['No usar el pico para estimar el kWh.', 'Mover una carga de hora en vez de comprar otra batería.'],
  },
  {
    id: 'prioridad',
    title: '2. Prioridad del excedente',
    detail: 'Primero la casa. Después la batería, si no está llena. Después el termotanque u otra carga diferible. Lo que sobra se vierte.',
    outcomes: ['Escribir la prioridad antes de programar.', 'No calentar agua con la red si hay sol de sobra.'],
  },
  {
    id: 'protocolo',
    title: '3. Protocolo no es estrategia',
    detail: 'Modbus lee el inversor. KNX mueve un actuador. Ninguno decide solo si conviene derivar el excedente.',
    outcomes: ['Separar el canal de comunicación de la regla de energía.', 'Pedir el mapa Modbus del inversor, no adivinarlo.'],
  },
  {
    id: 'oficio',
    title: '4. Oficio',
    detail: 'Una regla mal puesta puede dejar el termotanque frío o ciclar un contactor toda la tarde. Se prueba con un día tipo, no solo con el sol del mediodía.',
    outcomes: ['Mirar el pico nocturno.', 'Dejar un modo manual.'],
  },
];

export const DOMOTICS_WORKED_PROBLEMS: WorkedProblem[] = [
  {
    id: 'pico',
    title: 'Termotanque y luces',
    given: '2.000 W de 18 a 21 h y 100 W de 19 a 23 h.',
    steps: ['Energía = 6 + 0,4 = 6,4 kWh.', 'A las 19 y a las 20 coinciden: 2.100 W.'],
    result: 'El medidor de pico ve 2,1 kW aunque el promedio del día sea mucho menor.',
  },
  {
    id: 'excedente',
    title: '3 kW de FV y batería a mitad',
    given: 'Casa consumiendo 500 W, cargador de 1.500 W, termotanque de 2.000 W, SOC 50%.',
    steps: ['Excedente = 2.500 W.', 'A la batería van 1.500 W.', 'Al termotanque, 1.000 W.'],
    result: 'No hay vertido. Si la batería ya está llena, el termotanque toma 2.000 W y se vierten 500 W.',
  },
  {
    id: 'modbus',
    title: 'El inversor “no obedece”',
    given: 'La regla de Home Assistant está bien y el contactor no cierra.',
    steps: ['Revisar dirección, baudios y registro, no la física del sol.', 'Separar falla de comunicación y falla de estrategia.'],
    result: 'Modbus transporta la orden. No la inventa.',
  },
];

export const DOMOTICS_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'Dos cargas que no coinciden en el tiempo…',
    options: [
      'Sumar sus potencias da el pico',
      'Sumar sus energías da el consumo; el pico es menor que la suma',
      'No consumen energía',
      'Obligan a un generador del doble',
    ],
    correctIndex: 1,
    why: 'Energía y pico son magnitudes distintas.',
  },
  {
    id: 'q2',
    prompt: 'Con batería llena, el excedente solar debe…',
    options: [
      'Seguir cargando la batería',
      'Ir a la carga diferible y, si sobra, a la red',
      'Apagar los paneles desde el medidor',
      'Encender todas las luces',
    ],
    correctIndex: 1,
    why: 'La prioridad salta el escalón que ya no admite más energía.',
  },
  {
    id: 'q3',
    prompt: 'KNX o Modbus resuelven…',
    options: [
      'El precio de la Ley 27.424',
      'Cómo viaja la orden o la medición',
      'El C/N del digestor',
      'La caída de tensión del cable',
    ],
    correctIndex: 1,
    why: 'El protocolo no elige la estrategia energética.',
  },
  {
    id: 'q4',
    prompt: 'Derivar 1.500 W al termotanque cuando hay excedente…',
    options: [
      'Aumenta el autoconsumo',
      'Aumenta la importación nocturna siempre',
      'Está prohibido por la Ley 27.191',
      'Reemplaza la puesta a tierra',
    ],
    correctIndex: 0,
    why: 'Esa energía se usa en la casa en lugar de exportarse.',
  },
  {
    id: 'q5',
    prompt: 'El pico del ejemplo 2.000 W + 100 W es…',
    options: ['100 W', '2.000 W', '2.100 W', '6,4 kW'],
    correctIndex: 2,
    why: 'Coinciden una hora. 6,4 es la energía en kWh, no el pico.',
  },
  {
    id: 'q6',
    prompt: 'Una regla de automatización se prueba…',
    options: [
      'Solo al mediodía de un día despejado',
      'En un día tipo, de noche inclusive',
      'Apagando el diferencial',
      'Sin medir potencia',
    ],
    correctIndex: 1,
    why: 'El error típico aparece cuando el sol se fue y la regla sigue actuando.',
  },
];
