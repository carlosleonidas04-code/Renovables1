export type YearNumber = 1 | 2 | 3;
export type TermType = '1° Cuatrimestre' | '2° Cuatrimestre' | 'Anual';
export type CurriculumArea =
  | 'Ciencias Básicas'
  | 'Electricidad y Control'
  | 'Tecnologías Renovables'
  | 'Gestión, Legal y Seguridad'
  | 'Práctica Profesionalizante';

export type LabAnchor =
  | 'ohm'
  | 'pv'
  | 'thermal'
  | 'wind-hydro'
  | 'bess'
  | 'ure-audit'
  | 'drawing'
  | 'biomass'
  | 'installations'
  | 'legal'
  | 'domotics'
  | 'safety'
  | 'practicum';

export interface ResourceLink {
  label: string;
  detail: string;
  url?: string;
}

export interface TrialStep {
  label: string;
  durationMin: number;
}

export interface TrialActivity {
  totalMin: number;
  summary: string;
  steps: TrialStep[];
}

export interface SubjectRecord {
  id: string;
  code: string;
  name: string;
  year: YearNumber;
  term: TermType;
  area: CurriculumArea;
  summary: string;
  objectives?: string;
  units?: { title: string; detail: string }[];
  coreConcepts?: string[];
  trialActivity?: TrialActivity;
  selfCheckQuestions?: string[];
  theoryDeepDive: string;
  keyFormula?: string;
  practicalExperiment: string;
  labAnchor?: LabAnchor;
  prerequisites: string[];
  resources: ResourceLink[];
}

