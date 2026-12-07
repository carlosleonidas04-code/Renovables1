export const IRAM_ED27_REFERENCE =
  'IRAM — Normas para Dibujo Técnico, Edición XXVII (146 pp. · Referencia histórica)';

export const IRAM_ED31_2009_REFERENCE =
  'IRAM — Manual de Normas de Dibujo Tecnológico, Edición XXXI (2009, 373 pp.)';

export interface IramDeltaRow {
  id: string;
  topic: string;
  ed27Standard: string;
  ed27Rule: string;
  ed31Standard: string;
  ed31Rule: string;
  impactLevel: 'Reemplazo estructural' | 'Ampliación ISO' | 'Vigente / Armonizada';
  engineeringTakeaway: string;
}

export const IRAM_DELTA_MATRIX: IramDeltaRow[] = [
  {
    id: '4501-views',
    topic: 'Métodos de proyección y disposición de vistas',
    ed27Standard: 'IRAM 4501:1985',
    ed27Rule: 'Método ISO (E) europeo y ISO (A) americano con símbolo de tronco de cono.',
    ed31Standard: 'IRAM 4501-1/-2:2001 (ISO 5456)',
    ed31Rule: 'Mantiene ISO (E)/ISO (A) e incorpora Método de las Flechas (§5.3) y Representación Ortogonal Reflejada (§5.4) para cubiertas y arquitectura.',
    impactLevel: 'Ampliación ISO',
    engineeringTakeaway: 'El método de flechas libera ubicaciones rígidas en láminas saturadas; la reflejada es ideal para cielorrasos y anclajes bajo cubierta.',
  },
  {
    id: '4502-lines',
    topic: 'Clasificación, codificación y trazado CAD de líneas',
    ed27Standard: 'IRAM 4502:1983 (Tipos A–H)',
    ed27Rule: '8 tipos por letra (A continua gruesa, B fina, C/D mano alzada/zigzag, E/F trazos, G eje, H corte).',
    ed31Standard: 'IRAM 4502-20/-21/-22/-23/-24 (2005–2008)',
    ed31Rule: '15 familias numéricas (01–15) × subtipos .1/.2/.3, relación √2, fórmulas CAD exactas (12d/24d/3d/0,5d) y aplicaciones específicas para Mecánica (1:2) vs Construcción (1:2:4).',
    impactLevel: 'Reemplazo estructural',
    engineeringTakeaway: 'En CAD se parametrizan los pasos según d; en mecánica los grupos preferentes son 0,5 mm y 0,7 mm (relación fina/gruesa 1:2).',
  },
  {
    id: '4502-views',
    topic: 'Vistas particulares, parciales, rotadas y detalles',
    ed27Standard: 'IRAM 4501 / 4502 (general)',
    ed27Rule: 'Convenciones dispersas para vistas parciales y detalles ampliados.',
    ed31Standard: 'IRAM 4502-30 y 4502-34:2008 (ISO 128-30/-34)',
    ed31Rule: 'Estandariza arcos de giro (G ↷ 30°), medias vistas simétricas con doble trazo paralelo, vistas locales en 3er cuadrante, piezas transparentes opacas y ampliación Z (5:1).',
    impactLevel: 'Ampliación ISO',
    engineeringTakeaway: 'Las partes transparentes se dibujan opacas para evitar confusión visual de líneas ocultas.',
  },
  {
    id: '4507-to-4502-40',
    topic: 'Cortes, secciones y regla de oro',
    ed27Standard: 'IRAM 4507:1971',
    ed27Rule: 'Cortes longitudinales, transversales y parciales.',
    ed31Standard: 'IRAM 4502-40:2006 y 4502-44:2008',
    ed31Rule: 'Reemplaza a 4507. Precisa diferencia entre Corte (muestra tras el plano) y Sección (solo intersección), plano de corte 04.2.2, flechas √2·h y §4 Regla de Oro (ejes/nervios/bulones longitudinales sin rayar).',
    impactLevel: 'Reemplazo estructural',
    engineeringTakeaway: 'Nunca rayar bulones, ejes, pasadores, chavetas ni nervios cortados longitudinalmente (§4 IRAM 4502-44).',
  },
  {
    id: '4509-to-4502-50',
    topic: 'Rayado e indicación de áreas cortadas',
    ed27Standard: 'IRAM 4509:1971',
    ed27Rule: 'Tablas fijas de rayados distintos por material (acero, cobre, hormigón, plásticos, madera, vidrios).',
    ed31Standard: 'IRAM 4502-50:2006',
    ed31Rule: 'Reemplaza a 4509. Define 6 métodos universales: rayado 45° (01.1.5), sombreado/tonalizado, contorno grueso, secciones delgadas en negro sólido (espacio ≥0,7 mm) y leyenda específica si se distinguen materiales.',
    impactLevel: 'Reemplazo estructural',
    engineeringTakeaway: 'El material se especifica en la lista de despiece/rótulo; el rayado ya no identifica aleaciones sino piezas adyacentes.',
  },
  {
    id: '4503-lettering',
    topic: 'Caligrafía técnica y escritura CAD',
    ed27Standard: 'IRAM 4503:1974',
    ed27Rule: 'Alturas 2,5 a 20 mm; espesor A (h/14) y B (h/10); inclinación 75° o 90°.',
    ed31Standard: 'IRAM 4503-0/-1:2001 (ISO 3098-0/-2)',
    ed31Rule: 'Suma altura 1,8 mm, añade fuentes CAD CA/CB y explicita ejes de pluma h1 = h − d y a1 = a + d.',
    impactLevel: 'Ampliación ISO',
    engineeringTakeaway: 'Tipo B (d = h/10) sigue siendo la preferencial en láminas mecánicas y planos de obra.',
  },
  {
    id: '4504-formats',
    topic: 'Formatos, márgenes, coordenadas y plegado',
    ed27Standard: 'IRAM 4504:1990',
    ed27Rule: 'Serie A0–A4; márgenes 25 mm izquierdo y 10–20 mm en otros bordes según tamaño.',
    ed31Standard: 'IRAM 4504:2006 (ISO 5457 / 216)',
    ed31Rule: 'Incorpora formatos alargados A1.0–A3.2, grilla perimetral de 50×5 mm omitiendo CH, I, LL, Ñ, O, escala de comparación de 50 mm y plegado exacto a 185+25 = 210 mm.',
    impactLevel: 'Ampliación ISO',
    engineeringTakeaway: 'Recordá omitir I y O en coordenadas de grilla y doblar con solapa de 25 mm + 185 mm para carpeta A4.',
  },
  {
    id: '4508-titleblock',
    topic: 'Rótulo (cajetín) y lista de despiece',
    ed27Standard: 'IRAM 4508:1980',
    ed27Rule: 'Rótulo clásico 175 × 51 mm con denominación, tolerancias, escala, firmas y material.',
    ed31Standard: 'IRAM 4508:2008',
    ed31Rule: 'Mantiene 175 × 51 mm con doble variante (Construcciones Civiles vs Mecánica), tabla de Modificaciones superior y Lista de Despiece normalizada encima del rótulo.',
    impactLevel: 'Ampliación ISO',
    engineeringTakeaway: 'Cada plano constructivo debe declarar método de proyección ISO (E)/(A), escala principal y tabla de revisiones.',
  },
  {
    id: '4505-4513-4515',
    topic: 'Escalas, Acotación y Tolerancias Geométricas',
    ed27Standard: 'IRAM 4505 / 4513:1993 / 4515:1978',
    ed27Rule: 'Escalas lineales, acotación cadena/paralelo/progresiva/coordenadas, 14 símbolos GD&T y condición Ⓜ.',
    ed31Standard: 'IRAM 4505:2002 / 4513:1993 / 4515:1978',
    ed31Rule: 'Escalas armonizadas (1,25/2/2,5/5/7,5×10ⁿ) y núcleo completo de acotación + GD&T sin cambios de símbolos.',
    impactLevel: 'Vigente / Armonizada',
    engineeringTakeaway: 'Las tolerancias bajo máximo material Ⓜ ganan tolerancia bonus igual al apartamiento respecto al límite MMC.',
  },
  {
    id: '4575-4576-4550',
    topic: 'Independencia, Piezas No Rígidas y Cadenas',
    ed27Standard: 'No incluidas en Ed. XXVII',
    ed27Rule: 'Se asumía tácitamente regla de envolvente o criterio de taller.',
    ed31Standard: 'IRAM 4575:1999 / 4576-NR:2005 / 4550:1988',
    ed31Rule: 'Instaura el Principio de Independencia dimensional-geométrica (salvo Ⓔ explícito), estado libre Ⓕ para piezas flexibles y análisis de cadenas 1D.',
    impactLevel: 'Ampliación ISO',
    engineeringTakeaway: 'Sin el modificador Ⓔ, cumplir diámetro en dos puntos NO garantiza rectitud ni cilindricidad.',
  },
  {
    id: '4540-conic',
    topic: 'Axonometría y Perspectiva Cónica',
    ed27Standard: 'IRAM 4540-1 (Axonométrica)',
    ed27Rule: 'Isométrica (0,82), Caballera (1:0,5), Dimétrica y Trimétrica.',
    ed31Standard: 'IRAM 4540-1 y 4540-2:1997',
    ed31Rule: 'Agrega proyección cónica central (plano de cuadro C, punto de vista P, línea de horizonte LH, puntos de fuga F1/F2) y escorzo exacto B1P1·d/D.',
    impactLevel: 'Ampliación ISO',
    engineeringTakeaway: 'Esencial para croquis arquitectónicos de cubiertas fotovoltaicas y salas térmicas.',
  },
  {
    id: '4517-to-4536',
    topic: 'Rugosidad, Estructuras, Roscas, Engranajes y Soldadura',
    ed27Standard: 'IRAM 4517 / 4518 / 4520 / 4522-2 / 4523 / 4534 / 4535 / 4536',
    ed27Rule: 'Simbología mecánica, perfiles laminados JL/Γ/BL, tornillería F/A, roscas y 13 uniones soldadas.',
    ed31Standard: 'Mismas normas incorporadas al compendio XXXI (con 4520:1999 ISO 6410)',
    ed31Rule: 'Actualiza representación de roscas (separación mínima max(2d, 0,7 mm), 3/4 de circunferencia abierta en cuadrante sup. derecho) y consolida simbología completa.',
    impactLevel: 'Vigente / Armonizada',
    engineeringTakeaway: 'Indispensable para planos de soportes galvanizados PV, torres eólicas reticuladas/tubulares y cañerías bridadas.',
  },
];

