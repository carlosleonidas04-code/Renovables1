import { QuizQuestion, SyllabusBlock, WorkedProblem } from './catedraTypes';

export const PRACTICUM_REFERENCE =
  'Rúbrica de cursada del laboratorio. El acta real la firma el instituto. Aprobado didáctico: 7/10 ponderado.';

export const PRACTICUM_SYLLABUS: SyllabusBlock[] = [
  {
    id: 'ppi',
    title: 'PPI — taller',
    detail: 'Pesa la seguridad (35%) y la medición (30%). Un informe lindo no salva una pinza mal usada.',
    outcomes: ['Llegar con EPP.', 'Anotar unidad, instrumento y hora de cada lectura.'],
  },
  {
    id: 'ppii',
    title: 'PPII — legajo',
    detail: 'Hay comitente. La memoria, el unifilar y el acta pesan más que el entusiasmo.',
    outcomes: ['Un plano que otro técnico pueda construir.', 'Un riesgo escrito de esa obra, no uno genérico.'],
  },
  {
    id: 'ppiii',
    title: 'PPIII — defensa',
    detail: 'El caso junta diagnóstico, ingeniería, norma, seguridad, plata y la capacidad de sostenerlo de pie.',
    outcomes: ['Decir qué régimen legal aplica.', 'Mostrar la alternativa que se descartó y por qué.'],
  },
  {
    id: 'corte',
    title: 'Corte en 7',
    detail: 'Cada criterio va de 0 a 10. La nota es la suma ponderada. Menos de 7 no acredita el laboratorio.',
    outcomes: ['No compensar un 2 en seguridad con un 10 en carátula.', 'Rehacer el ítem que hundió la nota.'],
  },
];

export const PRACTICUM_WORKED_PROBLEMS: WorkedProblem[] = [
  {
    id: 'ppi-nota',
    title: 'PPI en 7,9',
    given: 'Seguridad 8, medición 8, informe 6, cuadrilla 10.',
    steps: ['0,35×8 + 0,30×8 + 0,20×6 + 0,15×10.', '2,8 + 2,4 + 1,2 + 1,5 = 7,9.'],
    result: 'Acredita. Si todo fuera 6, la nota es 6 y no acredita: no hay redondeo generoso.',
  },
  {
    id: 'ppii-acta',
    title: 'Falta el acta',
    given: 'Cálculo y planos en 10, acta con el comitente en 0.',
    steps: ['El acta pesa 0,15.', 'Esos puntos no aparecen por más que el unifilar esté bien.'],
    result: 'Sin comitente no hay PPII: hay un ejercicio de escritorio.',
  },
  {
    id: 'ppiii-defensa',
    title: 'Defensa sin norma',
    given: 'La mesa pregunta si el techo es Ley 27.424 o un parque es Ley 27.191 y no hay respuesta.',
    steps: ['El criterio legal pesa 0,15 y, sobre todo, invalida el encuadre del proyecto.', 'Se vuelve a la cátedra de marco jurídico antes de rearmar el legajo.'],
    result: 'Un proyecto final que no sabe qué ley lo habilita no está listo para defenderse.',
  },
];

export const PRACTICUM_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'En PPI el mayor peso está en…',
    options: ['La carátula', 'EPP y permiso de trabajo', 'El render 3D', 'La cita bibliográfica'],
    correctIndex: 1,
    why: 'Seguridad 35% y medición 30%. El taller se juzga por cómo se trabaja.',
  },
  {
    id: 'q2',
    prompt: 'La nota de corte del laboratorio es…',
    options: ['4', '6', '7', '9'],
    correctIndex: 2,
    why: 'Siete sobre diez ponderado. No es el promedio simple si los pesos cambian.',
  },
  {
    id: 'q3',
    prompt: 'PPII sin acta del comitente…',
    options: [
      'Igual es una práctica profesionalizante completa',
      'Pierde el peso del criterio y deja de ser un caso real',
      'Se reemplaza con una captura de pantalla',
      'La cubre la rúbrica de PPI',
    ],
    correctIndex: 1,
    why: 'El segundo año exige un otro del otro lado del legajo.',
  },
  {
    id: 'q4',
    prompt: 'PPIII pide, además de la ingeniería…',
    options: [
      'Solo más paneles',
      'Norma, seguridad, economía y defensa oral',
      'Un certificado de inglés',
      'Repetir el informe de PPI',
    ],
    correctIndex: 1,
    why: 'Es el cierre de los tres años, no un informe más largo del primero.',
  },
  {
    id: 'q5',
    prompt: 'Un 10 en carátula y un 2 en seguridad de PPI…',
    options: [
      'Se promedian a 6 y pasa',
      'La seguridad pesa 0,35: un 2 hunde la nota',
      'No se evalúa',
      'Se compensa con asistencia',
    ],
    correctIndex: 1,
    why: 'Los pesos existen para que lo innegociable no se diluya.',
  },
  {
    id: 'q6',
    prompt: 'Esta rúbrica…',
    options: [
      'Reemplaza el acta del C.E.N.T. 18',
      'Entrena el criterio con el que después se defiende el acta real',
      'La firma el cliente',
      'Acredita el título',
    ],
    correctIndex: 1,
    why: 'Es del laboratorio. La calificación institucional es otra.',
  },
];