export const SUBJECTS: SubjectRecord[] = [
  // ================= PRIMER AÑO (11 materias) =================
  {
    id: 'alfabetizacion-academica',
    code: '1.01',
    name: 'Alfabetización Académica',
    year: 1,
    term: '1° Cuatrimestre',
    area: 'Gestión, Legal y Seguridad',
    summary: 'Lectura técnica, escritura de informes de obra y citado riguroso de normativa.',
    objectives:
      'Leer textos técnicos, escribir informes con rigor profesional, citar correctamente normativa y comunicar resultados técnicos.',
    units: [
      { title: '1. Lectura crítica', detail: 'Comprensión de manuales técnicos, datasheets y normativas.' },
      { title: '2. Estructura de informe técnico', detail: 'Objetivo, metodología, resultados medidos y conclusiones.' },
      { title: '3. Citación y bibliografía', detail: 'Referencias normativas (AEA, IRAM) y fuentes técnicas.' },
      { title: '4. Presentaciones orales', detail: 'Defensa técnica ante clientes, equipos y evaluadores.' },
    ],
    coreConcepts: [
      'Estructura IMRyD (Objetivo → Método → Resultados → Conclusiones) aplicada a relevamientos energéticos.',
      'Diferenciar opinión comercial de evidencia técnica respaldada por mediciones o normas.',
    ],
    trialActivity: {
      totalMin: 45,
      summary: 'Redactar el informe de 1 página de tu actividad de Matemática Aplicada (consumo y paneles de tu casa), con estructura técnica.',
      steps: [
        { label: 'Definir objetivo y datos de partida (factura eléctrica mensual en kWh)', durationMin: 15 },
        { label: 'Documentar cálculo de paneles de 550 W y concluir con recomendación práctica', durationMin: 30 },
      ],
    },
    selfCheckQuestions: [
      '¿Me siento cómodo escribiendo documentos técnicos estructurados?',
      '¿Entiendo que comunicar bien un presupuesto técnico vale tanto como calcularlo?',
    ],
    theoryDeepDive:
      'En energías renovables, un técnico superior no solo instala: documenta memorias descriptivas, relevamientos de sombra y reportes de mantenimiento (O&M). Dominar la estructura técnica permite defender presupuestos ante clientes y organismos.',
    practicalExperiment:
      'Redactá un informe técnico de 1 a 3 páginas evaluando el consumo mensual de tu vivienda en San Juan y proponiendo medidas de eficiencia.',
    prerequisites: [],
    resources: [
      {
        label: 'Guías abiertas UNL / UNC / UBA',
        detail: 'Manuales de escritura académica y plantillas de informe técnico de universidades públicas argentinas.',
      },
    ],
  },
  {
    id: 'matematica-aplicada',
    code: '1.02',
    name: 'Matemática Aplicada',
    year: 1,
    term: 'Anual',
    area: 'Ciencias Básicas',
    summary: 'Álgebra, funciones, trigonometría solar, sistemas de ecuaciones, estadística y cálculo elemental.',
    objectives:
      'Manejar herramientas cuantitativas para dimensionar sistemas energéticos: calcular potencias, energías, rendimientos y costos (el músculo de toda la carrera).',
    units: [
      { title: '1. Aritmética y álgebra aplicada', detail: 'Proporciones, porcentajes, despeje de fórmulas (kWh mensual → potencia requerida).' },
      { title: '2. Funciones', detail: 'Lineal, potencial, exponencial y logarítmica: degradación de paneles y curvas eólicas.' },
      { title: '3. Trigonometría', detail: 'Seno, coseno, tangente y ángulos: inclinación óptima, orientación y sombras entre filas.' },
      { title: '4. Sistemas de ecuaciones', detail: 'Resolución de incógnitas combinadas en balances energéticos con dos fuentes.' },
      { title: '5. Estadística y probabilidad', detail: 'Promedios, dispersión y series temporales de radiación solar mensual y viento.' },
      { title: '6. Cálculo elemental (nociones)', detail: 'Tasas de cambio, lectura de pendiente y área bajo la curva de potencia.' },
    ],
    coreConcepts: [
      'Despejar cualquier variable de una fórmula física (E = P · t, P = V · I, rendimiento = salida / entrada).',
      'Interpretar gráficas: la pendiente es tasa de cambio; el área bajo una curva de potencia en el tiempo ES la energía.',
      'Trabajar con fluidez en unidades y conversiones (kWh, W, MWh, kJ, °C, kWp).',
    ],
    trialActivity: {
      totalMin: 90,
      summary: 'Diagnóstico de álgebra y cálculo real de tu propia factura de luz.',
      steps: [
        { label: 'Test diagnóstico en Khan Academy de álgebra (sin presión: mide tu punto de partida)', durationMin: 30 },
        { label: 'Con tu factura de luz: calcular consumo diario promedio (kWh), potencia pico y paneles de 550 W', durationMin: 30 },
        { label: 'Graficar en una planilla tu consumo de los últimos 6 meses', durationMin: 30 },
      ],
    },
    selfCheckQuestions: [
      '¿Puedo despejar una incógnita sin pánico?',
      '¿Me resulta satisfactorio llegar a un número que explica algo real (mi consumo, mis paneles)?',
      'Si la matemática es mi punto débil: ¿estoy dispuesto a trabajarla 4–5 horas por semana el primer año?',
    ],
    theoryDeepDive:
      'Es el filtro real junto con Electrotecnia (la mayoría de los abandonos en tecnicaturas ocurre acá si no se practica). La trigonometría define la inclinación (β ≈ 30° en San Juan) y el distanciamiento de filas; el área bajo la curva P(t) conecta directamente con la energía generada.',
    keyFormula: 'd_sombra = h · cot(α_solar)  |  E = ∫ P(t) dt',
    practicalExperiment:
      'Calculá la distancia mínima entre dos filas de paneles de 2,2 m inclinados a 30° en San Juan durante el 21 de junio (altura solar ≈ 35°) y probá el Dimensionador FV con tu consumo.',
    labAnchor: 'pv',
    prerequisites: [],
    resources: [
      {
        label: 'Khan Academy en Español (Álgebra, Trigonometría y Estadística)',
        detail: 'Misiones gratuitas con ejercicios autocorregidos y progreso medible.',
        url: 'https://es.khanacademy.org',
      },
    ],
  },
  {
    id: 'fisica-aplicada',
    code: '1.03',
    name: 'Física Aplicada',
    year: 1,
    term: '1° Cuatrimestre',
    area: 'Ciencias Básicas',
    summary: 'Magnitudes, mecánica, conservación de energía, termología, radiación y puente eléctrico.',
    objectives:
      'Entender la energía como concepto físico unificador: movimiento, calor, electricidad y trabajo.',
    units: [
      { title: '1. Magnitudes y unidades', detail: 'Sistema Internacional (SI), notación científica y conversiones.' },
      { title: '2. Cinemática y dinámica', detail: 'Velocidad, fuerza, trabajo y potencia; energía cinética del viento (v³).' },
      { title: '3. Energía y transformaciones', detail: 'Mecánica, térmica, eléctrica, química; conservación y detección de estafas energéticas.' },
      { title: '4. Termología', detail: 'Calor específico y transferencia por conducción, convección y radiación en colectores.' },
      { title: '5. Ondas y radiación', detail: 'Espectro solar y absorción selectiva en celdas fotovoltaicas.' },
      { title: '6. Electricidad básica', detail: 'Carga, corriente y voltaje como puente directo con Electrotecnia.' },
    ],
    coreConcepts: [
      'Diferencia estricta entre Potencia (kW, velocidad de entrega) y Energía (kWh, cantidad total acumulada).',
      'Rendimiento en cadena: solar → módulo → cableado → inversor tiene pérdidas cuantificables en cada eslabón.',
      'Los 3 mecanismos de transferencia de calor y cómo el termosifón solar aprovecha la convección natural.',
    ],
    trialActivity: {
      totalMin: 75,
      summary: 'Simulación energética, cálculo térmico de 100 L de agua y explicación física de un panel real.',
      steps: [
        { label: 'Jugar con el simulador PhET "Energías y formas" (conversión solar → eléctrica → térmica)', durationMin: 20 },
        { label: 'Calcular la energía para calentar 100 L de 15 °C a 60 °C (Q = m·cp·ΔT) y comparar con tu termotanque', durationMin: 30 },
        { label: 'Explicar con tus palabras por qué un panel de 550 W nunca genera 550 W todo el día', durationMin: 25 },
      ],
    },
    selfCheckQuestions: [
      '¿Me interesa entender el "por qué físico" o solo el "cómo se instala"?',
      '¿Los cálculos con fórmulas de calor y energía me resultaron estimulantes en la actividad?',
    ],
    theoryDeepDive:
      'Permite saber por qué ningún sistema da "más energía de la que recibe" (Primer Principio de la Termodinámica) y por qué en San Juan un termotanque solar térmico resuelve con 65% de rendimiento lo que a una resistencia eléctrica le cuesta mucha más energía primaria.',
    keyFormula: 'E [kWh] = P [kW] · t [h]  |  Q = m · c_p · ΔT',
    practicalExperiment:
      'Calculá los kWh térmicos para calentar 100 L de agua de 15 °C a 60 °C (≈ 5,23 kWh) y verificalo en el Laboratorio Solar Térmico.',
    labAnchor: 'thermal',
    prerequisites: [],
    resources: [
      {
        label: 'Khan Academy: Física en Español',
        detail: 'Energía, trabajo, calorimetría y termodinámica básica.',
        url: 'https://es.khanacademy.org/science/physics',
      },
      {
        label: 'Simuladores PhET (Universidad de Colorado)',
        detail: 'Simulaciones interactivas gratuitas: "Energías y formas" y "Transferencia de calor".',
        url: 'https://phet.colorado.edu/es/',
      },
    ],
  },
  {
    id: 'tecnologia-ambiente-sociedad',
    code: '1.04',
    name: 'Tecnología, Ambiente y Sociedad',
    year: 1,
    term: '1° Cuatrimestre',
    area: 'Gestión, Legal y Seguridad',
    summary: 'Modelos energéticos, cambio climático, impactos reales, pobreza energética y transición justa.',
    objectives:
      'Pensar críticamente la relación energía-desarrollo-ambiente: impacto de los modelos energéticos, justicia energética y transición justa.',
    units: [
      { title: '1. Modelos energéticos históricos', detail: 'Transición de combustibles fósiles a matrices renovables.' },
      { title: '2. Cambio climático y acuerdos', detail: 'Bases físicas, Acuerdo de París y contribuciones nacionales argentinas.' },
      { title: '3. Impactos ambientales comparados', detail: 'Ciclo de vida completo: minería de litio, reciclado de módulos FV y uso de suelo.' },
      { title: '4. Energía y desigualdad', detail: 'Acceso universal, pobreza energética y estructura tarifaria.' },
      { title: '5. Comunidad y economía social', detail: 'Proyectos cooperativos, autogestión y desarrollo local inclusivo.' },
    ],
    coreConcepts: [
      'Toda tecnología energética tiene impacto ambiental: la pregunta técnica es cuál, dónde y quién lo asume.',
      'La transición energética es también social y laboral (transición justa).',
      'La energía como derecho básico y herramienta concreta para proyectos de economía social.',
    ],
    trialActivity: {
      totalMin: 60,
      summary: 'Ensayo breve de articulación territorial.',
      steps: [
        { label: 'Escribir 1 página sobre "Qué significa transición energética justa para una comunidad" con 3 referencias', durationMin: 60 },
      ],
    },
    selfCheckQuestions: [
      '¿Veo la energía como tema técnico solamente o también social? (La carrera te va a pedir ambas miradas.)',
    ],
    theoryDeepDive:
      'Conecta la ingeniería de campo con el territorio: evita caer en tecnicismos aislados y abre la puerta a proyectos comunitarios de vivienda social eficiente y cooperativas eléctricas.',
    practicalExperiment:
      'Explorá el informe mensual de CAMMESA e IRENA para vincular la transición energética con la realidad productiva y social de Cuyo.',
    prerequisites: [],
    resources: [
      {
        label: 'IRENA — Transición Justa (Español)',
        detail: 'Resúmenes ejecutivos sobre empleo verde e impacto socioeconómico.',
        url: 'https://www.irena.org',
      },
      {
        label: 'CEPAL — Energía y Desarrollo Sostenible',
        detail: 'Estudios latinoamericanos sobre pobreza energética y transición.',
        url: 'https://www.cepal.org',
      },
    ],
  },
  {
    id: 'energias-renovables-intro',
    code: '1.05',
    name: 'Energías Renovables (Introductorio)',
    year: 1,
    term: '1° Cuatrimestre',
    area: 'Tecnologías Renovables',
    summary: 'Sistema argentino (CAMMESA), recursos renovables, escalas (kW–GW), costos y salidas laborales.',
    objectives:
      'Panorama completo del sector: recursos, tecnologías, escala residencial vs parque utility y contexto argentino/global.',
    units: [
      { title: '1. Sistema energético argentino', detail: 'Mix eléctrico, despacho CAMMESA, transporte, distribución y generación distribuida.' },
      { title: '2. Panorama de recursos', detail: 'Solar, eólica, hidráulica, biomasa, geotermia e hidrógeno verde.' },
      { title: '3. Conceptos de escala y planta', detail: 'kW residencial, MW comercial, GW de parque; capacidad y factor de planta.' },
      { title: '4. La transición y costos LCOE', detail: 'Caída histórica de >80% en costos solares fotovoltaicos en una década.' },
      { title: '5. Actores institucionales', detail: 'EPSE (San Juan), generadores privados, instaladores y entes reguladores.' },
      { title: '6. Mapa de empleos', detail: 'Instalador, O&M, diseño, gestión de proyectos, auditoría y ventas técnicas.' },
    ],
    coreConcepts: [
      'Factor de planta: por qué un parque solar en San Juan genera mucha más energía anual que uno en Tierra del Fuego.',
      'Diferencia entre generación distribuida (Ley 27.424) y generación centralizada (SADI / MATER).',
      'Composición actual del mix eléctrico argentino y potencial de crecimiento renovable.',
    ],
    trialActivity: {
      totalMin: 60,
      summary: 'Inmersión en curso internacional y datos reales del despacho argentino.',
      steps: [
        { label: 'Completar el primer módulo del curso TU Delft "Sustainable Energy" en edX', durationMin: 40 },
        { label: 'Buscar el mix eléctrico argentino del último mes en CAMMESA y anotar el % renovable', durationMin: 20 },
      ],
    },
    selfCheckQuestions: [
      '¿El panorama del sector me entusiasma lo suficiente como para sostener 3 años de estudio?',
    ],
    theoryDeepDive:
      'Ordena la visión sistémica antes de especializarse en cada tecnología en 2° año. Permite entender la diferencia entre potencia instalada (MW) y energía real entregada (MWh/año).',
    practicalExperiment:
      'Compará en la sección Gráficas el recurso solar de San Juan (5,6 HSP promedio) frente a la Pampa Húmeda (4,1 HSP) y el Factor de Capacidad entre tecnologías.',
    labAnchor: 'wind-hydro',
    prerequisites: [],
    resources: [
      {
        label: 'edX TU Delft: Sustainable Energy',
        detail: 'Curso "Design a Renewable Future" auditable gratis con subtítulos en español.',
        url: 'https://www.edx.org',
      },
      {
        label: 'CAMMESA — Informes de Despacho',
        detail: 'Datos oficiales mensuales de generación eléctrica en Argentina.',
        url: 'https://www.cammesa.com',
      },
    ],
  },
  {
    id: 'electrotecnia',
    code: '1.06',
    name: 'Electrotecnia',
    year: 1,
    term: 'Anual',
    area: 'Electricidad y Control',
    summary: 'El corazón técnico integral: Ohm, Kirchhoff, fasores, trifásica, armónicos IEEE 1459, medición Aaron/Boucherot, transformadas y transformadores.',
    objectives:
      'Dominar los circuitos eléctricos CC, CA y máquinas estáticas al máximo nivel teórico-experimental (cubre los 7 capítulos y 4 apéndices de Hernán Tacca, FIUBA 2020).',
    units: [
      { title: '1. Magnitudes, formas de onda y fasores', detail: 'Valores medio, eficaz (RMS), pico, factores F_CR/F_f, condiciones del fasor y ahorro 1/4 de cobre polifásico.' },
      { title: '2. Redes CC, Kirchhoff y Kennelly Y↔Δ', detail: 'Análisis nodal, desplazamiento de neutro en mallas desequilibradas y secuencímetro con lámparas.' },
      { title: '3. Serie/paralelo en strings FV y potencia CC', detail: 'Conexión de módulos fotovoltaicos en strings, polaridad estricta, arcos CC y CC pulsante.' },
      { title: '4. Regímenes no sinusoidales y armónicos', detail: 'Distorsión D, Fryze P_NA, Budeanu vs Czarnecki, THD, Factor K, armónicos 3k homopolares e IEEE 1459.' },
      { title: '5. Sistemas trifásicos y transformaciones', detail: 'R-S-T 380/220 V, Fortescue (+/−/0), Clarke (α−β), Park (d−q) y potencia instantánea p−q de Akagi.' },
      { title: '6. Medición de potencia: Blondel, Aaron y Boucherot', detail: 'Vatímetros, TI/TP (regla de seguridad secundario en corto), 2 vatímetros Aaron y 3 vatímetros Boucherot.' },
      { title: '7. Magnetismo, transformadores y ensayos', detail: 'Ley de Hopkinson, circuito T/Kapp, vacío/cortocircuito, autotransformadores, histéresis B–H y Steinmetz.' },
      { title: '8. Protecciones eléctricas AEA 90364', detail: 'Fusibles CC, llaves termomagnéticas, disyuntores diferenciales, SPD y puesta a tierra.' },
    ],
    coreConcepts: [
      'Ley de Ohm, conservación compleja S̄ = P + jQ y diferencia entre FPD (cos φ₁) y FP real = P/S en electrónica de potencia.',
      'Por qué los paneles se conectan en serie/paralelo y por qué las líneas trifásicas ahorran exactamente 75% de cobre frente a 1φ.',
      'Blondel/Aaron (P = W_A + W_B), Boucherot para Q desbalanceada y seguridad letal con secundarios de TI.',
      'Cómo extraer el circuito equivalente de Kapp mediante ensayos de vacío y cortocircuito e interpretar saturación CC en núcleos.',
    ],
    trialActivity: {
      totalMin: 90,
      summary: 'Osciloscopio de armónicos, string de 10 paneles y banco experimental Tacca (Caps. 1–7).',
      steps: [
        { label: 'Explorar en el Laboratorio de Electrotecnia el puente rectificador 1φ (FP=0,900) y el banco Aaron vs Boucherot', durationMin: 35 },
        { label: 'Resolver string de 10 paneles (550 W, 50 V, 13 A) en serie y con 2 strings en paralelo', durationMin: 25 },
        { label: 'Completar 2 capítulos y el examen interactivo de la Cátedra Tacca (PDF adjunto)', durationMin: 30 },
      ],
    },
    selfCheckQuestions: [
      '¿Los circuitos, fasores y ondas me resultaron lógicos y hasta estimulantes?',
      '¿Entendí por qué la distorsión armónica reduce el factor de potencia aunque cos φ₁ sea cercano a 1?',
      'Esta materia es anual y exigente: ¿me comprometo a practicarla en forma constante?',
    ],
    theoryDeepDive:
      'Sin Electrotecnia sólida es imposible dimensionar strings FV, diagnosticar armónicos en inversores, medir bancos trifásicos o especificar transformadores de parques solares. Esta cátedra desarrolla de punta a punta "Conceptos Básicos de Electrotecnia" de Hernán E. Tacca (FIUBA / UBA, 2020).',
    keyFormula: 'V = I·R  |  S² = P² + Q² + D²  |  P_Aaron = W_A + W_B  |  η = P_sal / (P_sal + W₀ + c²W_CC)',
    practicalExperiment:
      'Abrí la Cátedra Experimental de Electrotecnia en Laboratorios (5 módulos): probá el Osciloscopio de Armónicos, el Secuencímetro, el Banco Aaron/Boucherot, la Histéresis B–H y el Examen de 10 preguntas.',
    labAnchor: 'ohm',
    prerequisites: ['matematica-aplicada'],
    resources: [
      {
        label: 'The Engineering Mindset (YouTube)',
        detail: 'Animaciones visuales de electricidad básica, trifásica y energía solar.',
        url: 'https://www.youtube.com/@TheEngineeringMindset',
      },
      {
        label: 'MITx Circuits and Electronics (edX)',
        detail: 'Curso universitario auditable gratuito para profundizar análisis de redes.',
        url: 'https://www.edx.org',
      },
    ],
  },
  {
    id: 'quimica-aplicada',
    code: '1.07',
    name: 'Química Aplicada',
    year: 1,
    term: '2° Cuatrimestre',
    area: 'Ciencias Básicas',
    summary: 'Estequiometría, combustión completa/incompleta, electroquímica de baterías, electrólisis e H₂ verde.',
    objectives:
      'Adquirir la base química para entender baterías, combustión de biomasa, corrosión de estructuras y tratamiento de agua térmica.',
    units: [
      { title: '1. Estructura de la materia', detail: 'Enlaces químicos y balance de reacciones.' },
      { title: '2. Estequiometría aplicada', detail: 'Relaciones cuantitativas en procesos energéticos.' },
      { title: '3. Combustión', detail: 'Completa vs incompleta (prevención de monóxido de carbono en biomasa y biogás).' },
      { title: '4. Electroquímica', detail: 'Pilas, baterías (LiFePO₄, plomo-ácido) y electrólisis para hidrógeno verde.' },
      { title: '5. Materiales y corrosión', detail: 'Protección galvánica en estructuras metálicas y polímeros.' },
      { title: '6. Química del agua', detail: 'Dureza, incrustaciones calcáreas y tratamiento para colectores y calderas.' },
    ],
    coreConcepts: [
      'Qué ocurre dentro de una celda de litio (LiFePO₄ / NMC) y por qué existen límites físicos de corriente y DoD.',
      'Combustión incompleta = monóxido de carbono (CO) = riesgo letal en sistemas térmicos y biodigestores.',
    ],
    trialActivity: {
      totalMin: 60,
      summary: 'Electroquímica aplicada y comprensión del hidrógeno verde en Argentina.',
      steps: [
        { label: 'Ver 2 videos introductorios de electroquímica en Khan Academy', durationMin: 25 },
        { label: 'Leer un resumen de proyectos de hidrógeno verde en Argentina y explicar la electrólisis', durationMin: 35 },
      ],
    },
    selfCheckQuestions: [
      '¿La química me resulta interesante como base de baterías y biogás o la percibo solo como un trámite?',
    ],
    theoryDeepDive:
      'En San Juan el agua dura puede calcificar intercambiadores solares térmicos si no se controla su química, y los bancos BESS requieren comprender las curvas de carga y degradación electroquímica del litio.',
    keyFormula: 'E_batería [Wh] = V_nom · C [Ah] · DoD  |  2H₂O → 2H₂ + O₂',
    practicalExperiment:
      'Calculá la autonomía de un banco LiFePO₄ de 48 V · 100 Ah (DoD 80%) y explorá la operación BESS a escala de planta en el Laboratorio 5.',
    labAnchor: 'bess',
    prerequisites: ['fisica-aplicada'],
    resources: [
      {
        label: 'Khan Academy: Química en Español',
        detail: 'Estequiometría, reacciones redox y electroquímica.',
        url: 'https://es.khanacademy.org/science/chemistry',
      },
    ],
  },
  {
    id: 'energia-solar-termica',
    code: '1.08',
    name: 'Energía Solar Térmica',
    year: 1,
    term: '2° Cuatrimestre',
    area: 'Tecnologías Renovables',
    summary: 'Colectores planos y tubos de vacío, circuitos ACS, termosifón, dimensionado y normativa IDAE/IRAM.',
    objectives:
      'Diseñar, dimensionar y evaluar instalaciones de agua caliente sanitaria (ACS) y calefacción solar.',
    units: [
      { title: '1. El recurso solar térmico', detail: 'Irradiación solar, horas pico y orientación.' },
      { title: '2. Tipos de colectores', detail: 'Captadores planos, tubos de vacío y sistemas de concentración.' },
      { title: '3. Circuitos hidráulicos', detail: 'Circuito primario, secundario, termosifón e intercambio de calor.' },
      { title: '4. Termotanques y acumulación', detail: 'Aislamiento térmico, ánodo de magnesio y estratificación.' },
      { title: '5. Dimensionado ACS', detail: 'Litros por persona/día, días de reserva y superficie de captación.' },
      { title: '6. Sistemas combinados y apoyo', detail: 'Calefacción solar y respaldo eléctrico o a gas.' },
      { title: '7. Normativa y pliegos', detail: 'Guías técnicas IDAE y normas IRAM argentinas.' },
    ],
    coreConcepts: [
      'Demanda de ACS: litros/persona/día (~50 L a 45–55 °C) y relación m² de colector / volumen de acumulación.',
      'Por qué un sistema térmico logra 60–75% de rendimiento contra 18–22% de uno fotovoltaico para calentar agua.',
    ],
    trialActivity: {
      totalMin: 75,
      summary: 'Dimensionado real de ACS para 4 personas en San Juan y contraste comercial.',
      steps: [
        { label: 'Dimensionar ACS para familia de 4 en San Juan (litros, m², inclinación) con guía IDAE', durationMin: 30 },
        { label: 'Comparar tu cálculo con fichas de termotanques solares comerciales reales', durationMin: 45 },
      ],
    },
    selfCheckQuestions: [
      '¿Me resultó satisfactorio pasar de "familia de 4 personas" a "X m² de colectores"? (Es el razonamiento diario del técnico.)',
    ],
    theoryDeepDive:
      'En climas áridos con >300 días de sol como San Juan, el termotanque solar es la inversión renovable de repago más rápido en hogares y pymes.',
    keyFormula: 'η = η₀ - a₁ · (T_m - T_a) / G',
    practicalExperiment:
      'Simulá en el Laboratorio Solar Térmico una demanda de 200 L/día (4 personas) y ajustá el área de captación para superar 80% de fracción solar.',
    labAnchor: 'thermal',
    prerequisites: ['fisica-aplicada'],
    resources: [
      {
        label: 'Guías Técnicas IDAE — Solar Térmica',
        detail: 'PDFs gratuitos de baja temperatura con ejemplos completos de cálculo de ACS.',
      },
    ],
  },
  {
    id: 'informatica-aplicada',
    code: '1.09',
    name: 'Informática Aplicada',
    year: 1,
    term: '2° Cuatrimestre',
    area: 'Ciencias Básicas',
    summary: 'Planillas avanzadas, simuladores FV (PVsyst, PVSOL), documentación técnica y series de datos.',
    objectives:
      'Dominar herramientas digitales para balances energéticos, simulación de sombras y presupuestos técnicos.',
    units: [
      { title: '1. Planillas de cálculo avanzadas', detail: 'Fórmulas condicionales, tablas dinámicas y gráficos de generación.' },
      { title: '2. Software de simulación FV', detail: 'Introducción a PVsyst, PVSOL y calculadores web profesionales.' },
      { title: '3. Documentación técnica', detail: 'Memorias en PDF, planos e informes ejecutivos.' },
      { title: '4. Nociones de datos energéticos', detail: 'Series horarias de radiación y curvas de consumo.' },
    ],
    coreConcepts: [
      'Automatizar el flujo consumo mensual → kWp requeridos → cantidad de paneles → retorno económico.',
      'Interpretar pérdidas simuladas (sombreado cercano, temperatura, inversor, cableado).',
    ],
    trialActivity: {
      totalMin: 60,
      summary: 'Construir un mini simulador propio en planilla de cálculo.',
      steps: [
        { label: 'Armar en Google Sheets/Excel una tabla consumo → paneles → generación anual con fórmulas y gráfico', durationMin: 60 },
      ],
    },
    selfCheckQuestions: [
      '¿Las herramientas digitales me motivan? (Quien domina planillas y simuladores multiplica su empleabilidad.)',
    ],
    theoryDeepDive:
      'Convierte los cálculos manuales de 1° año en herramientas reutilizables para presupuestar en minutos sin errores aritméticos.',
    practicalExperiment:
      'Contrastá los cálculos de tu planilla propia frente al Dimensionador FV del Laboratorio 2.',
    labAnchor: 'pv',
    prerequisites: ['matematica-aplicada'],
    resources: [
      {
        label: 'PVsyst / PV*SOL (Demos gratuitas)',
        detail: 'Software estándar de la industria para simulación fotovoltaica y análisis de sombras.',
      },
    ],
  },
  {
    id: 'instalaciones-electricas',
    code: '1.10',
    name: 'Instalaciones Eléctricas',
    year: 1,
    term: '2° Cuatrimestre',
    area: 'Electricidad y Control',
    summary: 'Reglamento AEA 90364, cálculo de cables y protecciones, tableros, puesta a tierra e inyección FV.',
    objectives:
      'Diseñar y ejecutar instalaciones eléctricas de baja tensión según normativa argentina vigente (AEA 90364).',
    units: [
      { title: '1. Reglamento AEA 90364', detail: 'Estructura normativa y grados de electrificación en viviendas.' },
      { title: '2. Secciones y protecciones', detail: 'Cálculo de sección por corriente admisible, caída de tensión y selectividad.' },
      { title: '3. Tableros eléctricos', detail: 'Distribución de circuitos, borneras, peines y etiquetado normalizado.' },
      { title: '4. Puesta a tierra', detail: 'Esquemas TT/TN, jabalinas y medición de resistencia de tierra.' },
      { title: '5. Punto de conexión FV', detail: 'Inyección a red en tablero principal y protecciones anti-isla.' },
      { title: '6. Seguridad en trabajos con tensión', detail: 'Procedimientos de bloqueo y aislamiento seguro.' },
    ],
    coreConcepts: [
      'La máxima profesional: "nunca se improvisa una instalación eléctrica".',
      'Cada circuito tiene su cálculo específico de conductor (mm²) y llave termomagnética (A).',
      'Requisitos de la distribuidora para conectar un inversor fotovoltaico on-grid.',
    ],
    trialActivity: {
      totalMin: 60,
      summary: 'Auditoría visual normativa de tu propio tablero domiciliario.',
      steps: [
        { label: 'Leer introducción de AEA 90364 y listar los 5 requisitos de una instalación segura', durationMin: 30 },
        { label: 'Inspeccionar (sin abrir partes bajo tensión) las protecciones del tablero de tu casa', durationMin: 30 },
      ],
    },
    selfCheckQuestions: [
      '¿Me interesa la parte normativa y de seguridad, o solo lo "verde"? (El técnico mejor pago domina la norma.)',
    ],
    theoryDeepDive:
      'Garantiza que las instalaciones renovables cumplan estándares legales de seguridad ante incendios o contactos indirectos y pasen la inspección de Energía San Juan.',
    practicalExperiment:
      'Verificá en el laboratorio de instalaciones si la sección que aguanta la corriente también aguanta la caída.',
    labAnchor: 'installations',
    prerequisites: ['electrotecnia'],
    resources: [
      {
        label: 'Reglamento AEA 90364 (Baja Tensión)',
        detail: 'Normativa eléctrica oficial argentina y cursos introductorios de la AEA.',
      },
      {
        label: 'The Engineering Mindset — Tableros y Tierra',
        detail: 'Explicación visual de interruptores diferenciales y puesta a tierra.',
        url: 'https://www.youtube.com/@TheEngineeringMindset',
      },
    ],
  },
  {
    id: 'practica-profesionalizante-1',
    code: '1.11',
    name: 'Práctica Profesionalizante I',
    year: 1,
    term: '2° Cuatrimestre',
    area: 'Práctica Profesionalizante',
    summary: 'Primer contacto real con taller, mediciones (multímetro, pinza), lectura de esquemas y EPP.',
    objectives:
      'Primer contacto práctico real: taller, instrumental de medición, trabajo en campo, EPP y seguridad.',
    units: [
      { title: '1. Instrumental de medición', detail: 'Uso seguro de multímetro, pinza amperométrica y piranómetro.' },
      { title: '2. Prácticas de taller', detail: 'Montaje básico en tablero de prueba, polaridad y mediciones en CC/CA.' },
      { title: '3. Visitas técnicas', detail: 'Recorrido por instalaciones solares o plantas educativas.' },
    ],
    coreConcepts: [
      'Diferenciar medición de tensión (en paralelo) vs corriente (en serie o con pinza inductiva).',
      'Uso obligatorio de Elementos de Protección Personal (EPP) antes de tocar cualquier equipo.',
    ],
    trialActivity: {
      totalMin: 45,
      summary: 'Simulación del primer día de taller con instrumental de medición.',
      steps: [
        { label: 'Ver tutorial completo de uso de multímetro CAT III y pinza amperométrica', durationMin: 25 },
        { label: 'Medir tensiones seguras de baja potencia (pilas/fuentes CC) verificando polaridad', durationMin: 20 },
      ],
    },
    selfCheckQuestions: [
      '¿Me entusiasma el trabajo manual en taller y mediciones reales de campo?',
    ],
    theoryDeepDive:
      'Cierra el primer año conectando las fórmulas de Matemática, Física y Electrotecnia con cables, borneras e instrumentos reales de medición.',
    practicalExperiment:
      'Repasá el protocolo previo al taller: verificación de puntas de prueba, categoría CAT del multímetro y lectura del esquema unifilar.',
    labAnchor: 'practicum',
    prerequisites: ['electrotecnia', 'instalaciones-electricas'],
    resources: [
      {
        label: 'Guías de Uso de Multímetro y EPP',
        detail: 'Manuales de seguridad eléctrica para trabajo en baja tensión y altura.',
      },
    ],
  },

  // ================= SEGUNDO AÑO (9 materias) =================
  {
    id: 'representacion-grafica',
    code: '2.01',
    name: 'Información Técnica y Representación Gráfica',
    year: 2,
    term: '1° Cuatrimestre',
    area: 'Electricidad y Control',
    summary: 'Dibujo técnico normalizado, esquemas unifilares AEA/IEC, isométricos térmicos y CAD.',
    objectives:
      'Leer y producir documentación gráfica técnica: planos, esquemas unifilares, isométricos P&ID y memorias de cálculo.',
    units: [
      { title: '1. Normas de dibujo técnico', detail: 'Escalas, acotación, tipos de líneas y rótulos normalizados.' },
      { title: '2. Vistas y cortes', detail: 'Representación ortogonal de cubiertas, soportes y salas técnicas.' },
      { title: '3. Esquemas eléctricos', detail: 'Planos unifilares, multifilares y simbología AEA/IEC.' },
      { title: '4. Planos de instalaciones térmicas', detail: 'Esquemas isométricos y diagramas P&ID básicos de ACS y bombas de calor.' },
      { title: '5. Software CAD y documentación', detail: 'AutoCAD, FreeCAD, SketchUp y herramientas de dibujo 2D/3D.' },
      { title: '6. Presentación integral de proyectos', detail: 'Paquete completo: planos + memoria descriptiva + presupuesto.' },
    ],
    coreConcepts: [
      'El plano unifilar es el "idioma" universal eléctrico: lo escriben y leen instaladores, distribuidoras y entes de control.',
      'Escalas y acotación rigurosa: un plano mal acotado genera errores costosos directamente en obra.',
    ],
    trialActivity: {
      totalMin: 75,
      summary: 'Trazar el esquema unifilar completo de una vivienda con generación distribuida FV.',
      steps: [
        { label: 'Definir simbología básica (paneles, protecciones CC, inversor, tablero, medidor bidireccional)', durationMin: 20 },
        { label: 'Dibujar en FreeCAD (o a mano con regla) el esquema unifilar residencial completo', durationMin: 35 },
        { label: 'Comparar tu plano contra un plano real publicado por distribuidora de generación distribuida', durationMin: 20 },
      ],
    },
    selfCheckQuestions: [
      '¿Me resulta placentero (o al menos tolerable) trabajar con precisión gráfica y simbología técnica?',
    ],
    theoryDeepDive:
      'Traduce un diseño energético en planos constructivos reglamentarios legibles para cuadrillas de montaje, talleres mecánicos y aprobaciones ante distribuidoras (como Energía San Juan / EPRE). Domina el cuerpo normativo completo IRAM: formatos y plegado 4504, rótulos 4508, escalas 4505, líneas CAD 4502-20/-24, proyecciones ISO(E)/(A) 4501-2, cortes y Regla de Oro 4502-40/-44/-50, acotación 4513, tolerancias GD&T Ⓜ 4515, independencia 4575, rugosidad 4517, estructuras 4518/4534, roscas 4520 y soldadura 4536.',
    keyFormula: 'Plegado A4: 25 mm + 185 mm = 210 mm · Rótulo 4508: 175×51 mm · Bonus Ⓜ = |d_real − d_MMC|',
    practicalExperiment:
      'Abrí el Laboratorio 7 (Normas IRAM y Dibujo Técnico): dimensioná un plano de cubierta 24×14 m en lámina A3 con escala 4505, verificá líneas CAD 4502-21, aplicá la Regla de Oro en cortes y evaluá un agujero con tolerancia bonus Ⓜ.',
    labAnchor: 'drawing',
    prerequisites: ['informatica-aplicada', 'instalaciones-electricas'],
    resources: [
      {
        label: 'Manual de Normas IRAM de Dibujo Tecnológico — Ed. XXXI (2009, 373 pp.)',
        detail: 'Referencia normativa ISO armonizada (Lab 7): 4501-1/-2, 4502-20 a -50, 4503-0/-1, 4504:2006, 4505, 4508:2008, 4513, 4515, 4517, 4518, 4520, 4540-2, 4550, 4575 y 4576.',
      },
      {
        label: 'Normas IRAM para Dibujo Técnico — Edición XXVII (146 pp.)',
        detail: 'Referencia clásica histórica (4502 A–H, 4504:1990, 4507, 4509 rayados por material, 4522-2, 4523, 4534, 4535 y 4536 soldadura).',
      },
      {
        label: 'Manual Solar FV Edita (§1.4–1.5 Simbología, Diédrico y Planos)',
        detail: 'Referencia bibliográfica: croquis, vistas diédricas, esquemas explicativos/unifilares y plegado UNE A-4 (pp. 66–92).',
      },
      {
        label: 'FreeCAD / SketchUp Free',
        detail: 'Tutoriales gratuitos para dibujo técnico 2D/3D de estructuras y análisis de sombras.',
      },
    ],
  },
  {
    id: 'energia-solar-fotovoltaica',
    code: '2.02',
    name: 'Energía Solar Fotovoltaica',
    year: 2,
    term: '1° Cuatrimestre',
    area: 'Tecnologías Renovables',
    summary: 'La materia insignia: celdas, curva I-V, inversores MPPT, on-grid (Ley 27.424), aislados y O&M.',
    objectives:
      'Diseñar, dimensionar, instalar y hacer operación y mantenimiento (O&M) de sistemas fotovoltaicos conectados a red y aislados.',
    units: [
      { title: '1. Física de la celda', detail: 'Efecto fotovoltaico, silicio mono vs policristalino y eficiencia de conversión.' },
      { title: '2. De la celda al módulo', detail: 'Serie-paralelo de celdas, vidrio templado, encapsulado y diodos by-pass.' },
      { title: '3. Características eléctricas', detail: 'Curva I-V, MPP, efecto de temperatura en San Juan y sombreado parcial.' },
      { title: '4. Inversores y MPPT', detail: 'Inversores string, centrales, microinversores, optimizadores y eficiencia.' },
      { title: '5. Estructuras y montaje', detail: 'Estructuras fijas, seguidores (trackers), montaje coplanar en cubiertas y suelo.' },
      { title: '6. Sistemas conectados a red', detail: 'Inyección, medición bidireccional, Ley 27.424 y trámites con distribuidora.' },
      { title: '7. Sistemas aislados (off-grid)', detail: 'Baterías (LiFePO₄, plomo-ácido), reguladores PWM vs MPPT y días de autonomía.' },
      { title: '8. Dimensionado completo', detail: 'Consumo → generación → módulos → string → inversor → cableado → protecciones.' },
      { title: '9. O&M (Operación y Mantenimiento)', detail: 'Inspección periódica, termografía, limpieza y diagnóstico de fallas.' },
      { title: '10. Seguridad específica FV', detail: 'Alta tensión CC en strings, prevención de arco eléctrico y trabajo en altura.' },
    ],
    coreConcepts: [
      'Curva I-V y MPP: por qué el inversor "persigue" dinámicamente el punto de máxima potencia.',
      'Coeficiente de temperatura: un módulo de 550 W en el verano sanjuanino a 60–65 °C entrega menos potencia que en laboratorio (STC 25 °C).',
      'Sombreado parcial: un solo módulo sombreado puede arrastrar a todo el string sin diodos by-pass u optimizadores.',
      'Regla práctica en San Juan: 1 kWp genera entre 1.600 y 1.700 kWh/año (una de las mayores irradiaciones de Argentina).',
    ],
    trialActivity: {
      totalMin: 120,
      summary: 'Actividad estrella (2 h): diseñar de punta a punta el sistema fotovoltaico real de tu casa.',
      steps: [
        { label: 'Levantar consumos mensuales reales con facturas eléctricas o medición estimada', durationMin: 20 },
        { label: 'Calcular generación esperada en San Juan con irradiación mensual y probar el Dimensionador FV', durationMin: 25 },
        { label: 'Elegir módulos reales por datasheet (Canadian Solar / JA Solar) y armar strings compatibles', durationMin: 30 },
        { label: 'Seleccionar inversor verificando ventana de tensión MPPT y corriente máxima', durationMin: 25 },
        { label: 'Estimar presupuesto completo y tiempo de retorno (payback)', durationMin: 20 },
      ],
    },
    selfCheckQuestions: [
      '¿Puedo explicar a un familiar por qué un panel entrega menos potencia pico en un día de enero de 40 °C?',
      '¿Disfruté leer un datasheet técnico de fabricante para comparar Voc, Isc y Vmppt?',
    ],
    theoryDeepDive:
      'Es la materia insignia de la carrera en San Juan. Integra la unión P-N, la geometría de plano inclinado (S_módulo), la caída térmica de Voc en verano, el armado de strings y dimensionado aislado/híbrido (Cn, regulador máx(I_G, I_C), grupo electrógeno), empuje de viento ≥150 km/h, dilatación térmica ΔL y mantenimiento preventivo (6 vs 12 meses).',
    keyFormula: 'P_FV = N · P_pico · (G/1000) · [1+γ(T-25)] · PR  |  Cn = (W·F)/(Un·Pd)',
    practicalExperiment:
      'Abrí el Laboratorio Solar FV (4 módulos) para analizar curvas I-V a 65 °C, dimensionar bancos aislados/híbridos, verificar viento a 150 km/h + dilatación ΔL y rendir el examen del Manual Edita.',
    labAnchor: 'pv',
    prerequisites: ['electrotecnia', 'matematica-aplicada'],
    resources: [
      {
        label: 'Manual Completo de Energía Solar Fotovoltaica (Edita · 154 pp.)',
        detail: 'Referencia bibliográfica del Lab 2: radiación, componentes, dimensionado aislado/red/híbrido, montaje, O&M, averías e ISO 9000.',
      },
      {
        label: 'pveducation.org',
        detail: 'Curso interactivo completo desde física de la celda hasta sistemas solares.',
        url: 'https://www.pveducation.org',
      },
      {
        label: 'edX TU Delft: Solar Energy',
        detail: 'Curso universitario auditable gratuito con excelente base audiovisual y cálculos.',
        url: 'https://www.edx.org',
      },
      {
        label: 'pv magazine Latinoamérica + Datasheets (Huawei, Fronius, Canadian Solar)',
        detail: 'Diario técnico del sector para seguir empleo, normativa y lectura real de hojas de datos.',
        url: 'https://www.pv-magazine-latam.com',
      },
    ],
  },
  {
    id: 'habilidades-socioemocionales',
    code: '2.03',
    name: 'Habilidades Socioemocionales para el Mundo del Trabajo',
    year: 2,
    term: '1° Cuatrimestre',
    area: 'Gestión, Legal y Seguridad',
    summary: 'Comunicación con clientes, coordinación de cuadrillas, negociación y marca personal técnica.',
    objectives:
      'Potenciar la empleabilidad y desempeño profesional: comunicación efectiva, trabajo en equipo en obra, negociación, manejo del estrés y ética relacional.',
    units: [
      { title: '1. Comunicación efectiva', detail: 'Traducción clara de conceptos energéticos a clientes técnicos y no técnicos.' },
      { title: '2. Trabajo en equipo en obra', detail: 'Roles en montaje, liderazgo en terreno y prevención de conflictos.' },
      { title: '3. Negociación y presupuestos', detail: 'Defensa técnica y comercial del valor agregado frente a precios bajos.' },
      { title: '4. Gestión del tiempo y estrés', detail: 'Priorización de tareas en puestas en marcha y paradas de planta.' },
      { title: '5. Marca personal técnica', detail: 'CV técnico, LinkedIn profesional y portafolio verificable de proyectos.' },
    ],
    coreConcepts: [
      'Explicar lo complejo con claridad separa al técnico que conduce obras y asesora inversiones del operario que solo cobra mano de obra.',
      'Ética relacional y transparencia al estimar ahorros y plazos de repago reales con el cliente.',
    ],
    trialActivity: {
      totalMin: 45,
      summary: 'Simulacro grabado de venta y defensa técnica frente a un cliente familiar.',
      steps: [
        { label: 'Estructurar guion con ahorro anual en kWh, payback y garantías de tu proyecto FV casero', durationMin: 20 },
        { label: 'Grabar en celular una presentación de 5 min explicándolo a un familiar y revisar tu claridad', durationMin: 25 },
      ],
    },
    selfCheckQuestions: [
      '¿Puedo explicar una instalación fotovoltaica de forma simple y convincente a alguien sin formación técnica?',
    ],
    theoryDeepDive:
      'Prepara al técnico para liderar cuadrillas de montaje, explicar inversiones técnicas a usuarios no expertos y construir una reputación sólida en pymes o proyectos locales.',
    practicalExperiment:
      'Prepará un pitch de 5 minutos explicando a un vecino de San Juan en cuántos años se amortiza un sistema on-grid o un termotanque solar.',
    prerequisites: ['alfabetizacion-academica'],
    resources: [
      {
        label: 'Módulos de Habilidades Blandas (Coursera / edX)',
        detail: 'Cursos auditables gratuitos sobre comunicación asertiva, negociación y liderazgo.',
      },
    ],
  },
  {
    id: 'gestion-de-proyectos',
    code: '2.04',
    name: 'Gestión de Proyectos',
    year: 2,
    term: '1° Cuatrimestre',
    area: 'Gestión, Legal y Seguridad',
    summary: 'Ciclo de vida, WBS/EDT, Gantt, costos, matriz de riesgos, stakeholders y VAN/TIR.',
    objectives:
      'Planificar, presupuestar y ejecutar proyectos energéticos con método profesional (habilidad clave que multiplica tu valor).',
    units: [
      { title: '1. Ciclo de vida del proyecto', detail: 'Idea → factibilidad → diseño → ejecución → puesta en marcha → cierre.' },
      { title: '2. Alcance y EDT / WBS', detail: 'Desglose estructurado en paquetes de trabajo verificables.' },
      { title: '3. Cronogramas y camino crítico', detail: 'Diagramas de Gantt, hitos de entrega y nociones de ruta crítica.' },
      { title: '4. Presupuesto y flujo de caja', detail: 'Costos directos, indirectos, imprevistos y cronograma financiero.' },
      { title: '5. Gestión de riesgos', detail: 'Identificación temprana, matriz impacto/probabilidad y planes de mitigación.' },
      { title: '6. Interesados (stakeholders)', detail: 'Articulación con clientes, distribuidora eléctrica, municipio y comunidad.' },
      { title: '7. Evaluación financiera', detail: 'Payback simple, VAN y TIR básicos aplicados a instalaciones energéticas.' },
    ],
    coreConcepts: [
      'Un proyecto FV residencial atraviesa ~8 etapas y ~5 actores: quien lo planifica y coordina cobra como gestor, no solo como instalador.',
      'Payback simple: en Argentina un sistema FV residencial ronda hoy los 5 a 8 años según tarifa eléctrica e irradiación local.',
    ],
    trialActivity: {
      totalMin: 90,
      summary: 'Plan completo de ejecución financiera y operativa para el sistema FV de tu vivienda.',
      steps: [
        { label: 'Desglosar el proyecto en una estructura WBS de 15 tareas concretas', durationMin: 30 },
        { label: 'Armar cronograma Gantt simple y presupuesto de 10 líneas en hoja de cálculo', durationMin: 35 },
        { label: 'Calcular el payback simple integrando la generación estimada en Solar FV', durationMin: 25 },
      ],
    },
    selfCheckQuestions: [
      '¿Organizar tareas, costos y plazos de un proyecto me entusiasma o me agota?',
    ],
    theoryDeepDive:
      'Permite ordenar desde la compra de módulos e inversores hasta permisos de inyección ante la distribuidora, anticipando cuellos de botella logísticos y validando la rentabilidad económica mediante VAN, TIR y tiempo de repago.',
    keyFormula: 'Payback [años] = Inversión Inicial / Ahorro Anual Neto',
    practicalExperiment:
      'Usá la estimación de ahorro anual del Dimensionador FV (Lab 2) para calcular el payback exacto de tu casa con un presupuesto en 10 rubros.',
    labAnchor: 'pv',
    prerequisites: ['informatica-aplicada'],
    resources: [
      {
        label: 'Resúmenes PMBOK + Coursera (UC Irvine / Google Project Management)',
        detail: 'Cursos auditables gratuitos y plantillas de Gantt en Google Sheets.',
      },
      {
        label: 'Manual Auditorías Energéticas y Evaluación Financiera (ANDI / BCIE / GIZ · 80 pp.)',
        detail: 'Referencia bibliográfica del Lab 6: fórmula VAN, TIR, Payback y casos reales ("Luz y Energía", "Esperanza VFD", "Banco Ahorro", "AVIARIA").',
      },
    ],
  },
  {
    id: 'energia-biomasa',
    code: '2.05',
    name: 'Energía Biomasa',
    year: 2,
    term: '2° Cuatrimestre',
    area: 'Tecnologías Renovables',
    summary: 'Biodigestión anaeróbica, poder calorífico y humedad, calderas, biocombustibles y agroindustria cuyana.',
    objectives:
      'Evaluar y dimensionar aprovechamientos de biomasa: térmica, eléctrica, biogás y biodigestores.',
    units: [
      { title: '1. Tipos de biomasa', detail: 'Forestal, agrícola, residuos orgánicos pecuarios y fracción orgánica urbana.' },
      { title: '2. Propiedades fisicoquímicas', detail: 'Poder calorífico y contenido de humedad (la humedad reduce drásticamente el rendimiento).' },
      { title: '3. Combustión controlada', detail: 'Calderas de biomasa, estufas, hornos; eficiencia térmica y control de emisiones.' },
      { title: '4. Biodigestión anaeróbica', detail: 'Biodigestores rurales, biogás (~60% metano CH₄) y digestato como biofertilizante.' },
      { title: '5. Diseño de biodigestores', detail: 'Carga orgánica diaria, tiempo de retención hidráulica (TRH) y temperatura.' },
      { title: '6. Biocombustibles líquidos', detail: 'Nociones de producción y uso de biodiésel y bioetanol.' },
      { title: '7. Casos argentinos y de Cuyo', detail: 'Tambos, feedlots, pellets y valorización de residuos vitivinícolas y olivícolas.' },
    ],
    coreConcepts: [
      'Balance integral de biodigestión: kg de materia orgánica diaria → m³ de biogás → kWh térmicos o eléctricos + fertilizante.',
      'Despachabilidad: a diferencia de solar y eólica, la biomasa y el biogás se almacenan y generan energía cuando la demanda lo exige.',
    ],
    trialActivity: {
      totalMin: 75,
      summary: 'Dimensionar un biodigestor para un emprendimiento de agroturismo de 10 personas.',
      steps: [
        { label: 'Estimar residuos orgánicos diarios (estiércol + restos de cocina) siguiendo la guía FAO', durationMin: 25 },
        { label: 'Calcular volumen útil del digestor (TRH) y producción diaria estimada de biogás (m³/día)', durationMin: 30 },
        { label: 'Convertir los m³ de biogás en horas de cocción térmica equivalentes', durationMin: 20 },
      ],
    },
    selfCheckQuestions: [
      '¿Me atrae la bioenergía para economía circular agroindustrial o solo el sector solar?',
    ],
    theoryDeepDive:
      'Transforma residuos orgánicos (orujo vitivinícola, alperujo olivícola, estiércol y poda en Cuyo) en energía térmica o biogás despachable mediante digestión anaeróbica mesofílica o combustión seca controlada.',
    keyFormula: 'V_digestor = Q_carga diaria · TRH  |  Q_biogás = V_sustrato · Rend_CH4 · PCI_CH4',
    practicalExperiment:
      'Contrastá en la sección Gráficas el factor de capacidad despachable de la biomasa (60–85%) frente a fuentes intermitentes.',
    labAnchor: 'biomass',
    prerequisites: ['quimica-aplicada', 'energias-renovables-intro'],
    resources: [
      {
        label: 'Manuales de Biodigestores de la FAO (Español)',
        detail: 'PDFs gratuitos de referencia paso a paso para cálculo y operación rural.',
      },
      {
        label: 'Guías IDAE de Biomasa + Material INTA Argentina',
        detail: 'Documentación sobre calderas, pellets y experiencias locales en biodigestión rural.',
      },
    ],
  },
  {
    id: 'energia-eolica',
    code: '2.06',
    name: 'Energía Eólica',
    year: 2,
    term: '2° Cuatrimestre',
    area: 'Tecnologías Renovables',
    summary: 'Atlas eólico, ley del cubo (v³), Límite de Betz, curva de potencia, pequeña eólica e híbridos.',
    objectives:
      'Entender el recurso viento y la tecnología de aerogeneradores, desde sistemas híbridos pequeños (2–20 kW) hasta parques de gran escala.',
    units: [
      { title: '1. Recurso y emplazamiento', detail: 'Formación del viento, medición anemométrica, atlas eólico y rugosidad del terreno.' },
      { title: '2. Física del viento', detail: 'Energía cinética y ley del cubo (el doble de velocidad = 8× la energía disponible).' },
      { title: '3. Aerogeneradores', detail: 'Rotor, palas, multiplicadora vs accionamiento directo y control activo de pitch.' },
      { title: '4. Curva de potencia', detail: 'Velocidad de arranque (cut-in), nominal, corte (cut-out) y factor de capacidad.' },
      { title: '5. Pequeña eólica (2–20 kW)', detail: 'Aplicaciones rurales aisladas y sistemas híbridos solar-eólico.' },
      { title: '6. Gran escala y red', detail: 'Parques eólicos en Argentina: comparación geográfica Patagonia vs Cuyo.' },
      { title: '7. Híbridos y almacenamiento', detail: 'Complementariedad diaria/estacional con fotovoltaica y baterías.' },
    ],
    coreConcepts: [
      'Ley del cubo (v³): apenas 1 m/s adicional en la velocidad media cambia por completo la viabilidad económica de un sitio.',
      'Factor de capacidad típico: 35–50% en zonas ventosas patagónicas frente a 25–30% solar en San Juan.',
      'Turbulencia y velocidad de corte (cut-out ~25 m/s): límites mecánicos y estructurales de la turbina.',
    ],
    trialActivity: {
      totalMin: 60,
      summary: 'Módulo universitario DTU y cálculo comparativo de velocidad cúbica con datasheet real.',
      steps: [
        { label: 'Completar el primer módulo de edX "Wind Energy" (DTU Dinamarca)', durationMin: 30 },
        { label: 'Comparar generación mensual de una mini turbina a 4 m/s vs 6 m/s y probar el efecto en el Lab Eólico', durationMin: 30 },
      ],
    },
    selfCheckQuestions: [
      '¿El viento y su física aerodinámica me atraen como tecnología complementaria al recurso solar de San Juan?',
    ],
    theoryDeepDive:
      'La potencia disponible del viento escala con el cubo de la velocidad (v³) y el Límite de Betz fija un tope de 59,3% (~35% real en equipos modernos). Integra física de densidad ρ(T, h), burbuja turbulenta de obstáculos 2H×20H (Ehrlich), índice de vegetación UFLO (00–07), curvas INTI Cutral Có con Rayleigh (>2.000 kWh/año desde >5 m/s), protección por dump load/furling y economía LCOE e hídrica (0,004 L/kWh).',
    keyFormula: 'P = ½ · ρ · A · v³ · C_p (≤ 0,593)  |  Estela: 2H × 20H',
    practicalExperiment:
      'Abrí el Laboratorio Eólico (4 módulos) para probar la estela 2H×20H, Índice arbóreo 00–07, curva INTI con Rayleigh, los 9 subsistemas BOS, el hogar tipo de 5.020 Wh/d y rendir el examen.',
    labAnchor: 'wind-hydro',
    prerequisites: ['fisica-aplicada', 'electrotecnia'],
    resources: [
      {
        label: 'Manual Eólica — BUN-CA / PNUD / GEF / FOCER (48 pp.)',
        detail: 'Referencia bibliográfica del Lab 4: recurso cúbico, diseño, bombeo, costos LCOE, impacto hídrico y Anexo 3.',
      },
      {
        label: 'Guía de Divulgación: Generadores Eólicos — INTI Argentina (28 pp.)',
        detail: 'Referencia bibliográfica del Lab 4: subsistemas BOS, hogar 5.020 Wh/d, Rayleigh Cutral Có, turbulencia 2H×20H y casos en Malargüe/Patagonia.',
      },
      {
        label: 'edX DTU: Wind Energy',
        detail: 'Curso internacional de referencia de la Universidad Técnica de Dinamarca, auditable gratis.',
        url: 'https://www.edx.org',
      },
      {
        label: 'Atlas Eólico Argentino (SIG) + The Engineering Mindset',
        detail: 'Mapa SIG nacional gratuito y video animado "How wind turbines work".',
      },
    ],
  },
  {
    id: 'energia-minihidraulica',
    code: '2.07',
    name: 'Energía Minihidráulica',
    year: 2,
    term: '2° Cuatrimestre',
    area: 'Tecnologías Renovables',
    summary: 'P = ρ·g·Q·H, turbinas Pelton/Francis/Kaplan, derechos de agua y canales de riego de San Juan.',
    objectives:
      'Evaluar saltos de agua pequeños y medianos para generación hidroeléctrica descentralizada (hasta 10 MW).',
    units: [
      { title: '1. Ciclo hidrológico', detail: 'Régimen nival andino y evaluación estacional de caudales en Cuyo.' },
      { title: '2. Potencia hidráulica', detail: 'Fórmula P = ρ · g · Q · H (caudal por salto) y rendimiento global.' },
      { title: '3. Selección de turbinas', detail: 'Pelton (alto salto/bajo caudal), Francis (medio) y Kaplan (bajo salto/gran caudal).' },
      { title: '4. Obra civil y electromecánica', detail: 'Bocatoma, desarenador, cámara de carga, tubería forzada y casa de máquinas.' },
      { title: '5. Micro y minicentrales (<10 MW)', detail: 'Diseño básico, impacto ambiental mínimo y derechos de agua.' },
      { title: '6. Hidráulica en San Juan', detail: 'Aprovechamiento energético en diques y canales de riego existentes.' },
    ],
    coreConcepts: [
      'Con apenas dos mediciones de campo (caudal Q y salto H), la potencia potencial de un emplazamiento queda definida en una tarde.',
      'En Cuyo, los permisos de uso del agua (turnos de riego) son un factor legal tan determinante como la turbina.',
    ],
    trialActivity: {
      totalMin: 60,
      summary: 'Evaluación hidráulica de un canal de riego de 500 L/s y 20 m de salto.',
      steps: [
        { label: 'Convertir Q = 500 L/s a m³/s (0,5 m³/s) y calcular potencia bruta y neta con H = 20 m', durationMin: 25 },
        { label: 'Seleccionar el tipo de turbina adecuada (Francis o Pelton según relación salto/caudal)', durationMin: 15 },
        { label: 'Cargar el caso 500 L/s · 20 m en el simulador Minihidráulico y verificar los ~80 kW netos', durationMin: 20 },
      ],
    },
    selfCheckQuestions: [
      '¿Me resulta fascinante que medir dos variables físicas (caudal y salto) defina la viabilidad de una central?',
    ],
    theoryDeepDive:
      'San Juan posee una extensa red de canales de riego con saltos moderados y caudales estacionales firmes: escenario ideal para micro y mini centrales de pasada sin necesidad de grandes embalses, entregando potencia base las 24 horas.',
    keyFormula: 'P_eléc [kW] = ρ · g · Q [m³/s] · H [m] · η / 1000',
    practicalExperiment:
      'Abrí el Lab Minihidráulico, usá el preset de 500 L/s (0,5 m³/s) y 20 m de salto, y comparalo con un canal principal de 2,5 m³/s.',
    labAnchor: 'wind-hydro',
    prerequisites: ['fisica-aplicada', 'electrotecnia'],
    resources: [
      {
        label: 'Manual de Minicentrales Hidroeléctricas (IDAE)',
        detail: 'PDF gratuito y completo sobre cálculo hidráulico, tuberías forzadas y turbinas.',
      },
      {
        label: 'Casos micro-hidro en canales de riego (Cuyo)',
        detail: 'Experiencias documentadas de aprovechamiento hidráulico en Mendoza y San Juan.',
      },
    ],
  },
  {
    id: 'instalaciones-termicas-eficientes',
    code: '2.08',
    name: 'Instalaciones Térmicas Eficientes',
    year: 2,
    term: '2° Cuatrimestre',
    area: 'Tecnologías Renovables',
    summary: 'Bombas de calor (COP 3–4), aislación de envolvente, puentes térmicos y etiquetado IRAM.',
    objectives:
      'Dominar climatización y agua caliente eficientes: bombas de calor, envolventes aisladas, etiquetado IRAM y auditoría de mejoras.',
    units: [
      { title: '1. Confort higrotérmico', detail: 'Necesidades reales de calefacción y refrigeración en clima árido.' },
      { title: '2. Bombas de calor e inverter', detail: 'Principio frigorífico y COP (rinden 3–4× más energía útil que una resistencia).' },
      { title: '3. Aislación y envolvente', detail: 'Transmitancia térmica, eliminación de puentes térmicos y carpinterías eficientes.' },
      { title: '4. Equipos de climatización y ACS', detail: 'Calderas de condensación, termotanques (gas, solar, bomba de calor) y piso radiante.' },
      { title: '5. Etiquetado IRAM y ciclo de vida', detail: 'Normativa argentina de eficiencia energética en edificios y artefactos.' },
      { title: '6. Diagnóstico y rehabilitación', detail: 'Detección de pérdidas existentes y cálculo económico de mejoras.' },
    ],
    coreConcepts: [
      'COP: por qué una bomba de calor / inverter entrega 3 kWh térmicos consumiendo 1 kWh eléctrico (traslada calor existente, no viola la termodinámica).',
      'La envolvente térmica es la primera "instalación": reducir demanda antes de sobredimensionar generación.',
    ],
    trialActivity: {
      totalMin: 60,
      summary: 'Auditoría térmica express de tu vivienda y reemplazo de termotanque.',
      steps: [
        { label: 'Inspeccionar e identificar las 3 mayores pérdidas térmicas de tu casa (ventanas, techo, infiltraciones)', durationMin: 30 },
        { label: 'Calcular el ahorro eléctrico al cambiar un termotanque resistivo (COP 1) por bomba de calor (COP 3+)', durationMin: 30 },
      ],
    },
    selfCheckQuestions: [
      '¿Me interesa la eficiencia energética edilicia como disciplina (salida laboral estable y de baja inversión para auditorías en viviendas y pymes)?',
    ],
    theoryDeepDive:
      'La bomba de calor es la tecnología térmica de mayor impacto en la descarbonización actual. Combinada con envolventes aisladas y etiquetado IRAM, constituye la base de auditorías rentables en viviendas y pymes.',
    keyFormula: 'COP = Q_útil / W_eléctrico  (típico 3,0 – 4,2)',
    practicalExperiment:
      'Combiná el simulador Bioclimático (Lab 3) con una comparación de consumo eléctrico entre resistencia directa (COP = 1) y bomba de calor (COP = 3,5).',
    labAnchor: 'thermal',
    prerequisites: ['energia-solar-termica'],
    resources: [
      {
        label: 'Guías IDAE de Climatización Eficiente + IRAM',
        detail: 'Documentación gratuita sobre bombas de calor, envolventes y etiquetado edilicio.',
      },
      {
        label: 'pv magazine — Tecnología de Bombas de Calor',
        detail: 'Cobertura técnica actualizada sobre heat pumps residenciales y comerciales.',
        url: 'https://www.pv-magazine-latam.com',
      },
    ],
  },
  {
    id: 'practica-profesionalizante-2',
    code: '2.09',
    name: 'Práctica Profesionalizante II',
    year: 2,
    term: 'Anual',
    area: 'Práctica Profesionalizante',
    summary: 'Proyecto integrador anual con cliente o institución real: planos, memoria, presupuesto y actas.',
    objectives:
      'Ejecutar un proyecto integrador de mayor envergadura con inserción en empresa, organismo o emprendimiento propio.',
    units: [
      { title: '1. Vinculación con cliente real', detail: 'Relevamiento técnico en escuela, pyme, institución o comunidad.' },
      { title: '2. Ingeniería y documentación', detail: 'Legajo profesional completo: planos unifilares, memoria de cálculo, presupuesto y actas.' },
      { title: '3. Ejecución, montaje o auditoría', detail: 'Implementación supervisada o diagnóstico energético integral entregable.' },
    ],
    coreConcepts: [
      'Integra toda la formación de 1° y 2° año en un producto entregable real (sistema FV para escuela/pyme, auditoría o térmico comunitario).',
      'La experiencia previa en desarrollo local comunitario da una ventaja directa para formular proyectos con impacto territorial.',
    ],
    trialActivity: {
      totalMin: 45,
      summary: 'Ideación y matriz rápida de factibilidad para 3 proyectos en tu entorno real.',
      steps: [
        { label: 'Definir 3 posibles proyectos energéticos en tu comunidad, pyme o escuela', durationMin: 20 },
        { label: 'Evaluar cada idea según costo estimado, impacto social/ambiental y factibilidad técnica', durationMin: 25 },
      ],
    },
    selfCheckQuestions: [
      '¿Ya se me ocurren ideas concretas de proyectos renovables o de eficiencia aplicables en mi comunidad o trabajo?',
    ],
    theoryDeepDive:
      'Articula diseño eléctrico, representación gráfica, gestión de proyectos y trato con clientes o instituciones reales mediante actas formales y protocolos de puesta en marcha.',
    practicalExperiment:
      'Documentá el paso a paso de un proyecto real de 3 kWp: relevamiento, unifilar, protecciones CC/CA y protocolo de comisionado.',
    labAnchor: 'practicum',
    prerequisites: ['practica-profesionalizante-1', 'energia-solar-fotovoltaica'],
    resources: [
      {
        label: 'Protocolo de Comisionado FV y Auditoría (Año 1 + Año 2)',
        detail: 'Ensayos de Voc de string, continuidad de puesta a tierra, resistencia de aislamiento y actas de entrega.',
      },
    ],
  },

  // ================= TERCER AÑO (10 materias) =================
  {
    id: 'gestion-centrales-renovables',
    code: '3.01',
    name: 'Gestión de Centrales de Energías Renovables',
    year: 3,
    term: '1° Cuatrimestre',
    area: 'Tecnologías Renovables',
    summary: 'Operación SCADA, Performance Ratio (PR), mantenimiento 30 años, BESS utility-scale e interconexión CAMMESA.',
    objectives:
      'Operar, monitorear y mantener plantas renovables de mediana y gran escala: parques solares, eólicos y sistemas con almacenamiento BESS.',
    units: [
      { title: '1. Tipología de centrales', detail: 'Parques FV, parques eólicos, centrales híbridas y bancos de almacenamiento.' },
      { title: '2. Ciclo de vida de generación', detail: 'Prefactibilidad, permisos de acceso, construcción y puesta en marcha (COD).' },
      { title: '3. Operación y SCADA', detail: 'Monitoreo en tiempo real, Performance Ratio (PR), disponibilidad y factor de planta.' },
      { title: '4. Mantenimiento (O&M)', detail: 'Preventivo, predictivo y correctivo; termografía infrarroja, trazado I-V y limpieza.' },
      { title: '5. Almacenamiento (BESS)', detail: 'Baterías de litio, regulación de frecuencia/potencia, arbitraje y mercado de demanda.' },
      { title: '6. Conexión a red y despacho', detail: 'Estudios de impacto, despacho CAMMESA e interconexión de alta/media tensión.' },
      { title: '7. Seguridad en centrales', detail: 'Alta tensión (HV), arco eléctrico, trabajo en altura y protocolos de rescate.' },
      { title: '8. Análisis de fallas', detail: 'Diagnóstico de strings degradados, fallas de inversores y desviación de trackers.' },
    ],
    coreConcepts: [
      'Performance Ratio (PR): el indicador de salud de un parque FV (un PR por debajo de 75% exige intervención inmediata de O&M).',
      'El O&M es el negocio recurrente del sector: un parque se construye una vez pero se mantiene durante 30 años.',
      'BESS es el segmento de mayor crecimiento en Argentina 2025–2027: formarse acá te coloca por delante de la demanda.',
    ],
    trialActivity: {
      totalMin: 75,
      summary: 'Calcular Performance Ratio (PR) de un parque solar y redactar 3 hipótesis de falla.',
      steps: [
        { label: 'Calcular PR real vs esperado con generación mensual y HSP (probalo en el Lab Central 45 MW)', durationMin: 25 },
        { label: 'Identificar el mes de menor desempeño en la serie anual', durationMin: 20 },
        { label: 'Proponer 3 hipótesis de O&M (suciedad por polvo/zonda, fallas de string/inversor, sombreado de trackers)', durationMin: 30 },
      ],
    },
    selfCheckQuestions: [
      '¿Me atrae la operación diaria y el diagnóstico en centrales o prefiero diseñar proyectos nuevos? (Ambas salidas están dentro del título.)',
    ],
    theoryDeepDive:
      'En plantas como el Parque Solar Caucete (45 MW, San Juan), el foco técnico pasa por sostener el Performance Ratio (PR > 80%), programar limpiezas ante polvo cuyano, interpretar curvas SCADA y operar sistemas de almacenamiento BESS para evitar vertimientos.',
    keyFormula: 'PR = E_inyectada / (P_nom · HSP_medida)',
    practicalExperiment:
      'Operá la simulación del Parque Solar 45 MW + BESS variando las baterías para eliminar vertimientos y resolvé el diagnóstico de PR mensual.',
    labAnchor: 'bess',
    prerequisites: ['energia-solar-fotovoltaica', 'energia-eolica'],
    resources: [
      {
        label: 'Manual Solar FV Edita (§2–3 Mantenimiento Preventivo, Correctivo y Triage)',
        detail: 'Referencia bibliográfica: frecuencias 6/12 meses, densimetría de baterías, limpieza sin químicos y descarte secuencial de fallas (pp. 107–146).',
      },
      {
        label: 'Informes IRENA de O&M Solar, Eólico y BESS',
        detail: 'Guías técnicas descargables en español/inglés sobre monitoreo SCADA y almacenamiento.',
        url: 'https://www.irena.org',
      },
      {
        label: 'pv magazine Latinoamérica — Proyectos BESS y Empleo',
        detail: 'Seguimiento mensual de parques solares argentinos (Caucete, Ullum) y búsquedas laborales.',
        url: 'https://www.pv-magazine-latam.com',
      },
    ],
  },
  {
    id: 'uso-racional-energia',
    code: '3.02',
    name: 'Uso Racional de la Energía',
    year: 3,
    term: '1° Cuatrimestre',
    area: 'Gestión, Legal y Seguridad',
    summary: 'Auditorías energéticas, inventario de consumos, motores/aire comprimido (70% industrial), PAEyEE y payback.',
    objectives:
      'Realizar auditorías energéticas y diseñar medidas de eficiencia para viviendas, pymes y organismos.',
    units: [
      { title: '1. Energía final vs primaria', detail: 'Cadenas de conversión e intensidad energética sectorial.' },
      { title: '2. Auditoría energética', detail: 'Medición instrumental, inventario de cargas y análisis de curvas de demanda.' },
      { title: '3. Eficiencia en iluminación', detail: 'Recambio LED, regulación DALI/presencia y aprovechamiento de luz natural.' },
      { title: '4. Motores y aire comprimido', detail: 'Variadores de velocidad y detección de fugas (~70% del consumo industrial).' },
      { title: '5. Eficiencia térmica', detail: 'Envolvente edilicia, sistemas HVAC y recuperación en agua caliente.' },
      { title: '6. Jerarquía de medidas', detail: 'Regla de oro: primero ahorrar → luego hacer eficiente → recién entonces generar renovable.' },
      { title: '7. Programas públicos y fondos', detail: 'Etiquetado nacional, programa PAEyEE y líneas de financiamiento verde.' },
      { title: '8. Informe ejecutivo con payback', detail: 'Ordenamiento de inversiones según tiempo de repago simple.' },
    ],
    coreConcepts: [
      'Jerarquía de eficiencia: primero no consumir, luego consumir eficiente y recién después generar renovable (le ahorra millones al cliente).',
      'El payback manda en la decisión comercial: una medida con retorno de 1 año se vende sola.',
    ],
    trialActivity: {
      totalMin: 90,
      summary: 'Mini auditoría real de tu casa o comercio familiar con 5 medidas ordenadas por payback.',
      steps: [
        { label: 'Inventariar cargas eléctricas y térmicas principales de la vivienda o comercio', durationMin: 30 },
        { label: 'Medir o estimar consumos en standby y potencia real de 3 artefactos críticos', durationMin: 30 },
        { label: 'Elaborar tabla con 5 mejoras concretas ordenadas de menor a mayor tiempo de retorno (payback)', durationMin: 30 },
      ],
    },
    selfCheckQuestions: [
      '¿Me da satisfacción encontrar desperdicio energético oculto y proponer soluciones concretas? (Es la salida laboral más estable ante cualquier ciclo económico.)',
    ],
    theoryDeepDive:
      'El kWh más limpio y económico es el que no se consume: en una red térmica fósil (ANDI Fig. 2) solo ~23% de la energía primaria llega a trabajo útil. Combina Uso Racional (hábitos 24 °C, apagar standby 8% y piloto de gas 24%) con Eficiencia Tecnológica (LED, motores IE3, variadores VFD, corrección cos φ con bancos Qc, análisis FLIR/VNA/luxómetro Ley 19.587 y evaluación VAN/TIR).',
    keyFormula: 'VAN = −I + Σ Q_n/(1+r)^n  |  Q_c = P·(tan φ₁ − tan φ₂)  |  0,532 kg CO₂/kWh',
    practicalExperiment:
      'Abrí el Laboratorio 6 (Auditorías EE y URE): simulá la cascada de pérdidas 100%→23%, el banco ABB de 108 kVAr, el ahorro hogar MINEM (1.147 kWh/año · 610 kg CO₂), el caso AVIARIA y rendí el examen.',
    labAnchor: 'ure-audit',
    prerequisites: ['instalaciones-termicas-eficientes', 'electrotecnia'],
    resources: [
      {
        label: 'Manual de Auditorías Energéticas y Evaluación Financiera (ANDI / BCIE / GIZ · 80 pp.)',
        detail: 'Referencia bibliográfica del Lab 6: cadena de pérdidas, instrumental (FLIR, VNA, luxómetro), LED, motores/VFD (TCO 95%), trafos, bancos FP y caso AVIARIA.',
      },
      {
        label: 'Uso Racional y Eficiente de la Energía — Material Docente (MINEM / FVSA / IAPG · 75 pp.)',
        detail: 'Referencia bibliográfica del Lab 6: matriz argentina 55% gas vs mundo, curvas SADI, piloto UNSAM 24%, etiqueta IRAM, cálculo 1.147 kWh/año y factor 0,532 kg CO₂/kWh.',
      },
      {
        label: 'Manuales de Auditoría Energética (IDAE)',
        detail: 'Metodología gratuita paso a paso para relevar viviendas, edificios e industrias.',
      },
      {
        label: 'Secretaría de Energía (PAEyEE) + CEPAL / BID',
        detail: 'Programas argentinos de eficiencia energética y casos de auditorías en pymes latinoamericanas.',
      },
    ],
  },
  {
    id: 'arquitectura-bioclimatica',
    code: '3.03',
    name: 'Arquitectura Bioclimática',
    year: 3,
    term: '1° Cuatrimestre',
    area: 'Tecnologías Renovables',
    summary: 'Diseño pasivo en clima árido (San Juan), galerías, masa térmica, nZEB y vivienda social bioclimática.',
    objectives:
      'Diseñar y evaluar el comportamiento térmico de edificios mediante estrategias pasivas adaptadas al clima.',
    units: [
      { title: '1. Clima, confort y zonas bioclimáticas', detail: 'San Juan como caso de estudio: calor seco extremo y gran amplitud térmica.' },
      { title: '2. Calefacción pasiva', detail: 'Orientación Norte (hemisferio sur), ganancia solar directa y masa térmica.' },
      { title: '3. Refrigeración pasiva', detail: 'Ventilación cruzada nocturna, aleros, enfriamiento evaporativo y chimeneas solares.' },
      { title: '4. Envolvente constructiva', detail: 'Comportamiento higrotérmico de muros, techos, carpinterías y vidriados.' },
      { title: '5. Cartas solares y simulación', detail: 'Herramientas gratuitas de análisis climático (Climate Consultant) y cartas solares.' },
      { title: '6. Edificios casi nulos (nZEB)', detail: 'Integración de demanda pasiva mínima con generación renovable in situ.' },
      { title: '7. Vivienda social bioclimática', detail: 'Intersección directa entre diseño pasivo accesible y desarrollo local.' },
    ],
    coreConcepts: [
      'La mejor energía es la que no se necesita: una vivienda bioclimática consume 60–80% menos energía climatizada antes de instalar paneles.',
      'En San Juan, las galerías, muros de alta inercia y ventilación nocturna unen tradición constructiva cuyana con física bioclimática pura.',
    ],
    trialActivity: {
      totalMin: 75,
      summary: 'Análisis climático de San Juan con Climate Consultant y 3 mejoras pasivas para tu vivienda.',
      steps: [
        { label: 'Cargar datos climáticos de San Juan en Climate Consultant (software gratuito) o carta solar', durationMin: 30 },
        { label: 'Comparar las estrategias pasivas recomendadas contra la orientación y aberturas actuales de tu casa', durationMin: 25 },
        { label: 'Proponer 3 mejoras pasivas de bajo costo (aleros, burletes, ventilación nocturna) y probar el Lab Bioclimático', durationMin: 20 },
      ],
    },
    selfCheckQuestions: [
      '¿El diseño de la vivienda y el hábitat me interesa tanto como los equipos? (Conecta directamente con vivienda social y desarrollo local.)',
    ],
    theoryDeepDive:
      'En zonas áridas con gran amplitud térmica como San Juan, orientar las ventanas principales al Norte con aleros calculados permite captar sol bajo invernal (≈ 35°) y bloquear el sol alto estival (≈ 82°), mientras muros masivos amortiguan el pico térmico.',
    keyFormula: 'L_alero = H_ventana / tan(α_verano)  |  Amortiguamiento térmico = ΔT_ext / ΔT_int',
    practicalExperiment:
      'Alterná entre Invierno y Verano en el simulador bioclimático (Lab 3) para comprobar cómo el alero Norte frena la radiación estival.',
    labAnchor: 'thermal',
    prerequisites: ['energia-solar-termica', 'instalaciones-termicas-eficientes'],
    resources: [
      {
        label: 'Acondicionamiento Térmico Natural — J. M. Evans (FADU-UBA)',
        detail: 'Obra de referencia en arquitectura bioclimática argentina y estudios en la región de Cuyo.',
      },
      {
        label: 'Climate Consultant (Software Gratuito)',
        detail: 'Herramienta de análisis psicrométrico y estrategias pasivas según archivo climático EPW.',
      },
    ],
  },
  {
    id: 'marco-juridico',
    code: '3.04',
    name: 'Marco Jurídico',
    year: 3,
    term: '1° Cuatrimestre',
    area: 'Gestión, Legal y Seguridad',
    summary: 'Leyes 26.190, 27.191 y 27.424 (Generación Distribuida), EPRE San Juan, derechos de agua y contratos PPA.',
    objectives:
      'Manejar el marco normativo energético argentino y provincial: comprender qué habilita o bloquea cada proyecto.',
    units: [
      { title: '1. Marco nacional renovable', detail: 'Ley 26.190, Ley 27.191 (metas obligatorias y MATER) y Ley 27.424 (Generación Distribuida).' },
      { title: '2. Reglamentación y resoluciones', detail: 'Normativa de Secretaría de Energía y procedimientos técnicos de CAMMESA.' },
      { title: '3. Marco provincial de San Juan', detail: 'Adhesiones locales, incentivos provinciales, EPRE y rol de EPSE.' },
      { title: '4. Distritos y ordenamiento territorial', detail: 'Regímenes de distritos renovables y restricciones de localización.' },
      { title: '5. Derechos de agua y uso del suelo', detail: 'Concesiones hídricas en Cuyo y servidumbres eléctricas.' },
      { title: '6. Trámites habilitantes', detail: 'Factibilidad ante distribuidora, permisos municipales y seguros.' },
      { title: '7. Contratos energéticos', detail: 'Contratos PPA entre privados, acuerdos de O&M y contratos de obra.' },
    ],
    coreConcepts: [
      'La Ley 27.424 habilita al usuario-generador a inyectar excedentes. El crédito es de facturación (precio de inyección), no un canje 1:1 de kWh.',
      'Sin habilitación normativa no hay proyecto conectable: el técnico que domina los trámites ante EPRE y la distribuidora es insustituible.',
    ],
    trialActivity: {
      totalMin: 60,
      summary: 'Mapa de los 7 pasos y actores para habilitar un sistema FV de 5 kW bajo Ley 27.424.',
      steps: [
        { label: 'Consultar el texto actualizado de la Ley 27.424 en InfoLEG y la reglamentación EPRE San Juan', durationMin: 30 },
        { label: 'Trazar los 7 pasos de conexión indicando qué hace usuario, instalador matriculado, distribuidora y municipio', durationMin: 30 },
      ],
    },
    selfCheckQuestions: [
      '¿Tolero la lectura normativa entendiendo que dominar trámites desbloquea proyectos y diferencia mi honorario?',
    ],
    theoryDeepDive:
      'Regula metas obligatorias de cobertura renovable para grandes usuarios (>300 kW), beneficios fiscales, contratos PPA y el derecho de los usuarios-generadores a inyectar energía distribuida.',
    practicalExperiment:
      'Contrastá los requisitos de conexión de un usuario-generador residencial (<10 kW) frente a un gran usuario bajo Ley 27.191.',
    labAnchor: 'legal',
    prerequisites: ['tecnologia-ambiente-sociedad'],
    resources: [
      {
        label: 'InfoLEG — Leyes 26.190, 27.191 y 27.424',
        detail: 'Textos legales oficiales gratuitos y actualizados de la República Argentina.',
        url: 'https://servicios.infoleg.gob.ar',
      },
      {
        label: 'EPRE San Juan + pv magazine Latinoamérica',
        detail: 'Reglamentación provincial eléctrica y análisis regulatorio actualizado del sector.',
        url: 'https://www.pv-magazine-latam.com',
      },
    ],
  },
  {
    id: 'etica-deontologia',
    code: '3.05',
    name: 'Ética y Deontología Profesional',
    year: 3,
    term: '1° Cuatrimestre',
    area: 'Gestión, Legal y Seguridad',
    summary: 'Responsabilidad técnica frente a riesgos mortales, integridad en presupuestos, garantías y clientes vulnerables.',
    objectives:
      'Ejercer la responsabilidad técnica, social y ambiental con integridad en presupuestos, obras y negocios.',
    units: [
      { title: '1. Ética y seguridad de terceros', detail: 'Responsabilidad civil y penal ante fallas eléctricas o mecánicas.' },
      { title: '2. Honestidad en presupuestos y mediciones', detail: 'Prohibición de sobredimensionamientos falsos o promesas de ahorro irreales.' },
      { title: '3. Impacto ambiental y social', detail: 'Responsabilidad sobre residuos, huella ecológica y territorio.' },
      { title: '4. Protección a clientes vulnerables', detail: 'Una instalación mal ejecutada puede ser letal: la ética es seguridad literal.' },
      { title: '5. Conflictos de interés y garantías', detail: 'Transparencia en subcontratación, comisiones y respaldo post-venta.' },
    ],
    coreConcepts: [
      'En electricidad y altura, "ahorrar" quitando protecciones o puesta a tierra pone vidas en peligro: jamás se negocia la norma mínima.',
      'La integridad técnica frente a presupuestos inflados o garantías ficticias construye reputación duradera.',
    ],
    trialActivity: {
      totalMin: 30,
      summary: 'Dictamen profesional escrito frente a un pedido comercial inseguro.',
      steps: [
        { label: 'Analizar el caso: "un cliente pide abaratar omitiendo la puesta a tierra y jabalina" y redactar tu rechazo fundamentado técnico-legal', durationMin: 30 },
      ],
    },
    selfCheckQuestions: [
      'Al leer el caso del cliente que pide quitar la puesta a tierra: ¿me genera indignación profesional? Esa reacción es criterio ético.',
    ],
    theoryDeepDive:
      'Materia formativa transversal que define el estándar de ejercicio matriculado: responsabilidad frente a terceros, honestidad al recomendar primero eficiencia antes que vender equipos sobredimensionados y rigor en cada firma habilitante.',
    practicalExperiment:
      'Evaluá el dilema ético entre proponer un banco de baterías sobredimensionado vs recomendar primero medidas de eficiencia con payback de 12 meses.',
    prerequisites: ['habilidades-socioemocionales'],
    resources: [
      {
        label: 'Códigos de Ética Profesional (COPIME / Colegios Técnicos)',
        detail: 'Estándares de responsabilidad profesional y análisis de accidentes eléctricos reales.',
      },
    ],
  },
  {
    id: 'ingles-tecnico',
    code: '3.06',
    name: 'Inglés Técnico',
    year: 3,
    term: '1° Cuatrimestre',
    area: 'Gestión, Legal y Seguridad',
    summary: 'Datasheets reales en inglés, manuales SCADA/PVsyst, correos técnicos y acceso al 80% de cursos avanzados.',
    objectives:
      'Leer y comunicar en inglés técnico-energético para interpretar datasheets, manuales de equipos, software y certificaciones.',
    units: [
      { title: '1. Vocabulario técnico core', detail: 'Power, load, wiring, fault, derating, warranty, yield, string sizing.' },
      { title: '2. Lectura de datasheets FV', detail: 'Parámetros STC/NMOT, coeficientes térmicos y curvas de eficiencia.' },
      { title: '3. Manuales y software SCADA/PVsyst', detail: 'Navegación de alertas de inversores, logs y parámetros de configuración.' },
      { title: '4. Comunicación técnica escrita', detail: 'Consultas de soporte RMA y emails profesionales a fabricantes.' },
      { title: '5. Cursos y certificaciones globales', detail: 'Acceso directo a documentación IEC, IRENA, edX y fabricantes.' },
    ],
    coreConcepts: [
      'El 90% de las hojas de datos de inversores/módulos y el 80% de los cursos avanzados están en inglés: tu techo técnico crece con tu comprensión lectora.',
      'Aprender términos clave (Voc, Isc, MPPT Voltage Range, IP65, Derating) desbloquea cualquier manual profesional.',
    ],
    trialActivity: {
      totalMin: 45,
      summary: 'Lectura directa de una datasheet en inglés del panel elegido para tu vivienda.',
      steps: [
        { label: 'Abrir la datasheet oficial en inglés de un módulo 550 W y extraer eficiencia, coef. de temperatura (%/°C), garantías y dimensiones', durationMin: 30 },
        { label: 'Completar 15 minutos de práctica de vocabulario técnico energético en español–inglés', durationMin: 15 },
      ],
    },
    selfCheckQuestions: [
      '¿Estoy dispuesto a sostener práctica semanal de inglés técnico durante 3 años para no depender de traducciones?',
    ],
    theoryDeepDive:
      'La mayoría de las hojas de datos (Fronius, Canadian Solar, Huawei, Victron) y alertas de falla están en inglés. Usar pv magazine Latinoamérica en español junto a pv magazine global es un puente directo de entrenamiento.',
    practicalExperiment:
      'Extraé de una ficha técnica real en inglés los valores STC vs NOCT/NMOT y verificá el coeficiente térmico γ en el Simulador FV.',
    labAnchor: 'pv',
    prerequisites: ['alfabetizacion-academica'],
    resources: [
      {
        label: 'Datasheets oficiales (Canadian Solar / Huawei / Fronius)',
        detail: 'Lectura directa de parámetros eléctricos, curvas I-V y garantías de producto/potencia.',
      },
      {
        label: 'pv magazine (Latinoamérica + Global) + Glosarios Técnicos',
        detail: 'Comparación bilingüe de noticias del sector y práctica diaria de 15 min (Duolingo / PDFs).',
        url: 'https://www.pv-magazine-latam.com',
      },
    ],
  },
  {
    id: 'seguridad-salud-ambiente',
    code: '3.07',
    name: 'Gestión de Seguridad, Salud Ocupacional y Medio Ambiente',
    year: 3,
    term: '2° Cuatrimestre',
    area: 'Gestión, Legal y Seguridad',
    summary: 'ISO 45001/14001, Ley 19.587/24.557, arco eléctrico CC, trabajo en altura, matriz IPER y reciclado de paneles.',
    objectives:
      'Trabajar y dirigir obras con seguridad certificable: ISO 45001, ISO 14001 y normativa argentina (Leyes 19.587 y 24.557).',
    units: [
      { title: '1. Seguridad e Higiene en Argentina', detail: 'Ley 19.587, Decreto 351/79, Ley 24.557 (ART) y responsabilidades de obra.' },
      { title: '2. Riesgos eléctricos específicos', detail: 'Contacto directo/indirecto, arco eléctrico en CC de alta tensión e inducción.' },
      { title: '3. Trabajo en altura', detail: 'Cubiertas, torres anemométricas, líneas de vida, puntos de anclaje y EPP.' },
      { title: '4. Matriz IPER', detail: 'Identificación de peligros, evaluación de severidad/probabilidad y controles.' },
      { title: '5. Sistemas ISO 45001 e ISO 14001', detail: 'Gestión integrada de salud ocupacional y desempeño ambiental.' },
      { title: '6. Gestión de residuos renovables', detail: 'Fin de vida útil de paneles solares, baterías de litio/plomo y aceites.' },
      { title: '7. Emergencias y primeros auxilios', detail: 'Planes de evacuación en altura y rescate ante shock eléctrico.' },
    ],
    coreConcepts: [
      'Un técnico sin capacitación certificada en altura y riesgo eléctrico no ingresa a parques solares ni obras formales.',
      'El reciclado y disposición de paneles jubilados y baterías BESS es una obligación legal y un nicho de negocio emergente.',
    ],
    trialActivity: {
      totalMin: 60,
      summary: 'Construir la matriz IPER real para instalar el sistema FV en el techo de tu casa.',
      steps: [
        { label: 'Listar los 6 principales peligros (caída de cubierta, arco CC, herramientas, radiación térmica) con probabilidad y severidad', durationMin: 35 },
        { label: 'Definir EPP y controles LOTO y contrastar contra una checklist profesional de instalador', durationMin: 25 },
      ],
    },
    selfCheckQuestions: [
      '¿Me tomo la seguridad y los procedimientos LOTO como regla innegociable o como mero trámite burocrático?',
    ],
    theoryDeepDive:
      'En instalaciones fotovoltaicas conviven trabajo en altura y corriente continua en alta tensión (que no cruza por cero y sostiene arcos). Dominar matrices IPER, LOTO y normativa SRT abre la puerta a contratos en grandes parques.',
    practicalExperiment:
      'Diseñá la secuencia de 5 pasos de desconexión segura (LOTO) para intervenir un inversor string sin riesgo de arco CC.',
    labAnchor: 'safety',
    prerequisites: ['instalaciones-electricas', 'practica-profesionalizante-2'],
    resources: [
      {
        label: 'Capacitaciones SRT / ART + Resúmenes ISO 45001 / 14001',
        detail: 'Cursos y guías gratuitas oficiales de prevención eléctrica y trabajo en altura.',
      },
      {
        label: 'Guías de Seguridad FV (IRENA)',
        detail: 'Protocolos internacionales para montaje, operación y gestión de residuos fotovoltaicos.',
        url: 'https://www.irena.org',
      },
    ],
  },
  {
    id: 'inmotica-domotica',
    code: '3.08',
    name: 'Inmótica y Domótica',
    year: 3,
    term: 'Anual',
    area: 'Electricidad y Control',
    summary: 'Sensores, KNX/Modbus/Matter, gestión inteligente FV+BESS+VE, ESP32 y Home Assistant open source.',
    objectives:
      'Automatizar viviendas y edificios integrando sensores, protocolos IoT, control de cargas y energías renovables.',
    units: [
      { title: '1. Fundamentos de automatización', detail: 'Sensores, actuadores y lazos de control cerrado.' },
      { title: '2. Protocolos y estándares', detail: 'KNX, Modbus (inversores), Zigbee, WiFi y estándar Matter.' },
      { title: '3. Domótica residencial', detail: 'Iluminación, climatización eficiente, seguridad y medición inteligente.' },
      { title: '4. Inmótica en edificios (BMS)', detail: 'Gestión centralizada de cargas, horarios y demanda máxima.' },
      { title: '5. Integración FV, BESS y VE', detail: 'Cargadores de vehículos eléctricos y derivación automática de excedentes.' },
      { title: '6. Programación aplicada', detail: 'Microcontroladores Arduino/ESP32, lógicas condicionales y Home Assistant.' },
      { title: '7. Proyecto integrador inteligente', detail: 'Automatización completa de una vivienda con generación solar.' },
    ],
    coreConcepts: [
      'El autoconsumo FV se multiplica con control automático: la energía que no se consume ni se guarda se pierde o vende barata.',
      'Home Assistant es gratuito y open source: funciona como tu laboratorio completo de domótica e integración energética.',
    ],
    trialActivity: {
      totalMin: 120,
      summary: 'Dashboard energético con 3 entidades simuladas y regla de automatización en Home Assistant.',
      steps: [
        { label: 'Explorar la demo online oficial de Home Assistant o instalarlo en prueba local', durationMin: 40 },
        { label: 'Armar un tablero con 3 entidades (temperatura ambiente, consumo hogar, producción FV)', durationMin: 40 },
        { label: 'Configurar 1 regla automática: activar carga térmica o bomba cuando Excedente FV > 1.500 W', durationMin: 40 },
      ],
    },
    selfCheckQuestions: [
      '¿Me divierte la integración digital/IoT aplicada a optimizar energía? (Crea una línea de negocio diferencial: domótica + solar.)',
    ],
    theoryDeepDive:
      'Conecta inversores Modbus, medidores inteligentes y cargas diferibles (termotanques eléctricos, bombas de riego/pileta, cargadores VE) para maximizar la tasa de autoconsumo en tiempo real.',
    practicalExperiment:
      'Simulá en el laboratorio de inmótica cómo desplazar cargas hacia las horas solares reduce el vertimiento.',
    labAnchor: 'domotics',
    prerequisites: ['instalaciones-electricas', 'informatica-aplicada'],
    resources: [
      {
        label: 'Home Assistant — Documentación Oficial y Demo Online',
        detail: 'Plataforma open source líder mundial con enorme comunidad hispana y tutoriales ESP32.',
        url: 'https://www.home-assistant.io',
      },
      {
        label: 'Guías Básicas KNX y ESP32/Arduino',
        detail: 'Material introductorio gratuito para control de relés, sensores y lectura Modbus.',
      },
    ],
  },
  {
    id: 'emprendedorismo',
    code: '3.09',
    name: 'Emprendedorismo',
    year: 3,
    term: '2° Cuatrimestre',
    area: 'Gestión, Legal y Seguridad',
    summary: 'Nichos renovables, Business Model Canvas, monotributo/costos, financiamiento SEPYMYP, cooperativas y ventas.',
    objectives:
      'Convertir la capacidad técnica en modelo de negocio viable: servicios, clientes, estructura legal y financiamiento.',
    units: [
      { title: '1. Nichos de oportunidad', detail: 'FV residencial, eficiencia pymes, domótica, biodigestores rurales y auditorías.' },
      { title: '2. Modelo de negocio (Canvas)', detail: 'Propuesta de valor, segmentos de clientes, canales y fuentes de ingreso.' },
      { title: '3. Formalización tributaria', detail: 'Formas jurídicas, monotributo técnico, facturación y seguros.' },
      { title: '4. Estructura de precios', detail: 'Costos reales, margen sostenible y fijación por valor percibido.' },
      { title: '5. Financiamiento y fomento', detail: 'Programas públicos (SEPYMYP, líneas de San Juan), microcréditos e inversores.' },
      { title: '6. Marketing técnico', detail: 'Portafolio de obras, testimonios, presencia digital y certificaciones.' },
      { title: '7. Asociatividad y cooperativas', detail: 'Agrupaciones de instaladores y consorcios de servicios energéticos.' },
    ],
    coreConcepts: [
      'Un técnico con cartera ordenada y servicios recurrentes (auditoría + O&M + instalación) multiplica por 3–5× el ingreso de un empleado raso.',
      'Tu red previa en desarrollo local constituye un canal comercial directo que casi ningún egresado técnico posee al comenzar.',
    ],
    trialActivity: {
      totalMin: 90,
      summary: 'Borrador de Business Model Canvas para tu emprendimiento energético en tu red local.',
      steps: [
        { label: 'Definir propuesta de valor y 3 servicios empaquetados (ej: auditoría express, ACS solar, kit FV)', durationMin: 30 },
        { label: 'Calcular costos, margen y precio orientativo para cada servicio', durationMin: 30 },
        { label: 'Listar tus primeros 5 clientes potenciales reales (pymes, cooperativas o instituciones cercanas)', durationMin: 30 },
      ],
    },
    selfCheckQuestions: [
      '¿Ya logro visualizar servicios concretos y clientes reales? Entonces la carrera es también tu plataforma de negocio propia.',
    ],
    theoryDeepDive:
      'Transforma la capacidad técnica en servicios sostenibles: instalación residencial, mantenimiento de flotas solares, auditorías en pymes o proyectos de eficiencia energética comunitaria articulados con economías locales.',
    practicalExperiment:
      'Costeá un servicio llave en mano de 3 kWp residencial integrando materiales, protecciones, gestión Ley 27.424 y margen técnico.',
    labAnchor: 'pv',
    prerequisites: ['gestion-de-proyectos', 'marco-juridico'],
    resources: [
      {
        label: 'Programas de Emprendedores San Juan + Herramientas Canvas',
        detail: 'Plantillas gratuitas de modelo de negocio y líneas provinciales/nacionales de crédito.',
      },
      {
        label: 'Casos de Instaladores FV → Pymes ESCO',
        detail: 'Entrevistas en medios del sector sobre escalamiento de servicios energéticos en Argentina.',
      },
    ],
  },
  {
    id: 'practica-profesionalizante-3',
    code: '3.10',
    name: 'Práctica Profesionalizante III',
    year: 3,
    term: 'Anual',
    area: 'Práctica Profesionalizante',
    summary: 'Proyecto final integrador completo y defensa ante tribunal con inserción real en empresa o comunidad.',
    objectives:
      'Desarrollar el proyecto final integrador de ciclo completo con inserción real y defensa ante mesa profesional.',
    units: [
      { title: '1. Diagnóstico y diseño integral', detail: 'Relevamiento completo, ingeniería, planos, marco legal e impacto ambiental.' },
      { title: '2. Ejecución o auditoría real', detail: 'Implementación supervisada de FV, auditoría institucional, bioclimática o eficiencia comunitaria.' },
      { title: '3. Defensa ante tribunal', detail: 'Presentación técnica, económica y de cierre profesional frente a mesa evaluadora.' },
    ],
    coreConcepts: [
      'Síntesis real de los 3 años: herramientas cuantitativas (1°), tecnologías específicas (2°) y gestión/ley/negocio (3°).',
      'La experiencia previa gestionando actores comunitarios brinda una ventaja estructural que a un egresado sin experiencia le toma años adquirir.',
    ],
    trialActivity: {
      totalMin: 45,
      summary: 'Boceto de 3 ideas de Proyecto Final con impacto social real en tu territorio.',
      steps: [
        { label: 'Formular 3 ideas concretas (escuela rural, cooperativa o centro comunitario con FV/bioclimática/eficiencia)', durationMin: 25 },
        { label: 'Elegir la que más te entusiasme y anotar alcance, actores y entregable esperado como futuro caso de éxito', durationMin: 20 },
      ],
    },
    selfCheckQuestions: [
      '¿Al pensar en estas 3 ideas de proyecto final alguna me entusiasma lo suficiente como para proyectarme defendiéndola ante el tribunal?',
    ],
    theoryDeepDive:
      'Cierra la tecnicatura uniendo diagnóstico del recurso, ingeniería básica, planos, evaluación económica, marco regulatorio, seguridad y gestión territorial en un caso real defendible profesionalmente.',
    practicalExperiment:
      'Integrá un caso de cierre combinando auditoría de eficiencia (URE) + sistema FV dimensionado + automatización de cargas (Inmótica).',
    labAnchor: 'practicum',
    prerequisites: ['practica-profesionalizante-2', 'gestion-centrales-renovables'],
    resources: [
      {
        label: 'Convenios y Vinculación Productiva San Juan',
        detail: 'Articulación con parques solares, EPSE, empresas instaladoras y organizaciones locales.',
      },
    ],
  },
];