export interface LineCodeSpec {
  code2005: string;
  legacy1983: string;
  styleName: string;
  widthCategory: 'Fina (1)' | 'Gruesa (2)' | 'Extra gruesa (4)';
  mechanicalApps: string[];
  constructionExample: string;
}

export const IRAM_4502_LINE_TABLE: LineCodeSpec[] = [
  {
    code2005: '01.1',
    legacy1983: 'Tipo B / C / D',
    styleName: 'Continua fina (recta, mano alzada 01.1.18 o zigzag 01.1.19)',
    widthCategory: 'Fina (1)',
    mechanicalApps: [
      '01.1.1 Aristas ficticias y acuerdos',
      '01.1.2 Líneas de cota y 01.1.3 líneas auxiliares',
      '01.1.4 Líneas de indicación y referencia',
      '01.1.5 Rayado de cortes y secciones (45°)',
      '01.1.6 Contornos de secciones giradas en la vista',
      '01.1.8 Núcleo (fondo) de roscas y 01.1.13 pie de diente engranajes',
      '01.1.10 Diagonales para caras planas cuadradas',
      '01.1.18 Mano alzada / 01.1.19 Zigzag de interrupción',
    ],
    constructionExample: 'Cotas, líneas de referencia, escaleras secundarias y cuadriculado base.',
  },
  {
    code2005: '01.2',
    legacy1983: 'Tipo A',
    styleName: 'Continua gruesa',
    widthCategory: 'Gruesa (2)',
    mechanicalApps: [
      '01.2.1 Aristas visibles y 01.2.2 contornos visibles',
      '01.2.3 Crestas de roscas y límite de largo roscado (01.2.4)',
      '01.2.5 Curvas principales en diagramas y flujos',
      '01.2.6 Representación unifilar de barras metálicas (IRAM 4518)',
      '01.2.7 Líneas de separación de matrices y 01.2.8 flechas de corte',
    ],
    constructionExample: 'Muros portantes cortados, recuadro exterior de lámina (0,7 mm) y cañerías principales.',
  },
  {
    code2005: '02.1',
    legacy1983: 'Tipo F',
    styleName: 'Discontinua de trazos fina (12d / 3d)',
    widthCategory: 'Fina (1)',
    mechanicalApps: ['02.1.1 Aristas no visibles', '02.1.2 Contornos ocultos tras la cara frontal'],
    constructionExample: 'Cañerías embutidas, cimientos ocultos y salientes detrás del plano.',
  },
  {
    code2005: '02.2',
    legacy1983: 'Tipo E',
    styleName: 'Discontinua de trazos gruesa (12d / 3d)',
    widthCategory: 'Gruesa (2)',
    mechanicalApps: ['02.2.1 Indicación de áreas con tratamiento superficial permitido'],
    constructionExample: 'Contornos estructurales alternativos o demolición prevista.',
  },
  {
    code2005: '04.1',
    legacy1983: 'Tipo G',
    styleName: 'Trazo largo y punto fina (24d + 3d + 0,5d + 3d)',
    widthCategory: 'Fina (1)',
    mechanicalApps: [
      '04.1.1 Ejes de rotación y revolución',
      '04.1.2 Planos de simetría',
      '04.1.3 Diámetro primitivo de engranajes y 04.1.4 círculo de centros de agujeros',
    ],
    constructionExample: 'Ejes de replanteo estructural y alineación entre planta y corte.',
  },
  {
    code2005: '04.2',
    legacy1983: 'Tipo H',
    styleName: 'Trazo largo y punto gruesa',
    widthCategory: 'Gruesa (2)',
    mechanicalApps: [
      '04.2.1 Área limitada de tratamiento térmico o recubrimiento superficial',
      '04.2.2 Traza de planos de corte en dibujo mecánico',
    ],
    constructionExample: 'Indicaciones de corte arquitectónico y límites de zona protegida.',
  },
  {
    code2005: '05.1',
    legacy1983: 'Tipo G/H variantes',
    styleName: 'Trazo largo y doble punto fina (24d + 3d + 0,5d + 2d + 0,5d + 3d)',
    widthCategory: 'Fina (1)',
    mechanicalApps: [
      '05.1.1 Contornos de piezas adyacentes (sin rayar)',
      '05.1.2 Posiciones extremas de piezas móviles (seguidor solar 0°–60°)',
      '05.1.3 Ejes baricéntricos de perfiles y 05.1.4 desarrollo previo al plegado',
      '05.1.5 Partes ubicadas frente al plano de corte y 05.1.9 zona proyectada ℗',
    ],
    constructionExample: 'Rebates de carpintería, envolvente móvil y límites de terreno lindero.',
  },
];

