import { QuizQuestion, SyllabusBlock, WorkedProblem } from './catedraTypes';

export const LEGAL_REFERENCE =
  'Textos públicos: Ley 26.190, Ley 27.191 y Ley 27.424 (InfoLEG). La plataforma no reemplaza reglamentación de EPRE ni dictamen jurídico.';

export const LEGAL_SYLLABUS: SyllabusBlock[] = [
  {
    id: 'metas',
    title: '1. Metas de la Ley 27.191',
    detail: 'Sobre el consumo eléctrico: 8% (2017), 12% (2019), 16% (2021), 18% (2023) y 20% (2025). Hereda el régimen de la Ley 26.190.',
    outcomes: ['Leer una meta como porcentaje del consumo, no de la potencia instalada.', 'No aplicar la meta a un termotanque solar.'],
  },
  {
    id: 'usuario',
    title: '2. Usuario-generador',
    detail: 'La Ley 27.424 habilita a inyectar excedentes. El crédito es de facturación: los kWh exportados se valoran al precio de inyección, no se restan 1 a 1 de los importados.',
    outcomes: ['Armar el balance generación = autoconsumo + exportación.', 'No prometer “la factura se borra”.'],
  },
  {
    id: 'mayorista',
    title: '3. Mayorista y MATER',
    detail: 'Un parque que vende al sistema o cubre a un gran usuario no tramita como casa con medidor bidireccional.',
    outcomes: ['Separar Caucete 45 MW de un techo de 3 kW.', 'Nombrar el régimen antes de dimensionar.'],
  },
  {
    id: 'cuyo',
    title: '4. Agua y provincia',
    detail: 'En San Juan el agua de riego tiene dueño administrativo. La minihidráulica empieza por la concesión, no por la turbina.',
    outcomes: ['Citar EPRE y la distribuidora sin inventar un número de resolución.', 'Decir “verificar texto vigente” cuando la norma provincial cambia.'],
  },
];

export const LEGAL_WORKED_PROBLEMS: WorkedProblem[] = [
  {
    id: 'factura',
    title: 'Factura de un techo en San Juan',
    given: 'Autoconsumo 250 kWh, exportación 182 kWh, importación 140 kWh. Tarifa 80, inyección 40, cargo fijo 2.500.',
    steps: [
      'Generación = 250 + 182 = 432 kWh. Consumo = 250 + 140 = 390 kWh.',
      'Cargo de energía = 140 × 80 = 11.200.',
      'Crédito = 182 × 40 = 7.280.',
    ],
    result: 'Total 6.420. Un canje 1:1 habría restado (140 − 182) × 80 y es otra cuenta.',
  },
  {
    id: 'parque',
    title: 'Caucete no es generación distribuida domiciliaria',
    given: 'Parque solar de 45 MW que entrega al sistema.',
    steps: ['No hay un usuario residencial inyectando excedente de su medidor.', 'El régimen es el de la meta mayorista, Ley 27.191.'],
    result: 'Tramitarlo como Ley 27.424 es un error de encuadre.',
  },
  {
    id: 'riego',
    title: 'Salto en un canal',
    given: 'Un consorcio de riego quiere una microturbina.',
    steps: ['El agua no es un recurso libre porque haya desnivel.', 'Primero la autoridad de agua; después el proyecto eléctrico.'],
    result: 'Sin concesión no hay obra, aunque el cálculo hidráulico cierre.',
  },
];

export const LEGAL_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'La meta del 20% de la Ley 27.191 corresponde a…',
    options: ['2017', '2019', '2023', '2025'],
    correctIndex: 3,
    why: 'La escala pública termina en 20% al 31 de diciembre de 2025.',
  },
  {
    id: 'q2',
    prompt: 'En la Ley 27.424 el excedente exportado…',
    options: [
      'Se descuenta kilowatt por kilowatt de la importación',
      'Se valora al precio de inyección',
      'No se mide',
      'Lo compra CAMMESA al precio del gas',
    ],
    correctIndex: 1,
    why: 'Es facturación neta. Los dos precios pueden ser distintos.',
  },
  {
    id: 'q3',
    prompt: 'Un parque de 45 MW se encuadra primero en…',
    options: ['Ley 27.424', 'Ley 27.191 / mayorista', 'Solo un permiso municipal de cartel', 'ISO 45001'],
    correctIndex: 1,
    why: 'La escala y el comprador cambian el régimen.',
  },
  {
    id: 'q4',
    prompt: 'Una mejora de aislación térmica…',
    options: [
      'Suma MWh a la meta eléctrica por sí sola',
      'Reduce demanda y no es, por eso, una central renovable',
      'Obliga a un PPA',
      'Reemplaza la concesión de agua',
    ],
    correctIndex: 1,
    why: 'Eficiencia y generación no se anotan en la misma casilla.',
  },
  {
    id: 'q5',
    prompt: 'Antes de una microturbina en un canal de San Juan se pregunta…',
    options: [
      'Solo el límite de Betz',
      'Quién tiene el derecho de agua',
      'La etiqueta IRAM del inversor',
      'El C/N del orujo',
    ],
    correctIndex: 1,
    why: 'En Cuyo el agua es el permiso que habilita o frena la obra.',
  },
  {
    id: 'q6',
    prompt: 'Esta cátedra sirve para…',
    options: [
      'Reemplazar el texto de InfoLEG',
      'Elegir el régimen y después leer el texto vigente',
      'Fijar la tarifa de Energía San Juan',
      'Aprobar un medidor sin distribuidora',
    ],
    correctIndex: 1,
    why: 'El encuadre es del técnico. El texto oficial manda.',
  },
];