export interface DayPlanItem {
  day: number;
  dateLabel: string;
  title: string;
  focus: string;
  duration: string;
  tasks: string[];
  deliverable: string;
  recommendedLab?: LabAnchor;
}

export const SEVEN_DAY_PLAN: DayPlanItem[] = [
  {
    day: 1,
    dateLabel: 'Mié 3/12',
    title: 'Ficha, inscripción y diagnóstico base',
    focus: 'Verificar requisitos y medir punto de partida en álgebra',
    duration: '1,5 h',
    tasks: [
      'Verificar requisitos y turno de inscripción en el sitio del Ministerio de Educación de San Juan (CENT 18).',
      'Completar el Mini Test Diagnóstico de Álgebra y Unidades (20 min, sin miedo al resultado: sirve para calibrar el arranque).',
    ],
    deliverable: 'Puntaje diagnóstico registrado y fecha de turno verificada.',
  },
  {
    day: 2,
    dateLabel: 'Jue 4/12',
    title: 'Electrotecnia experimental',
    focus: 'Tensión, corriente, Ley de Ohm y potencia eléctrica',
    duration: '1,5 h',
    tasks: [
      'Ver 2 videos introductorios de The Engineering Mindset sobre tensión, corriente y Ley de Ohm.',
      'Resolver los 5 ejercicios prácticos en el Laboratorio de Electrotecnia y observar el disparo de protecciones.',
    ],
    deliverable: 'Evaluar honestamente: ¿te aburriste o te ganó la curiosidad?',
    recommendedLab: 'ohm',
  },
  {
    day: 3,
    dateLabel: 'Vie 5/12',
    title: 'Panorama de energías renovables',
    focus: 'Visión sistémica de fuentes y transición energética',
    duration: '1,5 h',
    tasks: [
      'Explorar el primer módulo de edX TU Delft "Sustainable Energy: Design a Renewable Future".',
      'Revisar datos de generación de CAMMESA y anotar qué tecnología te atrajo más.',
    ],
    deliverable: 'Ranking personal de interés entre Solar, Eólica, Biomasa y Minihidráulica.',
    recommendedLab: 'wind-hydro',
  },
  {
    day: 4,
    dateLabel: 'Sáb 6/12',
    title: 'Solar Fotovoltaica (Corazón en San Juan)',
    focus: 'Curva I-V, efecto de temperatura y dimensionado real',
    duration: '2,0 h',
    tasks: [
      'Leer 3 secciones iniciales de pveducation.org sobre radiación y celdas solares.',
      'Actividad estrella: usar el Dimensionador FV para calcular paneles, inversor y ahorro anual para tu propia vivienda.',
    ],
    deliverable: 'Sistema FV residencial dimensionado en kWp y cantidad de paneles.',
    recommendedLab: 'pv',
  },
  {
    day: 5,
    dateLabel: 'Dom 7/12',
    title: 'Solar térmica y eficiencia energética',
    focus: 'Calor útil, ACS y reducción de consumo doméstico',
    duration: '1,5 h',
    tasks: [
      'Leer capítulos 1 a 3 de la Guía IDAE de Energía Solar Térmica.',
      'Calcular el consumo mensual del hogar y definir 3 medidas concretas de ahorro en el Lab Térmico/Bioclimático.',
    ],
    deliverable: 'Lista de 3 medidas de eficiencia con impacto estimado.',
    recommendedLab: 'thermal',
  },
  {
    day: 6,
    dateLabel: 'Lun 8/12',
    title: 'Eólica, minihidráulica y marco legal',
    focus: 'Curva cúbica de viento, canales de riego y Ley 27.191',
    duration: '1,5 h',
    tasks: [
      'Completar un módulo breve de edX DTU "Wind Energy" y probar el Límite de Betz en el simulador.',
      'Leer el resumen de la Ley 27.191 (qué obliga a grandes usuarios y qué incentivos otorga) y probar el despacho BESS.',
    ],
    deliverable: 'Comprensión básica de cómo se regula e inyecta energía en Argentina.',
    recommendedLab: 'bess',
  },
  {
    day: 7,
    dateLabel: 'Mar 9/12',
    title: 'Visita al C.E.N.T. 18 y decisión final',
    focus: 'Validación presencial/telefónica y Matriz Ponderada',
    duration: '2,0 h',
    tasks: [
      'Llamar o visitar el C.E.N.T. 18 (sede y anexo) con la guía de 6 preguntas clave.',
      'Completar la Matriz de Decisión Ponderada con evidencia real de toda la semana y tomar la decisión.',
    ],
    deliverable: 'Veredicto definitivo fundamentado para el ciclo 2027.',
  },
];