export interface GdtCharacteristicSpec {
  symbol: string;
  name: string;
  category: 'Forma' | 'Orientación' | 'Posición' | 'Cabeceo (Oscilación)';
  requiresDatum: 'Nunca' | 'Siempre' | 'Opcional según función';
  zoneGeometry: string;
  renewableExample: string;
}

export const IRAM_4515_GDT_TABLE: GdtCharacteristicSpec[] = [
  { symbol: '⏤', name: 'Rectitud', category: 'Forma', requiresDatum: 'Nunca', zoneGeometry: 'Dos rectas paralelas o cilindro Øt', renewableExample: 'Eje principal rotor eólico o riel de perfil C.' },
  { symbol: '⏥', name: 'Planitud', category: 'Forma', requiresDatum: 'Nunca', zoneGeometry: 'Dos planos paralelos distantes t', renewableExample: 'Brida inferior de torre o placa base de inversor.' },
  { symbol: '○', name: 'Redondez', category: 'Forma', requiresDatum: 'Nunca', zoneGeometry: 'Corona circular t en cada sección transversal', renewableExample: 'Manguito cilíndrico de seguidor uniaxial.' },
  { symbol: '⌭', name: 'Cilindricidad', category: 'Forma', requiresDatum: 'Nunca', zoneGeometry: 'Espacio entre dos cilindros coaxiales diferencia radial t', renewableExample: 'Vástago de pistón hidráulico de tracker.' },
  { symbol: '⌒', name: 'Perfil de línea', category: 'Forma', requiresDatum: 'Opcional según función', zoneGeometry: 'Envolvente de círculos Øt centrados en perfil teórico', renewableExample: 'Perfil aerodinámico (airfoil) de pala eólica.' },
  { symbol: '⌓', name: 'Perfil de superficie', category: 'Forma', requiresDatum: 'Opcional según función', zoneGeometry: 'Envolvente de esferas Øt sobre superficie teórica', renewableExample: 'Concentrador parabólico solar o álabe 3D.' },
  { symbol: '∥', name: 'Paralelismo', category: 'Orientación', requiresDatum: 'Siempre', zoneGeometry: 'Dos planos o cilindro Øt paralelo al datum A', renewableExample: 'Correas portamódulos paralelas respecto a viga madre A.' },
  { symbol: '⊥', name: 'Perpendicularidad', category: 'Orientación', requiresDatum: 'Siempre', zoneGeometry: 'Cilindro Øt o dos planos a 90° respecto al datum A', renewableExample: 'Columna monoposte respecto a brida base A.' },
  { symbol: '∠', name: 'Inclinación (Angularidad)', category: 'Orientación', requiresDatum: 'Siempre', zoneGeometry: 'Dos planos al ángulo básico especificado respecto a A', renewableExample: 'Tornapunta a 31° (latitud San Juan) sobre zapata A.' },
  { symbol: '⌖', name: 'Posición', category: 'Posición', requiresDatum: 'Siempre', zoneGeometry: 'Cilindro Øt (o prisma) centrado en cota teórica exacta', renewableExample: 'Corona de 12 bulones de anclaje en base eólica.' },
  { symbol: '◎', name: 'Concentricidad / Coaxialidad', category: 'Posición', requiresDatum: 'Siempre', zoneGeometry: 'Cilindro Øt coaxial con el eje datum A-B', renewableExample: 'Acople multiplicadora–generador sincrónico.' },
  { symbol: '⌯', name: 'Simetría', category: 'Posición', requiresDatum: 'Siempre', zoneGeometry: 'Dos planos equidistantes ±t/2 del plano medio A', renewableExample: 'Chavetero o ranura centrada en eje de transmisión.' },
  { symbol: '↗', name: 'Cabeceo circular', category: 'Cabeceo (Oscilación)', requiresDatum: 'Siempre', zoneGeometry: 'Control sección por sección en 1 giro completo sobre eje A', renewableExample: 'Pista de freno de disco en aerogenerador.' },
  { symbol: '⌰', name: 'Cabeceo total', category: 'Cabeceo (Oscilación)', requiresDatum: 'Siempre', zoneGeometry: 'Dos cilindros o planos coaxiales abarcando todo el largo sobre A', renewableExample: 'Rodillo completo de tambor o eje largo de seguidor.' },
];

export interface WeldSymbolSpec {
  id: string;
  name: string;
  iramCode: string;
  svgPath: string;
  typicalThicknessNote: string;
  application: string;
}

