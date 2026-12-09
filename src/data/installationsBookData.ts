import { QuizQuestion, SyllabusBlock, WorkedProblem } from './catedraTypes';

export const INSTALLATIONS_REFERENCE =
  'Criterio didáctico alineado a AEA 90364: caída de 3% en iluminación y 5% en fuerza motriz, ρ de diseño 0,0225 Ω·mm²/m. La tabla de admisible NO es la tabla oficial: en obra se usa la vigente.';

export const INSTALLATIONS_SYLLABUS: SyllabusBlock[] = [
  {
    id: 'seccion',
    title: '1. Sección por corriente',
    detail: 'Primero el conductor aguanta la corriente de diseño. Después se revisa la caída. Ganar una de las dos no alcanza.',
    outcomes: ['Leer una tabla de admisible.', 'No usar 1,5 mm² “porque es el cable de la casa”.'],
  },
  {
    id: 'caida',
    title: '2. Caída de tensión',
    detail: 'Monofásica: ΔU = 2 ρ L I / S. Trifásica resistiva: ΔU = √3 ρ L I cosφ / S.',
    outcomes: ['El 2 es ida y vuelta.', 'Iluminación tolera menos caída que un motor.'],
  },
  {
    id: 'selectividad',
    title: '3. Selectividad',
    detail: 'La térmica de aguas arriba tiene que abrir después que la del circuito. La regla 1,6 / 2,5 es didáctica: la tabla real es del fabricante.',
    outcomes: ['No poner dos térmicas del mismo calibre en serie y llamarlas selectivas.', 'Pedir la tabla al fabricante en una obra.'],
  },
  {
    id: 'tablero',
    title: '4. Tablero y tierra',
    detail: 'El inversor FV entra al tablero principal con protección de CA y seccionamiento de CC. La tierra no se “ahorra”.',
    outcomes: ['Nombrar TT y TN.', 'Rechazar una obra sin jabalina medida.'],
  },
];

export const INSTALLATIONS_WORKED_PROBLEMS: WorkedProblem[] = [
  {
    id: 'cocina',
    title: 'Circuito de 16 A a 30 m',
    given: '220 V, un fase, cobre 2,5 mm², uso iluminación.',
    steps: [
      'ΔU = 2 × 0,0225 × 30 × 16 / 2,5 = 8,64 V.',
      'Caída = 8,64 / 220 = 3,93%.',
      'El límite de iluminación es 3%.',
    ],
    result: '2,5 mm² alcanza en corriente (21 A didácticos) y no alcanza en caída. Hay que subir sección o acortar el recorrido.',
  },
  {
    id: 'aguas',
    title: 'Selectividad 16 A bajo 40 A',
    given: 'Térmica de circuito 16 A, cabecera 40 A, misma familia.',
    steps: ['Relación = 40 / 16 = 2,5.', 'La regla didáctica llama a eso selectividad total.'],
    result: 'En obra se confirma con la tabla del fabricante. 16 A bajo otra de 16 A no es selectivo.',
  },
  {
    id: 'trifasica',
    title: 'Por qué el √3',
    given: 'Línea trifásica equilibrada, solo resistencia.',
    steps: [
      'La caída de línea usa √3, no 2.',
      'cosφ entra porque la componente resistiva de la corriente es I cosφ.',
    ],
    result: 'Copiar la fórmula monofásica a un tablero trifásico de bomba se equivoca de entrada.',
  },
];

export const INSTALLATIONS_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'En monofásica el factor 2 de la caída representa…',
    options: ['Dos fases', 'Ida y vuelta del conductor', 'Un margen de seguridad del 100%', 'La temperatura'],
    correctIndex: 1,
    why: 'La corriente recorre el vivo y el neutro.',
  },
  {
    id: 'q2',
    prompt: 'Un circuito de iluminación supera 3% y un tomacorriente del mismo cable da 4%. ¿Cuál falla el criterio didáctico?',
    options: ['Ninguno', 'Solo la iluminación', 'Solo el tomacorriente', 'Los dos'],
    correctIndex: 1,
    why: 'Iluminación corta en 3%. Fuerza motriz admite hasta 5%.',
  },
  {
    id: 'q3',
    prompt: '16 A aguas abajo y 16 A aguas arriba…',
    options: ['Selectividad total', 'Selectividad parcial', 'No hay selectividad', 'Sobran las dos térmicas'],
    correctIndex: 2,
    why: 'Hace falta que la de arriba sea estrictamente mayor, y con margen.',
  },
  {
    id: 'q4',
    prompt: 'La tabla de ampacidad de este laboratorio…',
    options: [
      'Es la tabla oficial AEA transcripta',
      'Es didáctica: en obra se usa la AEA vigente',
      'Sirve para aluminio sin cambiar nada',
      'Reemplaza el cálculo de caída',
    ],
    correctIndex: 1,
    why: 'Corriente admisible y caída son filtros distintos. La tabla oficial no se copia acá.',
  },
  {
    id: 'q5',
    prompt: 'ρ = 0,0225 en lugar de 0,0175…',
    options: [
      'Es un error',
      'Aproxima el cobre en caliente de diseño',
      'Sirve solo para continua',
      'Es la resistividad del aluminio',
    ],
    correctIndex: 1,
    why: 'Diseñar a 20 °C deja la caída corta el día que el cable trabaja caliente.',
  },
  {
    id: 'q6',
    prompt: 'El inversor FV on-grid se conecta…',
    options: [
      'A cualquier tomacorriente',
      'Al tablero, con protecciones de CA y seccionamiento de CC',
      'Sin tierra, porque es “verde”',
      'Solo si la Ley 27.191 obliga a un parque',
    ],
    correctIndex: 1,
    why: 'La inyección es una instalación eléctrica. La norma no se saltea por la tecnología.',
  },
];