export interface DiagnosticQuestion {
  id: string;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'q1',
    topic: 'Unidades y Potencia',
    prompt:
      'Si un panel solar entrega 500 W de potencia constante durante 4 horas al mediodía, ¿cuánta energía generó?',
    options: ['125 Wh', '2.000 Wh (2 kWh)', '504 Wh', '20 kWh'],
    correctIndex: 1,
    explanation:
      'Energía = Potencia × Tiempo. 500 W × 4 h = 2.000 Wh = 2 kWh. Esta distinción entre W y Wh es la base de Física Aplicada.',
  },
  {
    id: 'q2',
    topic: 'Álgebra lineal',
    prompt:
      'Necesitás generar 3.300 Wp con módulos de 550 Wp cada uno. Despejando N · 550 = 3.300, ¿cuántos módulos requerís?',
    options: ['5 módulos', '6 módulos', '7 módulos', '12 módulos'],
    correctIndex: 1,
    explanation: '3.300 / 550 = 6 módulos exactos. En campo se verifica además la tensión del string.',
  },
  {
    id: 'q3',
    topic: 'Ley de Ohm',
    prompt:
      'Conectás una carga resistiva de 20 Ω a un banco de baterías de 48 V CC. ¿Qué corriente circula por el cable?',
    options: ['2,4 A', '960 A', '0,41 A', '28 A'],
    correctIndex: 0,
    explanation: 'Por Ley de Ohm, I = V / R = 48 V / 20 Ω = 2,4 A.',
  },
  {
    id: 'q4',
    topic: 'Porcentajes y rendimiento',
    prompt:
      'Una instalación teórica produciría 400 kWh/mes, pero por temperatura y pérdidas de cableado su Performance Ratio es 80%. ¿Cuánto entrega realmente?',
    options: ['360 kWh', '320 kWh', '480 kWh', '300 kWh'],
    correctIndex: 1,
    explanation: '400 kWh × 0,80 = 320 kWh/mes reales.',
  },
  {
    id: 'q5',
    topic: 'Trigonometría básica',
    prompt:
      'En San Juan (latitud ~31,5° S), ¿hacia qué punto cardinal se orientan los paneles fijos para maximizar la captación anual?',
    options: ['Sur', 'Oeste', 'Norte', 'Este'],
    correctIndex: 2,
    explanation:
      'En todo el hemisferio sur el sol transita por el cuadrante norte; por eso la orientación óptima anual apunta al Norte verdadero.',
  },
];