export const IRAM_4536_WELDS: WeldSymbolSpec[] = [
  { id: 'bordes-levantados', name: 'A tope bordes levantados', iramCode: 'N° 1', svgPath: 'M 10 22 V 10 M 22 22 V 10 M 2 22 H 30', typicalThicknessNote: 'Chapas ≤ 3 mm sin aporte', application: 'Cajones livianos y canalizaciones de chapa fina.' },
  { id: 'bordes-rectos', name: 'A tope bordes rectos', iramCode: 'N° 2', svgPath: 'M 12 8 V 24 M 20 8 V 24', typicalThicknessNote: 'Espesor 3 a 6 mm con luz controlada', application: 'Unión de perfiles planos de soporte.' },
  { id: 'en-v', name: 'A tope en V', iramCode: 'N° 3', svgPath: 'M 8 10 L 16 24 L 24 10', typicalThicknessNote: 'Chapa 6 a 20 mm chaflán 60°', application: 'Bridas y virolas de torre tubular eólica.' },
  { id: 'medio-v', name: 'A tope en medio V (bisel)', iramCode: 'N° 4', svgPath: 'M 11 10 V 24 M 11 24 L 23 10', typicalThicknessNote: 'T unión en esquina o placa base', application: 'Placas base de anclaje al hormigón.' },
  { id: 'en-y', name: 'A tope en Y', iramCode: 'N° 5', svgPath: 'M 8 8 L 16 18 L 24 8 M 16 18 V 26', typicalThicknessNote: 'Con talón grueso para evitar perforación', application: 'Tubos de presión térmica solar/vapor.' },
  { id: 'medio-y', name: 'A tope en medio Y', iramCode: 'N° 6', svgPath: 'M 11 8 V 26 M 11 18 L 23 8', typicalThicknessNote: 'Con respaldos en T gruesas', application: 'Unión viga-columna de pórtico FV.' },
  { id: 'en-u', name: 'A tope en U', iramCode: 'N° 7', svgPath: 'M 9 8 V 18 Q 16 26 23 18 V 8', typicalThicknessNote: 'Espesores ≥ 20 mm menor volumen de aporte', application: 'Bastidores pesados de alta carga.' },
  { id: 'medio-u', name: 'A tope en J (medio U)', iramCode: 'N° 8', svgPath: 'M 11 8 V 25 M 11 22 Q 21 20 22 9', typicalThicknessNote: 'Cruce en ángulo de espesores altos', application: 'Nodos críticos de subestación transformadora.' },
  { id: 'filete', name: 'En ángulo (Filete)', iramCode: 'N° 10', svgPath: 'M 10 8 V 24 H 26 Z', typicalThicknessNote: 'Garganta a (0,7·z) o lado z especificado delante', application: 'Escuadras, cartelas y pórticos solares (la más común).' },
  { id: 'tapon', name: 'De tapón / ranura', iramCode: 'N° 11', svgPath: 'M 8 12 V 24 H 24 V 12', typicalThicknessNote: 'Solape donde no llega cordón perimetral', application: 'Refuerzo de chapas galvanizadas solapadas.' },
  { id: 'puntos', name: 'Por puntos (resistencia)', iramCode: 'N° 12', svgPath: 'M 16 16 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0', typicalThicknessNote: 'Diámetro d y paso n×e en el tail', application: 'Gabinetes eléctricos NEMA/IP.' },
  { id: 'costura', name: 'De costura continua', iramCode: 'N° 13', svgPath: 'M 16 16 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0 M 6 13 H 26 M 6 19 H 26', typicalThicknessNote: 'Roldanas solapadas herméticas', application: 'Absorbedores térmicos planos de cobre/aluminio.' },
];

export interface SyllabusModuleSpec {
  id: string;
  number: string;
  title: string;
  standards: string[];
  summary: string;
  keyRules: string[];
  criticalPitfall: string;
}

export const DRAWING_SYLLABUS: SyllabusModuleSpec[] = [
  {
    id: 'mod-1',
    number: 'Módulo I',
    title: 'Formatos, Rótulos, Escalas y Plegado de Legajos',
    standards: ['IRAM 4504:2006 / 1990', 'IRAM 4505:2002', 'IRAM 4508:2008'],
    summary:
      'Estandarización física y gráfica de toda lámina técnica: serie principal A0–A4 y alargados especiales A1.0–A3.2, recuadro de 0,7 mm, grilla de búsqueda de 50×5 mm, rótulo de 175×51 mm con lista de despiece/modificaciones y plegado modular a A4.',
    keyRules: [
      'Margen de archivo izquierdo de 25 mm y 10 mm en bordes superior, derecho e inferior (A0–A4).',
      'Coordenadas alfanuméricas cada 50 mm desde ejes de simetría, omitiendo explícitamente CH, I, LL, Ñ y O.',
      'Escala de comparación graduada de 50 mm en el borde inferior y marcas de corte/centrado.',
      'Rótulo 175×51 mm siempre en ángulo inferior derecho tras plegado a 210×297 mm (solapa 25 mm + paño 185 mm).',
      'Cualquier cota no proporcional a la escala del rótulo debe subrayarse con línea gruesa (IRAM 4505 §4.4).',
    ],
    criticalPitfall:
      'Dibujar en A3 apaisado sin dejar margen izquierdo de 25 mm o colocar el rótulo de modo que quede oculto tras plegar a A4.',
  },
  {
    id: 'mod-2',
    number: 'Módulo II',
    title: 'Líneas Normalizadas (01–15 / A–H) y Caligrafía Técnica',
    standards: ['IRAM 4502-20/21/22/23/24', 'IRAM 4503-0/1:2001'],
    summary:
      'Transición de los 8 tipos históricos A–H (1983) a las 15 familias ISO 4502-20 (2005), cálculo exacto de trazos/espacios en CAD (12d, 24d, 3d, 0,5d) y proporciones tipográficas Tipo A (h/14) y Tipo B preferencial (h/10).',
    keyRules: [
      'Progresión √2 de espesores: 0,13 – 0,18 – 0,25 – 0,35 – 0,5 – 0,7 – 1,0 – 1,4 – 2,0 mm.',
      'Relación de espesores fina : gruesa = 1 : 2 en Mecánica (4502-24, preferentes 0,5 y 0,7 mm) y 1 : 2 : 4 en Construcciones (4502-23).',
      'Separación mínima entre líneas paralelas: máx(2·d_gruesa, 0,7 mm) para evitar empastado en reducción o copiado.',
      'IRAM 4502-22: terminación con punto lleno de 5d dentro de superficies, flecha abierta en contornos, círculo de contorno 8d y ángulo mínimo de línea de indicación ≥ 15°.',
      'Escritura Tipo B (d = h/10): minúsculas c1 = 0,7h, separación entre caracteres 0,2h y entre renglones 1,9h; en CAD compensar diámetro de pluma (h1 = h − d).',
    ],
    criticalPitfall:
      'Mezclar espesores arbitrarios en AutoCAD/FreeCAD sin respetar la escala de ploteo o usar líneas de ejes que terminen en punto en lugar de trazo largo.',
  },
  {
    id: 'mod-3',
    number: 'Módulo III',
    title: 'Sistemas de Proyección Diédrica, Axonometrías y Cónica',
    standards: ['IRAM 4501-1/-2:2001', 'IRAM 4502-30/-34:2008', 'IRAM 4540-1/-2:1997'],
    summary:
      'Disposición ortogonal según ISO (E) primer diedro e ISO (A) tercer diedro, incorporación del Método de Flechas (§5.3) y Proyección Reflejada (§5.4), vistas particulares/rotadas y proyecciones axonométricas y cónicas.',
    keyRules: [
      'En ISO (E) el objeto se interpone entre el observador y el plano: Vista Superior va ABAJO y Vista Izquierda va a la DERECHA.',
      'En ISO (A) el plano se interpone: Vista Superior va ARRIBA y Vista Izquierda va a la IZQUIERDA (obligatorio declarar símbolo de cono truncado en el rótulo).',
      'Método de las Flechas (IRAM 4501-2 §5.3): letras mayúsculas identifican vistas colocadas en cualquier punto libre de la lámina.',
      'IRAM 4502-34: piezas transparentes se dibujan opacas; medias vistas simétricas llevan pares de trazos cortos paralelos; detalles ampliados rotulados Z (5:1).',
      'IRAM 4540-1: Isométrica (30°/30°, k=0,82 o 1:1), Caballera (0°/45°, ky=0,5), Dimétrica normalizada (7°/42°, 0,94/0,47); IRAM 4540-2 aplica escorzo cónico B1P1·d/D.',
    ],
    criticalPitfall:
      'Mezclar vistas en ISO (E) e ISO (A) dentro del mismo plano o rotar una vista de detalle sin indicar el ángulo de giro ni el símbolo ↷.',
  },
  {
    id: 'mod-4',
    number: 'Módulo IV',
    title: 'Cortes, Secciones, Regla de Oro y Rayado Moderno',
    standards: ['IRAM 4502-40:2006', 'IRAM 4502-44:2008', 'IRAM 4502-50:2006 (reemplaza 4507 y 4509)'],
    summary:
      'Diferenciación estricta entre Sección (solo contorno intersectado) y Corte (contorno más aristas visibles detrás del plano), trazado de planos escalonados/concurrentes, Regla de Oro anti-rayado y los 6 métodos de 4502-50.',
    keyRules: [
      'Plano de corte en mecánica: línea 04.2.2 (trazo largo/punto grueso en extremos y quiebres), flechas 01.2.8 y letras √2·h.',
      'Regla de Oro (§4 IRAM 4502-44): varillas, bulones, tuercas, chavetas, ejes, rayos de ruedas y nervios longitudinales NO se rayan aunque sean atravesados por el plano de corte.',
      'Secciones giradas en la vista (§5 IRAM 4502-40) se trazan con línea continua fina 01.1.6 sin necesidad de flechas ni letra.',
      'IRAM 4502-50 reemplaza las tablas de materiales de IRAM 4509:1971; se raya a 45° (01.1.5), cambiando ángulo o paso en piezas contiguas e interrumpiendo el rayado para alojar texto.',
      'Secciones delgadas (chapas/perfiles) pueden rellenarse totalmente de negro dejando luz ≥ 0,7 mm entre piezas adyacentes.',
    ],
    criticalPitfall:
      'Rayar el vástago de un eje o un nervio longitudinal en corte completo, induciendo a pensar que es un tubo hueco o macizo sin nervadura.',
  },
  {
    id: 'mod-5',
    number: 'Módulo V',
    title: 'Acotación Funcional, GD&T, Ajustes ISO, Independencia y Cadenas',
    standards: ['IRAM 4513:1993', 'IRAM 4515:1978', 'IRAM 4550:1988', 'IRAM 4575:1999', 'IRAM 4576:2005'],
    summary:
      'Sintaxis normativa de cotas (cadena, paralelo, combinada, progresiva y coordenadas), zonas prohibidas de 30°, los 14 símbolos geométricos GD&T con modificadores Ⓜ/Ⓔ/Ⓕ/℗, ajustes H7/g6–p6 y cálculo de cadenas funcionales.',
    keyRules: [
      'Cifras de cota en mm sin escribir unidad, sobre o interrumpiendo la línea 01.1, evitando orientarlas en el abanico de 30° de rayado/lectura inversa.',
      'Acotación funcional IRAM 4513: clasificar cotas en Funcionales (F), No Funcionales (NF) y Auxiliares (entre paréntesis, sin tolerancia).',
      'Condición de Máximo Material Ⓜ (IRAM 4515): el apartamiento real respecto a MMC se suma íntegramente como tolerancia geométrica bonus (condición virtual constante).',
      'IRAM 4575 (Independencia): sin Ⓔ explícito, la tolerancia de medida controla solo secciones locales de 2 puntos y no limita alabeos ni cilindricidad.',
      'IRAM 4550: en cadenas de cierre A_0, la tolerancia aritmética es suma directa IT_0 = Σ IT_i (o estadística RSS √ΣIT_i²).',
    ],
    criticalPitfall:
      'Sobredimensionar un plano en cadena cerrando el lazo (redundancia hiperestática) o asumir que H7 implica rectitud perfecta sin colocar Ⓔ.',
  },
  {
    id: 'mod-6',
    number: 'Módulo VI',
    title: 'Mecánica Aplicada, Estructuras Metálicas, Soldadura y Planos Renovables',
    standards: ['IRAM 4517', 'IRAM 4518', 'IRAM 4520:1999', 'IRAM 4522-2', 'IRAM 4523', 'IRAM 4534', 'IRAM 4535', 'IRAM 4536'],
    summary:
      'Representación simplificada y simbólica de terminación superficial, estructuras metálicas de barras y chapas (torres/pórticos), uniones soldadas, roscas, engranajes, resortes y su integración directa en legajos solares, térmicos y eólicos.',
    keyRules: [
      'IRAM 4517 ↔ 4537: 6 estados superficiales (~ = 25–63 µm; ▽ = 10–25 µm; ▽▽ = 1,6–10 µm; ▽▽▽ = 0,16–1,6 µm; ▽▽▽▽ ≤ 0,16 µm).',
      'IRAM 4518 y 4534: ejes de perfiles laminados (JL, Γ, C, L, BL) convergen en puntos del sistema; las cotas parciales compensan espesores entre corchetes y niveles de piso se señalan con triángulo de cota.',
      'IRAM 4520:1999: rosca exterior con cresta gruesa 01.2.3 y raíz fina 01.1.8 (separación ≥ máx(2d, 0,7 mm)); en vista frontal la raíz abarca 3/4 de circunferencia abierta arriba a la derecha.',
      'IRAM 4536: símbolo debajo de la línea continua de referencia indica lado opuesto de la flecha (en Método E/A), con garganta a o lado z a izquierda y cola bifurcada para proceso/electrodo.',
      'Legajos de Energía Renovable: integran planos unifilares IEC 60617 / AEA 90364, planta de cubierta acotada en 1:50–1:100, isométrico ACS y plano estructural de montaje bajo viento Zonda.',
    ],
    criticalPitfall:
      'Invertir el lado de flecha vs lado opuesto en símbolos de soldadura o interrumpir el rayado en la línea de raíz en lugar de llevarlo hasta la cresta gruesa en roscas.',
  },
];