export const CENT18_QUESTIONS: string[] = [
  '¿Horarios de cursada? (¿Nocturno/vespertino, compatible con trabajar?)',
  '¿Cuál es el régimen de correlatividades exacto? ¿Se pueden adelantar o atrasar materias?',
  '¿Dónde se cursa: sede central o anexo? ¿Cómo es la PPI/PP II/PP III: el instituto consigue la práctica o depende del alumno?',
  '¿Tienen convenios con parques solares, EPSE, empresas instaladoras o la fábrica de paneles de Pocito?',
  '¿Cuál es la retención/egresados de las cohortes anteriores?',
  '¿Hay curso de ingreso o examen? ¿Qué nivel de matemática esperan?',
];

export interface MonthlySolarPoint {
  month: string;
  sanJuanHsp: number; // kWh/m2/day
  pampaHumedaHsp: number;
}

export const SAN_JUAN_SOLAR_PROFILE: MonthlySolarPoint[] = [
  { month: 'Ene', sanJuanHsp: 7.4, pampaHumedaHsp: 6.1 },
  { month: 'Feb', sanJuanHsp: 6.8, pampaHumedaHsp: 5.4 },
  { month: 'Mar', sanJuanHsp: 5.9, pampaHumedaHsp: 4.5 },
  { month: 'Abr', sanJuanHsp: 4.7, pampaHumedaHsp: 3.4 },
  { month: 'May', sanJuanHsp: 3.8, pampaHumedaHsp: 2.5 },
  { month: 'Jun', sanJuanHsp: 3.3, pampaHumedaHsp: 2.1 },
  { month: 'Jul', sanJuanHsp: 3.6, pampaHumedaHsp: 2.3 },
  { month: 'Ago', sanJuanHsp: 4.6, pampaHumedaHsp: 3.1 },
  { month: 'Sep', sanJuanHsp: 5.6, pampaHumedaHsp: 4.1 },
  { month: 'Oct', sanJuanHsp: 6.6, pampaHumedaHsp: 5.0 },
  { month: 'Nov', sanJuanHsp: 7.3, pampaHumedaHsp: 5.8 },
  { month: 'Dic', sanJuanHsp: 7.6, pampaHumedaHsp: 6.2 },
];