export interface WorkedDrawingProblem {
  id: string;
  code: string;
  title: string;
  standardRef: string;
  given: string;
  steps: string[];
  answer: string;
}

export const DRAWING_WORKED_PROBLEMS: WorkedDrawingProblem[] = [
  {
    id: 'prob-scale-a3',
    code: 'EJ-01',
    title: 'Selección de formato, escala y plegado de planta fotovoltaica 24 m × 14 m',
    standardRef: 'IRAM 4504:2006 + IRAM 4505:2002 + IRAM 4508:2008',
    given: 'Cubierta industrial de 24.000 mm × 14.000 mm con 120 módulos FV de 2×1 m y sala de inversores.',
    steps: [
      'Elegimos formato A3 (420 × 297 mm). Con margen de archivo izquierdo 25 mm y 10 mm en los otros tres bordes + grilla de 5 mm, el área dibujable neta es 375 × 267 mm.',
      'Probamos escala 1:50 → 24.000/50 = 480 mm (no entra). Probamos escala normalizada 1:100 → 240 × 140 mm (ocupa ~64% del ancho útil y deja libre el rótulo inferior derecho de 175 × 51 mm).',
      'Aplicamos grilla de 50 mm: columnas 1..8 y filas A..F (evitando la letra I si llegara a la novena fila). Plegado en 2 paños verticales para archivo A4 con solapa de 25 mm.',
    ],
    answer: 'Lámina A3 apaisada a escala 1:100 (planta) + detalle de anclaje 1:10 + esquema unifilar sin escala.',
  },
  {
    id: 'prob-cad-04',
    code: 'EJ-02',
    title: 'Parametrización CAD de eje de simetría Tipo 04 sobre segmento de 125 mm',
    standardRef: 'IRAM 4502-21:2006 §5.3 + IRAM 4502-24:2008',
    given: 'Línea de eje horizontal de simetría (código 04.1.2) de largo L = 125 mm perteneciente al grupo mecánico preferente 0,5 mm.',
    steps: [
      'En grupo mecánico 0,5 mm (1:2), las líneas finas 04.1 tienen espesor d = 0,25 mm; si se traza como 0,5 mm (eje reforzado/corte), d = 0,5 mm.',
      'Tomando el ejemplo patrón de norma d = 0,5 mm: l1 = 24d = 12 mm; espacio e = 3d = 1,5 mm; punto ≤ 0,5d = 0,25 mm; período P = 12 + 2(1,5) + 0,25 = 15,25 mm.',
      'Número de repeticiones n = round((125 − 12) / 15,25) = 7 períodos, resultando extremos ajustados simétricos de 14,32 mm cada uno.',
    ],
    answer: '7 repeticiones internas con trazos extremos simétricos que inician y cierran en trazo largo (nunca en punto).',
  },
  {
    id: 'prob-gdt-mmc',
    code: 'EJ-03',
    title: 'Verificación de tolerancia bonus Ⓜ en placa base de aerogenerador (Ejemplo PDF)',
    standardRef: 'IRAM 4515:1978 §6.6',
    given: 'Agujero pasante Ø50 +0,11 / 0 mm con tolerancia de perpendicularidad ⊥ Ø0,08 Ⓜ respecto a placa base datum A.',
    steps: [
      'Como es un agujero, la condición de máximo material (MMC) ocurre en el menor diámetro: Ø50,00 mm.',
      'La condición virtual interna admisible es MMC − t_MMC = 50,00 − 0,08 = Ø49,92 mm.',
      'Si el mecanizado final midió Ø50,09 mm (+0,09 mm respecto a MMC), la perpendicularidad tolerada sube a 0,08 + 0,09 = Ø0,17 mm (máximo posible Ø0,19 mm a Ø50,11 mm).',
    ],
    answer: 'Aprobado hasta Ø0,17 mm de error de perpendicularidad en Ø50,09 mm (máximo límite Ø0,19 mm en LMC).',
  },
  {
    id: 'prob-conic-cone',
    code: 'EJ-04',
    title: 'Acotación de cono adaptador de buje eólico y verificación de conicidad 1:K',
    standardRef: 'IRAM 4513:1993 §5.22',
    given: 'Cono macizo de diámetro mayor D = 40 mm, diámetro menor d = 20 mm y longitud axial L = 100 mm.',
    steps: [
      'Calculamos conicidad C = (D − d) / L = (40 − 20) / 100 = 0,20 = 1 : 5 (o 20%).',
      'La inclinación de la generatriz respecto al eje vale i = C / 2 = 1 : 10 (10%).',
      'El semiángulo α/2 = arctan(1/10) = 5,71°, y el ángulo total en el vértice es 11,42°.',
    ],
    answer: 'Indicar sobre línea de referencia paralela al eje el símbolo de cono ▷ con leyenda 1:5 (inclinación 1:10).',
  },
  {
    id: 'prob-weld-gusset',
    code: 'EJ-05',
    title: 'Lectura normativa de soldadura en cartela de seguidor fotovoltaico',
    standardRef: 'IRAM 4536:1974 (Método E)',
    given: 'Escuadra en T soldada en ambas caras con filete continuo de garganta a = 5 mm por arco manual SMAW (proceso 111) en todo el contorno.',
    steps: [
      'Dibujar línea de referencia horizontal continua; si se suelda en la cara opuesta también, la línea auxiliar discontinua se reemplaza por doble triángulo en ángulo (arriba y abajo).',
      'Escribir «a5» delante de cada triángulo equilátero de filete (n° 10).',
      'Colocar círculo cerrado (Ø = 8d según 4502-22) en el vértice entre línea de referencia y quiebre para indicar cordón cerrado en todo el perímetro, más cola bifurcada con «111».',
    ],
    answer: 'Símbolo simétrico a5-△ arriba/abajo + círculo en quiebre + cola 111: garantiza doble filete continuo 5 mm perimetral.',
  },
  {
    id: 'prob-env-chain',
    code: 'EJ-06',
    title: 'Auditoría de principio de independencia vs requisito de envolvente Ⓔ',
    standardRef: 'IRAM 4575:1999 + IRAM 4550:1988',
    given: 'Perno Ø20 0 / −0,20 mm medido localmente en 2 puntos con Ø20,00 mm y flecha (pandeo axial) medida de 0,08 mm.',
    steps: [
      'Bajo Principio de Independencia por defecto (IRAM 4575), la medida local Ø20,00 mm cumple [19,80; 20,00] y si la rectitud tolerada es 0,10 mm también aprueba (error 0,08 ≤ 0,10).',
      'Sin embargo, el diámetro efectivo mínimo de montaje es 20,00 + 0,08 = Ø20,08 mm: no entraría en un calibre anillo patrón de Ø20,00 mm.',
      'Si la pieza es un pasador deslizante, debe agregarse el símbolo Ⓔ junto a Ø20 0/−0,2 para obligar la Envolvente de forma perfecta en MMC.',
    ],
    answer: 'Pasa por IRAM 4575 sin Ⓔ, pero RECHAZA con Ⓔ: usar Ⓔ siempre en acoples funcionales eje-agujero.',
  },
];

export interface DrawingQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const DRAWING_MASTERY_QUIZ: DrawingQuizQuestion[] = [
  {
    id: 'q1',
    question: 'Según IRAM 4504:2006, ¿qué letras quedan explícitamente excluidas de la grilla de coordenadas para evitar confusiones con números?',
    options: [
      'A, E, I, O, U',
      'CH, I, LL, Ñ y O',
      'I, J, Q, X y Z',
      'Todas las consonantes dobles únicamente',
    ],
    correctIndex: 1,
    explanation: 'IRAM 4504:2006 §4.5 excluye CH, I, LL, Ñ y O en la referencia vertical de las celdas de 50 mm.',
  },
  {
    id: 'q2',
    question: 'En IRAM 4504:2006, ¿cuál es el ancho exacto del paño principal y de la pestaña izquierda de archivo tras plegar una lámina a formato A4?',
    options: [
      '190 mm + 20 mm = 210 mm',
      '185 mm + 25 mm = 210 mm',
      '180 mm + 30 mm = 210 mm',
      '175 mm + 35 mm = 210 mm',
    ],
    correctIndex: 1,
    explanation: 'El ancho total A4 (210 mm) se compone de 25 mm de margen izquierdo para perforado/archivo + 185 mm de módulo frontal con el rótulo visible.',
  },
  {
    id: 'q3',
    question: '¿Qué norma del Manual IRAM 2009 reemplazó históricamente a IRAM 4509:1971 eliminando el rayado obligatorio por tipo de material?',
    options: [
      'IRAM 4502-24:2008',
      'IRAM 4502-50:2006',
      'IRAM 4508:2008',
      'IRAM 4517:1987',
    ],
    correctIndex: 1,
    explanation: 'IRAM 4502-50:2006 reemplazó a IRAM 4509:1971 estableciendo 6 métodos universales (rayado 45°, sombreado, contorno, sólido delgado, etc.) y relegando el material al rótulo o leyenda.',
  },
  {
    id: 'q4',
    question: 'De acuerdo con la Regla de Oro de IRAM 4502-44 §4 (y ex 4507), ¿cuál de estos elementos NO debe rayarse cuando un plano de corte lo atraviesa longitudinalmente?',
    options: [
      'La pared de un cárter fundido',
      'Un disco o plato de acople atravesado transversalmente',
      'Bulones, ejes macizos, chavetas y nervios longitudinales',
      'Un perfil en L cortado transversalmente',
    ],
    correctIndex: 2,
    explanation: 'Varillas, fijadores, bulones, ejes, rayos de rueda y nervios cortados longitudinalmente se representan en vista sin rayado para no confundirlos con secciones huecas o escalonadas.',
  },
  {
    id: 'q5',
    question: 'En el grupo preferente mecánico 0,5 mm (relación 1:2, IRAM 4502-24), ¿qué espesor corresponde a la línea de eje 04.1 y cuál es la separación mínima entre paralelas?',
    options: [
      'Espesor 0,25 mm y separación mínima 0,7 mm (máx de 2×0,25 ó 0,7)',
      'Espesor 0,50 mm y separación mínima 1,0 mm',
      'Espesor 0,13 mm y separación mínima 0,25 mm',
      'Espesor 0,35 mm y separación mínima 1,4 mm',
    ],
    correctIndex: 1,
    explanation: 'La línea gruesa vale 0,50 mm (01.2), la fina 04.1 vale 0,25 mm, y la separación mínima normativa entre paralelas es máx(2·d_gruesa, 0,7 mm) = 1,0 mm.',
  },
  {
    id: 'q6',
    question: '¿Cómo se representa la escala en una cota cuyo trazo real en el dibujo no guarda proporción con la escala declarada en el rótulo (IRAM 4505 §4.4)?',
    options: [
      'Se encierra entre corchetes [120]',
      'Se subraya con línea continua gruesa debajo de la cifra',
      'Se antepone la letra S',
      'Se dibuja en color rojo únicamente',
    ],
    correctIndex: 1,
    explanation: 'IRAM 4505 y 4513 prescriben subrayar con línea gruesa cualquier cifra de cota fuera de escala (mientras los paréntesis indican cota auxiliar sin tolerancia).',
  },
  {
    id: 'q7',
    question: 'Un agujero se acota Ø50 +0,11/0 mm con perpendicularidad ⊥ Ø0,08 Ⓜ A. Si se mide un diámetro real de Ø50,11 mm, ¿cuál es la tolerancia máxima de perpendicularidad permitida?',
    options: [
      '0,08 mm (no cambia)',
      '0,11 mm',
      '0,19 mm (0,08 + 0,11 de bonus)',
      '0,00 mm (queda rechazado)',
    ],
    correctIndex: 2,
    explanation: 'Al apartarse +0,11 mm del límite MMC (Ø50,00 mm), el agujero libera 0,11 mm adicionales de bonus: 0,08 + 0,11 = Ø0,19 mm, preservando la condición virtual Ø49,92 mm.',
  },
  {
    id: 'q8',
    question: 'Según IRAM 4520:1999 (ISO 6410), en una vista frontal transversal de rosca exterior, ¿qué arco ocupa la circunferencia de fondo de filete (01.1.8)?',
    options: [
      'Circunferencia completa continua',
      'Tres cuartos (3/4) de circunferencia abierta típicamente en el cuadrante superior derecho',
      'Semicírculo inferior únicamente',
      'Trazo discontinuo en todo el perímetro',
    ],
    correctIndex: 1,
    explanation: 'La norma prescinde del último cuadrante dejando abiertos aproximadamente 3/4 de círculo en trazo fino (01.1.8), mientras el rayado en corte llega hasta la línea gruesa de cresta.',
  },
  {
    id: 'q9',
    question: 'En IRAM 4517:1987 (Tabla III vs IRAM 4537), ¿qué rango de rugosidad media Ra equivale a tres triángulos ▽▽▽ (Alisado fino)?',
    options: [
      '25 a 63 µm',
      '10 a 25 µm',
      '0,16 a 1,6 µm',
      '0 a 0,16 µm',
    ],
    correctIndex: 2,
    explanation: 'La equivalencia IRAM 4517/4537 asigna ~ (25–63 µm), ▽ (10–25 µm), ▽▽ (1,6–10 µm), ▽▽▽ (0,16–1,6 µm) y ▽▽▽▽ (≤ 0,16 µm).',
  },
  {
    id: 'q10',
    question: '¿Qué implica la ausencia del modificador Ⓔ según la norma IRAM 4575:1999 en un plano constructivo?',
    options: [
      'Que las tolerancias de tamaño y de forma son independientes: un eje dentro de diámetro local podría tener pandeo libre dentro de tolerancia general o geométrica aparte',
      'Que toda pieza debe pasar por calibre envolvente perfecto',
      'Que la pieza debe medirse comprimida con mordazas',
      'Que las cotas se expresan en pulgadas',
    ],
    correctIndex: 0,
    explanation: 'IRAM 4575 consagra el Principio de Independencia: cada requisito dimensional y geométrico rige por separado salvo indicación expresa del modificador Ⓔ.',
  },
];