export interface TechComparisonRow {
  technology: string;
  capacityFactorPct: string;
  cuyoPotential: string;
  yearStudied: string;
  typicalScale: string;
  strengthNote: string;
}

export const TECH_COMPARISON: TechComparisonRow[] = [
  {
    technology: 'Solar Fotovoltaica',
    capacityFactorPct: '24% – 31%',
    cuyoPotential: 'Muy alto (hasta 5,8 HSP promedio anual)',
    yearStudied: '2° Año',
    typicalScale: '3 kWp residencial a 45+ MW Caucete',
    strengthNote: 'Mayor demanda laboral inmediata en San Juan y BESS.',
  },
  {
    technology: 'Solar Térmica',
    capacityFactorPct: '65% – 78% eficiencia térmica',
    cuyoPotential: 'Muy alto (>300 días despejados/año)',
    yearStudied: '1° Año',
    typicalScale: '150–300 L domésticos / procesos pymes',
    strengthNote: 'Retorno rápido reemplazando gas envasado o termos eléctricos.',
  },
  {
    technology: 'Minihidráulica',
    capacityFactorPct: '50% – 75%',
    cuyoPotential: 'Medio-Alto (red de canales de riego)',
    yearStudied: '2° Año',
    typicalScale: '50 kW – 5 MW de pasada',
    strengthNote: 'Generación continua 24 h cuando hay caudal de deshielo.',
  },
  {
    technology: 'Eólica',
    capacityFactorPct: '35% – 52%',
    cuyoPotential: 'Localizado (valles andinos / Patagonia líder)',
    yearStudied: '2° Año',
    typicalScale: '5 kW aislada a parques multimegawatt',
    strengthNote: 'Complementa el perfil solar generando durante noches ventosas.',
  },
  {
    technology: 'Biomasa y Biogás',
    capacityFactorPct: '60% – 85% (despachable)',
    cuyoPotential: 'Medio (residuos vitivinícolas, olivícolas, poda)',
    yearStudied: '2° Año',
    typicalScale: 'Biodigestores rurales / calderas',
    strengthNote: 'Valoriza residuos agroindustriales locales y genera biofertilizante.',
  },
];