export interface RenewableDraftingDossier {
  id: string;
  discipline: string;
  title: string;
  recommendedSheet: string;
  recommendedScale: string;
  applicableIram: string[];
  layerStructure: string[];
  checklist: string[];
}

export const RENEWABLE_DRAFTING_DOSSIERS: RenewableDraftingDossier[] = [
  {
    id: 'pv-legajo',
    discipline: 'Solar Fotovoltaica (Ley 27.424)',
    title: 'Legajo de Generación Distribuida y Planta de Techo',
    recommendedSheet: 'A3 / A2 apaisado (plegado A4 25+185 mm)',
    recommendedScale: 'Planta 1:50 o 1:100 · Detalle fijación 1:5 · Unifilar S/E',
    applicableIram: ['IRAM 4504', 'IRAM 4505', 'IRAM 4501-2 (Reflejada §5.4)', 'IRAM 4508', 'IEC 60617 / AEA 90364'],
    layerStructure: [
      '01-ARQUITECTURA-CUBIERTA (01.1 fina / bordes cubierta)',
      '02-ESTRUCTURA-PERFILES (01.2 gruesa / correas JL-C 4534)',
      '03-PANELES-FV-STRINGS (bloques polares + numeración)',
      '04-COTAS-SOLARES (4513 + ángulo 31° + Norte geográfico)',
      '05-UNIFILAR-CC-CA (IEC 60617 + calibre mm² + protecciones SPD/TM)',
    ],
    checklist: [
      'Subrayar con trazo grueso toda longitud esquemática fuera de escala (ej. unifilar).',
      'Incluir distancia de retranqueo al parapeto y sombras proyectadas (solsticio de invierno 21/6).',
      'Declarar en el rótulo 175×51 mm: potencia kWp, sistema de proyección y revisiones.',
    ],
  },
  {
    id: 'acs-termica',
    discipline: 'Solar Térmica y Climatización',
    title: 'Isométrico de Cañerías, Termotanque y Sala Técnica P&ID',
    recommendedSheet: 'A3 o A3.2 alargado',
    recommendedScale: 'Isométrico 1:25 o 1:50 (IRAM 4540-1)',
    applicableIram: ['IRAM 4540-1 (Isométrica 30°/30°)', 'IRAM 4502-24 (01.2.5 / 04.1)', 'IRAM 4502-40 (Corte sala)', 'IRAM 4520 (Roscas BSP)'],
    layerStructure: [
      '01-EJES-ISOMETRICOS (04.1 ejes a 30°)',
      '02-FRIA-RETORNO (01.2 trazo grueso continuo + sentido flujo)',
      '03-CALIENTE-PRIMARIO (trazo diferenciado + purga aire + vaso expansión)',
      '04-VALVULERIA-ROSCAS (simbología P&ID + uniones roscadas 4520)',
    ],
    checklist: [
      'Indicar pendientes de cañería (IRAM 4513 signo 1:100) hacia purgador automático.',
      'No rayar vástagos ni ejes de bombas circuladoras en cortes longitudinales de sala.',
      'Especificar diámetros nominales DN, aislación térmica y válvulas de alivio 6 bar.',
    ],
  },
  {
    id: 'wind-rack-mech',
    discipline: 'Eólica y Estructuras Metálicas',
    title: 'Torre Reticulada/Tubular, Pórticos y Bridas Soldadas',
    recommendedSheet: 'A2 / A1 (despiece brida en A3)',
    recommendedScale: 'Conjunto 1:20 o 1:50 · Bridas y bujes 1:2 o 1:1',
    applicableIram: ['IRAM 4518', 'IRAM 4534', 'IRAM 4536', 'IRAM 4515 (⌖/⊥ Ⓜ)', 'IRAM 4517 (▽▽▽)', 'IRAM 4523'],
    layerStructure: [
      '01-LINEAS-SISTEMA (04.1 ejes teóricos de nudos de reticulado)',
      '02-PERFILES-Y-CHAPAS (01.2 contornos / negro sólido con luz ≥ 0,7 mm en corte 4518)',
      '03-BULONERIA-4523 (tipos F/A con marcas convencionales en planta/corte)',
      '04-SOLDADURAS-4536 (flechas + filetes a5/z7 + proceso SMAW/MIG)',
      '05-GD&T-4515 (perpendicularidad ⊥, posición ⌖ de corona y rugosidad ▽▽▽ en pista)',
    ],
    checklist: [
      'Compensar cotas de cadena entre corchetes según IRAM 4518 y numerar globos en sentido horario.',
      'Aplicar condición Ⓜ en coronas de bulones para permitir calibre pasa-no pasa virtual.',
      'Verificar requisito de envolvente Ⓔ en el eje del generador acoplado a rodamientos.',
    ],
  },
];