export const OFFICIAL_SOURCES: ResourceLink[] = [
  {
    label: 'Cartilla de ingreso 2026 de la Tecnicatura (IFDC 6M Perico, plan homólogo)',
    detail: 'Perfil del egresado y bases de nivelación.',
    url: 'https://ifdc6m-juj.infd.edu.ar/sitio/wp-content/uploads/2025/12/Cartilla-2026-T.S-EN-GESTION-DE-ENERGIAS-RENOVABLES.pdf',
  },
  {
    label: 'Ficha de la carrera en C.E.N.T. 18 (rumboi / INET, verificado 10/2026)',
    detail: 'Datos institucionales oficiales de la oferta educativa.',
    url: 'https://www.rumboi.com/carreras/tecnicatura-superior-en-energias-renovables/cent-18',
  },
  {
    label: 'Inscripciones abiertas 2027 C.E.N.T. 18 (Código Docente)',
    detail: 'Anuncio de apertura e indicaciones de preinscripción.',
    url: 'https://codigodocente.com.ar/2026/10/28/tecnicatura-energias-renovables-cent-18-inscripciones-2027/',
  },
  {
    label: 'Energías renovables: la carrera del futuro gratis en San Juan (Diario La Provincia SJ)',
    detail: 'Contexto educativo provincial.',
    url: 'https://www.diariolaprovinciasj.com/educacion/energias-renovables-la-carrera-del-futuro-que-puede-estudiarse-gratis-en-san-juan-260070/',
  },
  {
    label: 'Diseño curricular de referencia de la carrera (ISP 22)',
    detail: 'Estructura completa de correlatividades y contenidos mínimos.',
    url: 'https://isp22-sfe.infd.edu.ar/sitio/wp-content/uploads/2020/03/Dise%C3%B1o-Energias-Renovables-disenio.pdf',
  },
  {
    label: 'Ofertas de empleo FV y BESS en Argentina (pv magazine Latinoamérica)',
    detail: 'Demanda activa de perfiles técnicos en 360Energy, MSU, Sigenergy.',
    url: 'https://www.pv-magazine-latam.com/2026/11/11/ofertas-de-empleo-en-el-sector-fotovoltaico-y-de-almacenamiento-en-argentina/',
  },
  {
    label: 'Parque Solar Caucete, 45 MW, San Juan (SondeAR)',
    detail: 'Infraestructura solar estratégica en la provincia.',
    url: 'https://www.sonde.ar/article/san-juan-avanza-en-la-adopcion-de-energias-renovables-con-nuevo-parque-solar-en-caucete',
  },
  {
    label: 'Fábrica de paneles en Pocito y horizonte laboral (Tiempo de San Juan)',
    detail: 'Selección de personal EPSE y cadena de valor solar local.',
    url: 'https://www.tiempodesanjuan.com/economia/en-san-juan-cual-es-el-horizonte-laboral-la-nueva-fabrica-paneles-pocito-n418336',
  },
  {
    label: 'pveducation.org — Curso interactivo de fotovoltaica',
    detail: 'Referencia internacional interactiva de celdas, módulos y radiación.',
    url: 'https://www.pveducation.org',
  },
  {
    label: 'Khan Academy en español',
    detail: 'Base gratuita en álgebra, trigonometría, física y química.',
    url: 'https://es.khanacademy.org',
  },
  {
    label: 'Conceptos Básicos de Electrotecnia — Dr. Ing. Hernán E. Tacca (FIUBA / UBA, 2020)',
    detail: 'Edición digital de acceso público de la cátedra LABCATYP (236 pp. PDF) que fundamenta todos los simuladores de Electrotecnia.',
    url: 'https://campusgrado.fi.uba.ar/pluginfile.php/134516/mod_folder/content/0/Conceptos%20B%C3%A1sicos%20de%20Electrotecnia_Tacca.pdf',
  },
  {
    label: 'Energías Renovables: Solar Fotovoltaica — Manual Completo Edita (154 pp.)',
    detail: 'Referencia bibliográfica de Lab 2 y materias de 2°/3° Año: radiación, dimensionado aislado/híbrido, estructuras, O&M y calidad ISO 9000.',
  },
  {
    label: 'Energía Eólica: Manuales de Capacitación — BUN-CA / PNUD / FOCER (48 pp.)',
    detail: 'Referencia bibliográfica de Lab 4: física del viento, bombeo mecánico vs eléctrico, LCOE 1980–2000, huella hídrica/territorial y factor de capacidad.',
  },
  {
    label: 'Generadores Eólicos: Guía de Divulgación — INTI / MINCYT Argentina (28 pp.)',
    detail: 'Referencia bibliográfica de Lab 4: 9 subsistemas + dump load, hogar 5.020 Wh/d, curva Rayleigh Cutral Có, turbulencia 2H×20H y 15 fabricantes nacionales.',
  },
  {
    label: 'Manual de Auditorías Energéticas y Evaluación Financiera — ANDI / BCIE / GIZ (80 pp.)',
    detail: 'Referencia bibliográfica de Lab 6: pérdidas 100%→23%, termografía FLIR / VNA / luxómetro, motores (TCO 95%), VFD, banco capacitores ABB, VAN/TIR y caso AVIARIA.',
  },
  {
    label: 'Uso Racional y Eficiente de la Energía — MINEM / Vida Silvestre / IAPG Argentina (75 pp.)',
    detail: 'Referencia bibliográfica de Lab 6: matriz primaria 55% gas, curvas SADI invierno/verano, piloto 24% UNSAM, etiquetas IRAM y ahorros 1.147 kWh/año · 610 kg CO₂.',
  },
  {
    label: 'Manual de Normas IRAM de Dibujo Tecnológico — Edición XXXI (2009, 373 pp.)',
    detail: 'Referencia normativa de Lab 7 (Materia 2.01): 4501-1/-2, serie 4502-20 a -50, 4503, 4504:2006, 4505, 4508:2008, 4513, 4515, 4517, 4518, 4520, 4540-2, 4550, 4575 y 4576.',
  },
  {
    label: 'Normas IRAM para Dibujo Técnico — Edición XXVII (146 pp.)',
    detail: 'Referencia histórica de Lab 7: 4502 A–H, 4507, 4509, 4522-2, 4523, 4534, 4535 y 4536 soldadura.',
  },
];

export interface Year1SignalRow {
  signal: string;
  meaning: string;
  tone: 'positive' | 'caution';
}

export const YEAR1_SYNTHESIS_SIGNALS: Year1SignalRow[] = [
  {
    signal: 'Disfrutaste calcular el sistema de tu casa (Matemática, Física, Térmica)',
    meaning: 'Alta compatibilidad con el perfil técnico de la carrera',
    tone: 'positive',
  },
  {
    signal: 'Electrotecnia te resultó lógica y te dejó con ganas de más',
    meaning: 'El filtro más duro del primer año: superado',
    tone: 'positive',
  },
  {
    signal: 'Lo social-ambiental te activa (Tecnología, Ambiente y Sociedad)',
    meaning: 'Sinergia directa con tu trabajo en desarrollo local inclusivo',
    tone: 'positive',
  },
  {
    signal: 'La matemática te paralizó y no querés trabajarla 4–5 h/semana',
    meaning: 'Señal seria: considerar carreras de gestión sin base técnica dura',
    tone: 'caution',
  },
];

export const YEAR2_SYNTHESIS_SIGNALS: Year1SignalRow[] = [
  {
    signal: 'El diseño FV completo de tu casa te atrapó',
    meaning: 'Vocación técnica clara: inscribite con confianza',
    tone: 'positive',
  },
  {
    signal: 'Preferiste la gestión/proyectos por encima del montaje físico',
    meaning: 'Perfil de gestión: la carrera igual te potencia (3° Año es de gestión)',
    tone: 'positive',
  },
  {
    signal: 'Biomasa o minihidráulica te abrieron ideas para tu contexto comunitario',
    meaning: 'Sinergia única con desarrollo local: retorno técnico y territorial doble',
    tone: 'positive',
  },
  {
    signal: 'Nada del abanico de tecnologías y proyectos te entusiasmó realmente',
    meaning: 'Señal honesta: evaluar carreras de gestión ambiental sin base técnica dura',
    tone: 'caution',
  },
];

export const YEAR3_SYNTHESIS_SIGNALS: Year1SignalRow[] = [
  {
    signal: 'O&M de centrales + almacenamiento BESS te interesa',
    meaning: 'Salida corporativa con demanda inmediata en parques de San Juan',
    tone: 'positive',
  },
  {
    signal: 'Auditoría energética + eficiencia en pymes te entusiasma',
    meaning: 'Salida estable y rentable con baja inversión inicial de equipamiento',
    tone: 'positive',
  },
  {
    signal: 'Bioclimática + vivienda social te conecta con tu trabajo territorial',
    meaning: 'Sinergia única: el título potencia directamente tu carrera actual',
    tone: 'positive',
  },
  {
    signal: 'Ya visualizás tu emprendimiento de servicios energéticos',
    meaning: 'La carrera se convierte en tu plataforma formal de empresa',
    tone: 'positive',
  },
  {
    signal: 'El 3° Año te parece "mucha gestión y poca técnica"',
    meaning: 'Recordatorio clave: la gestión y normativa son lo que diferencia tu honorario y da nombre al título',
    tone: 'caution',
  },
];

export interface YearSummaryItem {
  year: YearNumber;
  headline: string;
  takeaway: string;
}

export const THREE_YEAR_OVERVIEW: YearSummaryItem[] = [
  {
    year: 1,
    headline: 'Año 1 · Herramientas',
    takeaway: 'Aprendés los cimientos cuantitativos y eléctricos (matemática, física, electrotecnia).',
  },
  {
    year: 2,
    headline: 'Año 2 · Tecnologías',
    takeaway: 'Aprendés cada fuente renovable en profundidad (FV, eólica, biomasa, minihidro) más CAD y proyectos.',
  },
  {
    year: 3,
    headline: 'Año 3 · Gestión y Ley',
    takeaway: 'Aprendés a operar centrales, cumplir la ley y emprender (el porqué de "Gestión" en el título).',
  },
];


