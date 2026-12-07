import type { HouseholdApplianceItem } from '../utils/windManualEngine';

export const WIND_MANUAL_REFERENCE =
  'BUN-CA / PNUD / GEF / FOCER — Manuales sobre Energía Renovable: Eólica (48 pp.)';
export const INTI_WIND_GUIDE_REFERENCE =
  'INTI / MINCYT Argentina — Guía de Divulgación: Generadores Eólicos (28 pp.)';

export interface WindSyllabusBlock {
  id: string;
  code: string;
  sourceLabel: 'BUN-CA' | 'INTI' | 'BUN-CA + INTI';
  pages: string;
  title: string;
  focusSummary: string;
  coreIntuition: string;
  formulas: { symbol: string; formula: string; meaning: string }[];
  cuyoContext: string;
  fieldTrap: string;
  topics: string[];
}

export const WIND_SYLLABUS_BLOCKS: WindSyllabusBlock[] = [
  {
    id: 'origen-recurso-cuyo',
    code: 'Módulo 1',
    sourceLabel: 'BUN-CA + INTI',
    pages: 'BUN-CA pp. 6–7, 41–42 · INTI pp. 4–5, 20–21',
    title: 'Origen Solar del Viento, Escalas Locales y Ley Cúbica v³',
    focusSummary:
      'Calentamiento diferencial terrestre (~0,25% de la energía solar), vientos geostróficos (>1.000 m) vs locales (<100 m), densidad del aire ρ y relación cúbica P ∝ v³.',
    coreIntuition:
      'La energía cinética por metro cúbico crece con v², pero como el caudal másico que atraviesa el rotor también crece con v, la potencia disponible escala con v³: duplicar la velocidad multiplica por 8 la potencia.',
    formulas: [
      {
        symbol: 'Potencia en el rotor',
        formula: 'P = ½ · ρ · A · v³ · η_global',
        meaning:
          'ρ estándar = 1,225 kg/m³ (15 °C, 1 atm); sistemas modernos alcanzan ~35% global (tope teórico Betz 59,3%).',
      },
      {
        symbol: 'Conversión INTI',
        formula: 'v [m/s] = v [km/h] / 3,6',
        meaning:
          'Umbral mínimo anual de pequeña eólica según INTI: >5 m/s (18 km/h); gran escala requiere ≥6 m/s.',
      },
    ],
    cuyoContext:
      'En valles andinos de San Juan y Mendoza (Calingasta, Iglesia, Malargüe), las brisas de valle/montaña suben por laderas soleadas de día y descienden de noche, generando recurso nocturno complementario al solar; la altura reduce ρ (~0,9–1,1 kg/m³).',
    fieldTrap:
      'Usar vientos medidos en aeropuerto o ciudades sin corregir altura de torre ni rugosidad; en cordillera debe recalcularse la densidad por altitud.',
    topics: [
      'Alisios planetarios (30° N–30° S), brisas mar-tierra y vientos de ladera/valle.',
      'Energía cinética específica ec = ½·ρ·v² [J/m³] y efecto de altitud/humedad en ρ.',
      'Umbrales operativos INTI: arranque 2–4 m/s, nominal ~10–12 m/s, furling/protección 15–20 m/s.',
      'Criterio Mapa Eólico Argentino SIG, datos SMN y campaña mínima de 1 año en mástil.',
    ],
  },
  {
    id: 'aerogenerador-subsistemas',
    code: 'Módulo 2',
    sourceLabel: 'BUN-CA + INTI',
    pages: 'BUN-CA pp. 8–10 · INTI pp. 8–13',
    title: 'Anatomía del Aerogenerador (9 Subsistemas) y Tablero BOS',
    focusSummary:
      'Palas de fibra de vidrio + poliéster/epoxi, generador de imanes permanentes/asincrónico, veleta, furling, sistema anti-torsión, torre arriostrada vs autoportante y resistencia de disipación.',
    coreIntuition:
      'Un pequeño aerogenerador nunca debe desconectarse en vacío bajo ráfagas: si queda sin carga eléctrica se embala mecánicamente; por eso el regulador deriva el excedente a una resistencia de disipación (dump load).',
    formulas: [
      {
        symbol: 'Referencias de escala',
        formula: '10 kW → Ø 7 m · 750 kW → Ø 24 m, torre 63 m',
        meaning:
          'Duplicar el diámetro del rotor cuadruplica el área barrida (A = π·D²/4) y la potencia captada.',
      },
      {
        symbol: 'Protección de giro',
        formula: 'Anillos rozantes + escobillas + freno manual',
        meaning:
          'Permiten orientación libre 360° sin retorcer los cables de bajada hacia el tablero.',
      },
    ],
    cuyoContext:
      'Las palas se fabrican en plástico reforzado con fibra de vidrio (PRFV) en lugar de acero para evitar interferencias electromagnéticas en radio/TV/microondas rurales y reducir peso en altura.',
    fieldTrap:
      'Olvidar la resistencia de disipación o usar inversores domésticos comunes de baja potencia sin protecciones anti-embalamiento ni rectificador adecuado.',
    topics: [
      'Bombas multipala (10–20 palas, alto par y bajas RPM) vs aerogeneradores eléctricos (2–3 palas rápidas).',
      'Sistemas de protección: plegado lateral/vertical de cola (furling), freno eléctrico, inercial o mecánico.',
      'Torres tubulares o reticuladas con vientos/muertos vs autoportantes con cimiento de hormigón.',
      'Tablero aislado (rectificador, regulador, banco 12/24/48 V CC, inversor 220 V 50 Hz) vs red (anti-isla).',
    ],
  },
  {
    id: 'emplazamiento-turbulencia-vegetacion',
    code: 'Módulo 3',
    sourceLabel: 'INTI',
    pages: 'INTI pp. 20–23',
    title: 'Emplazamiento, Burbuja Turbulenta (2H × 20H) e Índice de Vegetación',
    focusSummary:
      'Regla geométrica de Ehrlich sobre obstáculos, prioridad de la rosa de los vientos frecuente y estimación de recurso mediante Índice de Deformación Arbórea UFLO (00–07).',
    coreIntuition:
      'Cualquier obstáculo (casa o arboleda) de altura H genera una estela turbulenta que sube hasta 2H y se extiende 20H sotavento: poner la turbina dentro destruye su producción y fatiga las palas.',
    formulas: [
      {
        symbol: 'Burbuja turbulenta',
        formula: 'h_estela = 2H · L_barlovento = 2H · L_sotavento = 20H',
        meaning:
          'Cualquier cerro o cortina forestal a >150 m de distancia deja de computar como obstáculo directo.',
      },
      {
        symbol: 'Umbral vegetal UFLO',
        formula: 'Índice 03 (Deformación moderada) ≈ 5–6 m/s',
        meaning:
          'Indica el límite mínimo práctico para evaluar seriamente un proyecto de baja potencia.',
      },
    ],
    cuyoContext:
      'En zonas rurales cuyanas con cortinas de álamos (H = 12–15 m), la torre debe superar los 24–30 m si está dentro de 20H o ubicarse en descampado abierto a barlovento del sector predominante.',
    fieldTrap:
      'Orientar la instalación guiándose por tormentas excepcionales (Zonda eventual) en vez de analizar la rosa de vientos frecuentes diarios.',
    topics: [
      'Jerarquía INTI de fuentes: mástil in-situ → Mapa Eólico SIG → SMN → agro-estaciones → vegetación.',
      'Escala visual completa 00 (<3 m/s) a 07 (≥10 m/s aplastamiento completo).',
      'Lectura de rosa de vientos para descartar obstáculos solo en rumbos poco frecuentes.',
    ],
  },
  {
    id: 'dimensionado-curvas-rayleigh',
    code: 'Módulo 4',
    sourceLabel: 'BUN-CA + INTI',
    pages: 'INTI pp. 14–19 · BUN-CA pp. 11–13',
    title: 'Demanda del Hogar, Picos de Arranque, Rayleigh y Curva INTI Cutral Có',
    focusSummary:
      'Proceso en 4 etapas INTI, eficiencia energética previa, inventario de 5.020 Wh/día con picos de 5.236 W, EAP Rayleigh (>2.000 kWh/año) y ensayos normalizados con barras de incertidumbre.',
    coreIntuition:
      'Una turbina pequeña de ~750 W nominales genera 867 kWh/año en un sitio de 4 m/s, pero salta a 2.398 kWh/año a 6 m/s (+176% de energía): sin curva certificada bajo Rayleigh es imposible presupuestar bien.',
    formulas: [
      {
        symbol: 'Consumo caso INTI',
        formula: '5.020 Wh/día (150,6 kWh/mes) · Pico 5.236 W',
        meaning:
          'Heladera (400 W → 1.600 W arranque) y lavarropas (1.000 W → 3.000 W) definen la potencia de pico del inversor.',
      },
      {
        symbol: 'Factor de Capacidad',
        formula: 'FC = E_real / (P_nom · 8.760 h) × 100%',
        meaning:
          'Ejemplo BUN-CA Anexo 3: 6.000 kWh/año en equipo de 1 kW equivalen a FC = 68,5%.',
      },
    ],
    cuyoContext:
      'INTI probó 54 modelos nacionales (150 W a 10.000 W) en su Laboratorio de Cutral Có (Neuquén), evaluando curva de potencia, supervivencia ante ráfagas de 50 años y ruido acústico.',
    fieldTrap:
      'Dimensionar el inversor por la suma de potencias nominales (~1,8 kW) sin cubrir la corriente de arranque inductivo de motores (heladera/bomba/lavarropas >5,2 kW pico).',
    topics: [
      '4 medidas previas obligatorias: LED, apagar standby, etiqueta eficiencia A, aislación térmica.',
      'Autonomía de baterías en días consecutivos de calma eólica.',
      'Umbral BUN-CA: >10 kWh/día en aldea agrupada favorece mini-red eólica frente a FV individual.',
      'Los 3 criterios INTI de confiabilidad: clase de viento + EAP Rayleigh + garantía/postventa.',
    ],
  },
  {
    id: 'economia-ambiente-casos',
    code: 'Módulo 5',
    sourceLabel: 'BUN-CA + INTI',
    pages: 'BUN-CA pp. 14–25, 35–40 · INTI pp. 24–26',
    title: 'Economía LCOE, Impacto Hídrico/Territorial, Mercado y Casos Argentinos',
    focusSummary:
      'Evolución LCOE 1980–2000 (30 → 3–5 c/kWh), sensibilidad viento/escala/plazo financiero, huella hídrica (0,004 L/kWh), 1–5% uso real de suelo, eficiencia comparada y 4 experiencias argentinas reales.',
    coreIntuition:
      'Un parque eólico figura ocupando <8 ha/MW en planos, pero las torres y caminos ocupan físicamente solo 1–5% del terreno: el 95–99% restante continúa produciendo ganadería o cultivos sin competir con el agua dulce.',
    formulas: [
      {
        symbol: 'Sensibilidad viento AWEA',
        formula: '7,2 m/s (4,8 c/kWh) → 9,3 m/s (2,6 c/kWh)',
        meaning:
          'Un salto de recurso reduce −45% el costo nivelado; escalar de 3 MW a 51 MW lo baja de 5,9 a 3,6 c/kWh.',
      },
      {
        symbol: 'Huella hídrica',
        formula: 'Eólica 0,004 L/kWh vs Térmica 1–2 L/kWh',
        meaning:
          'Crítico para zonas áridas cuyanas y patagónicas donde el agua es recurso estratégico.',
      },
    ],
    cuyoContext:
      'Casos destacados en Argentina (INTI Cap. 5): ST Charger 600 W en Volcán Peteroa (Malargüe, Mendoza · CNEA, >2 años sin fallas en clima extremo andino) e híbrido eólico-solar 1.500 W + planta potabilizadora en Aguas Amargas (Malargüe).',
    fieldTrap:
      'Subestimar la baja potencia firme eólica en mercados eléctricos diseñados por mérito marginal o no negociar financiamiento >10 años (que reduce LCOE ~40%).',
    topics: [
      'CAPEX off-grid US$ 2.000–4.000/kW (turbina 25–50%), O&M 3–5%, baterías cada 3–5 años.',
      'Tabla BUN-CA 1980–2000: disponibilidad del 60% al 98%, tamaño medio 100 kW a 1.500 kW.',
      'Ruido a 250 m equivalente a heladera doméstica; mitigación de oscurecimiento (shadow flicker) y aves.',
      'Bomba de mecate (US$ 400–600, Nicaragua), Lavalle (700 W), Peteroa (600 W), San Julián (5 kW catódico) y Aguas Amargas.',
    ],
  },
];

// INTI Cap. 3 (p. 16) 4-person rural/peri-urban household inventory
export const INTI_HOUSEHOLD_LOAD_TEMPLATE: HouseholdApplianceItem[] = [
  {
    id: 'led-lamps',
    name: 'Lámparas bajo consumo / LED (11 W)',
    quantity: 10,
    nominalW: 11,
    surgeW: 11,
    hoursPerDay: 4,
  },
  {
    id: 'tv-led',
    name: 'Televisor LED',
    quantity: 1,
    nominalW: 100,
    surgeW: 100,
    hoursPerDay: 4,
  },
  {
    id: 'fridge',
    name: 'Heladera (compresor c/ pico arranque 4×)',
    quantity: 1,
    nominalW: 400,
    surgeW: 1600,
    hoursPerDay: 6,
  },
  {
    id: 'notebook',
    name: 'Notebook',
    quantity: 1,
    nominalW: 65,
    surgeW: 65,
    hoursPerDay: 4,
  },
  {
    id: 'drill',
    name: 'Taladro eléctrico (pico 3×)',
    quantity: 1,
    nominalW: 120,
    surgeW: 360,
    hoursPerDay: 1,
  },
  {
    id: 'washer',
    name: 'Lavarropas (motor c/ pico 3×)',
    quantity: 1,
    nominalW: 1000,
    surgeW: 3000,
    hoursPerDay: 1,
  },
  {
    id: 'chargers',
    name: 'Cargadores de celular',
    quantity: 10,
    nominalW: 10,
    surgeW: 10,
    hoursPerDay: 4,
  },
];

// INTI Cap. 3 (p. 17) Rayleigh Annual Energy table benchmark (~700 W Cutral Có reference curve)
export const INTI_RAYLEIGH_BENCHMARK = [
  { speedMs: 4, aepKwhYr: 867 },
  { speedMs: 5, aepKwhYr: 1658 },
  { speedMs: 6, aepKwhYr: 2398 },
  { speedMs: 7, aepKwhYr: 2990 },
  { speedMs: 8, aepKwhYr: 3424 },
  { speedMs: 9, aepKwhYr: 3713 },
  { speedMs: 10, aepKwhYr: 3878 },
  { speedMs: 11, aepKwhYr: 3942 },
];

// INTI Cap. 3 (p. 19) Measured Power Curve Shape (Cutral Có field lab sample, ~750 W peak + passive furling taper)
export const INTI_MEASURED_POWER_CURVE = [
  { v: 2, pW: 0, uncW: 0 },
  { v: 3, pW: 15, uncW: 10 },
  { v: 4, pW: 95, uncW: 22 },
  { v: 5, pW: 195, uncW: 30 },
  { v: 6, pW: 330, uncW: 40 },
  { v: 7, pW: 485, uncW: 52 },
  { v: 8, pW: 620, uncW: 60 },
  { v: 9, pW: 725, uncW: 68 },
  { v: 10, pW: 745, uncW: 72 },
  { v: 12, pW: 660, uncW: 65 },
  { v: 14, pW: 590, uncW: 58 },
  { v: 16, pW: 545, uncW: 54 },
  { v: 18, pW: 525, uncW: 52 },
  { v: 20, pW: 520, uncW: 50 },
];

// INTI Cap. 4 (p. 22, UFLO 2009) Vegetation Deformation Index
export interface VegetationIndexItem {
  code: string;
  label: string;
  speedRangeLabel: string;
  midSpeedMs: number;
  crownTiltDeg: number;
  viability: 'No viable' | 'Límite' | 'Viable' | 'Óptimo';
  morphologyNote: string;
}

export const VEGETATION_INDEX_SCALE: VegetationIndexItem[] = [
  {
    code: '00',
    label: 'Sin deformación',
    speedRangeLabel: '< 3 m/s',
    midSpeedMs: 2.5,
    crownTiltDeg: 0,
    viability: 'No viable',
    morphologyNote: 'Copa simétrica en todas direcciones; calma predominante.',
  },
  {
    code: '01',
    label: 'Deformación mínima',
    speedRangeLabel: '3 – 4 m/s',
    midSpeedMs: 3.5,
    crownTiltDeg: 6,
    viability: 'No viable',
    morphologyNote: 'Leve inclinación de ramillas finas en la punta de copa.',
  },
  {
    code: '02',
    label: 'Deformación suave',
    speedRangeLabel: '4 – 5 m/s',
    midSpeedMs: 4.5,
    crownTiltDeg: 14,
    viability: 'Límite',
    morphologyNote: 'Copa asimétrica incipiente orientada a sotavento.',
  },
  {
    code: '03',
    label: 'Deformación moderada',
    speedRangeLabel: '5 – 6 m/s',
    midSpeedMs: 5.5,
    crownTiltDeg: 24,
    viability: 'Viable',
    morphologyNote: 'Umbral de rentabilidad INTI: ramas claramente orientadas.',
  },
  {
    code: '04',
    label: 'Deformación completa',
    speedRangeLabel: '6 – 7 m/s',
    midSpeedMs: 6.5,
    crownTiltDeg: 35,
    viability: 'Viable',
    morphologyNote: 'Tronco recto con todas las ramas laterales barridas.',
  },
  {
    code: '05',
    label: 'Abanderamiento parcial',
    speedRangeLabel: '7 – 8 m/s',
    midSpeedMs: 7.5,
    crownTiltDeg: 46,
    viability: 'Óptimo',
    morphologyNote: 'Solo crecen brotes en el lado protegido a sotavento.',
  },
  {
    code: '06',
    label: 'Abanderamiento completo',
    speedRangeLabel: '8 – 9 m/s',
    midSpeedMs: 8.5,
    crownTiltDeg: 58,
    viability: 'Óptimo',
    morphologyNote: 'Fuerte poda natural a barlovento; forma de bandera marcada.',
  },
  {
    code: '07',
    label: 'Alfombramiento / Aplastamiento',
    speedRangeLabel: '≥ 10 m/s',
    midSpeedMs: 10.2,
    crownTiltDeg: 72,
    viability: 'Óptimo',
    morphologyNote: 'Arbustos rastreros pegados al suelo; requiere clase alta de ráfaga.',
  },
];

// BUN-CA Tabla 1 (p. 17) Evolution 1980 -> 2000
export const BUNCA_COST_EVOLUTION = [
  {
    year: '1980',
    availabilityPct: 60,
    capexUsdKw: 3000,
    avgSizeKw: 100,
    lcoeCentsKwh: 30,
  },
  {
    year: '1990',
    availabilityPct: 97,
    capexUsdKw: 1000,
    avgSizeKw: 500,
    lcoeCentsKwh: 6,
  },
  {
    year: '2000+',
    availabilityPct: 98,
    capexUsdKw: 950,
    avgSizeKw: 1500,
    lcoeCentsKwh: 4,
  },
];

// BUN-CA Anexo 3 (p. 37) Energy Conversion Efficiencies
export const CONVERSION_EFFICIENCY_TABLE = [
  { process: 'Turbina hidráulica / generador', range: '70% – 99%', note: 'Conversión mecánica directa de salto Q·H.' },
  { process: 'Motor eléctrico industrial', range: '80% – 95%', note: 'Alta eficiencia eléctrica a trabajo mecánico.' },
  { process: 'Calentador solar de agua', range: '50% – 65%', note: 'Conversión térmica directa sin ciclo intermedio.' },
  { process: 'Estufa de gas GLP (cocción)', range: '60% – 70%', note: 'Llama directa frente a 12–30% en fogón de leña.' },
  { process: 'Generador diésel estacionario', range: '30% – 45%', note: 'Limitado por ciclo termodinámico de Carnot.' },
  { process: 'Aerogenerador eléctrico moderno', range: '~35% (máx. Betz 59,3%)', note: 'Recurso gratuito; evita consumo de agua y combustible.' },
  { process: 'Automóvil / combustión móvil', range: '10% – 25%', note: 'Gran disipación térmica en escape y fricción.' },
  { process: 'Bombillo incandescente', range: '~5%', note: '95% se pierde en calor (reemplazo prioritario por LED).' },
];

export interface WindFieldCaseItem {
  id: string;
  location: string;
  provinceOrCountry: string;
  equipment: string;
  application: string;
  sourceDoc: string;
  keyTakeaway: string;
}

export const WIND_FIELD_CASES: WindFieldCaseItem[] = [
  {
    id: 'peteroa-cuyo',
    location: 'Volcán Peteroa · Malargüe',
    provinceOrCountry: 'Mendoza (Cordillera de Cuyo)',
    equipment: 'ST Charger 600 W + banco autónomo',
    application: 'Estación multiparamétrica sísmica y satelital (CNEA)',
    sourceDoc: 'INTI Cap. 5 (p. 24)',
    keyTakeaway:
      'Más de 2 años continuos con mínimo mantenimiento bajo viento intenso y frío extremo andino.',
  },
  {
    id: 'aguas-amargas-cuyo',
    location: 'Aguas Amargas · Malargüe',
    provinceOrCountry: 'Mendoza (Cuyo)',
    equipment: 'Electromecánica Bottino 1.500 W (Híbrido Eólico-Solar)',
    application: 'Electrificación + planta potabilizadora de agua (>5 familias)',
    sourceDoc: 'INTI Cap. 5 (p. 25)',
    keyTakeaway:
      'Alimenta bomba sumergible, cisterna, dosificador de cloro y caudalímetro demostrando sinergia eólica-FV.',
  },
  {
    id: 'san-julian',
    location: 'Puerto San Julián',
    provinceOrCountry: 'Santa Cruz (Patagonia)',
    equipment: 'Windearth 5.000 W c/ controlador chopper',
    application: 'Protección catódica anticorrosión en Gasoducto Gral. San Martín',
    sourceDoc: 'INTI Cap. 5 (p. 25)',
    keyTakeaway:
      'Inyecta corriente continua continua al ducto reemplazando tendidos extensos en zona aislada ventosa.',
  },
  {
    id: 'general-lavalle',
    location: 'General Lavalle',
    provinceOrCountry: 'Buenos Aires',
    equipment: 'Eolocal 700 W (torre rebatible c/ 5 bases y riendas)',
    application: 'Vivienda rural de 2 personas',
    sourceDoc: 'INTI Cap. 5 (p. 24)',
    keyTakeaway:
      'Montado en 1 sola jornada con camioneta 4×4; engrase de veleta y pivote con grasa de litio.',
  },
  {
    id: 'nicaragua-mecate',
    location: 'Proyectos Rurales Centroamérica',
    provinceOrCountry: 'Nicaragua (BUN-CA)',
    equipment: 'Aerobomba lenta multipala (10–20 palas) + bomba de mecate',
    application: 'Extracción de agua comunitaria y riego de huertas',
    sourceDoc: 'BUN-CA Cap. 5 (p. 11)',
    keyTakeaway:
      'Bajo CAPEX (US$ 400–600) y O&M local (US$ 30–70/año); prioriza alto par de arranque sobre RPM.',
  },
];

export interface ArgentineManufacturerItem {
  name: string;
  province: string;
  specialty: string;
}

// INTI Cap. 6 (p. 26) 15 National Manufacturers & Developers
export const ARGENTINE_WIND_MANUFACTURERS: ArgentineManufacturerItem[] = [
  { name: 'Aldar / Energía Eólica', province: 'Buenos Aires / Patagonia', specialty: 'Baja potencia rural' },
  { name: 'B&B / Eólica', province: 'Argentina', specialty: 'Equipos autónomos 12/24 V' },
  { name: 'Electromecánica Bottino', province: 'Mendoza / Cuyo', specialty: 'Híbridos eólico-solares 1,5 kW' },
  { name: 'Czerweny', province: 'Santa Fe', specialty: 'Generadores y electromecánica' },
  { name: 'Eolocal', province: 'Buenos Aires', specialty: 'Aerogeneradores 700 W torre rebatible' },
  { name: 'Fiasa', province: 'Bragado, Bs. As.', specialty: 'Molinos y bombeo multipala' },
  { name: 'Giacobone', province: 'Córdoba / Argentina', specialty: 'Baja potencia rural' },
  { name: 'IMPSA Wind', province: 'Mendoza (Cuyo)', specialty: 'Aerogeneradores gran escala (MW)' },
  { name: 'INVAP / Eólica', province: 'Río Negro', specialty: 'Desarrollo de media/baja potencia' },
  { name: 'Pampawind', province: 'La Pampa / Bs. As.', specialty: 'Pequeña eólica residencial' },
  { name: 'Segel', province: 'Argentina', specialty: 'Equipos autónomos y bombeo' },
  { name: 'ST Charger', province: 'Argentina', specialty: 'Cargadores eólicos extremos (600 W)' },
  { name: 'Tecnotrol', province: 'Argentina', specialty: 'Controladores, reguladores y tableros' },
  { name: 'Toba / Eólica', province: 'Argentina', specialty: 'Microgeneradores CC' },
  { name: 'Windearth', province: 'Patagonia / Bs. As.', specialty: 'Sistemas 5 kW y protección catódica' },
];

export interface WindWorkedProblem {
  id: string;
  manualRef: string;
  title: string;
  statement: string;
  givenData: string[];
  solutionSteps: string[];
  finalResult: string;
  engineeringLesson: string;
}

export const WIND_WORKED_PROBLEMS: WindWorkedProblem[] = [
  {
    id: 'wp-cubic-cuyo',
    manualRef: 'BUN-CA Cap. 3 & Anexo 4 (pp. 7, 41)',
    title: 'Efecto Cúbico y Altura Andina: Ø 7 m a 5 m/s vs 10 m/s en San Juan',
    statement:
      'Calculá la potencia eléctrica útil (η_global = 35%) de un aerogenerador de Ø 7 m operando a 1.000 m s. n. m. (15 °C) cuando la velocidad media sube de 5 m/s a 10 m/s.',
    givenData: ['D = 7 m (A = 38,48 m²)', 'Altitud 1.000 m (ρ ≈ 1,089 kg/m³)', 'η_global = 0,35 (BUN-CA)'],
    solutionSteps: [
      'Calcular densidad corregida en valle de altura: ρ = 101.325·e^(−0,0001185·1000) / (287,05·288,15) = 1,089 kg/m³.',
      'Potencia a v = 5 m/s: P₅ = 0,5 × 1,089 × 38,48 × 5³ × 0,35 = 917 W.',
      'Potencia a v = 10 m/s: P₁₀ = 0,5 × 1,089 × 38,48 × 10³ × 0,35 = 7.334 W (exactamente 8× mayor).',
    ],
    finalResult: '917 W a 5 m/s frente a 7,33 kW a 10 m/s; al nivel del mar (ρ = 1,225) entrega 8,25 kW.',
    engineeringLesson:
      'En proyectos cordilleranos de Cuyo nunca utilices tablas a nivel del mar sin corregir ρ por altitud y temperatura.',
  },
  {
    id: 'wp-ehrlich-wake',
    manualRef: 'INTI §4.3 (p. 23, Ehrlich 2010)',
    title: 'Emplazamiento detrás de Cortina Forestal en Oasis Productivo',
    statement:
      'Debés montar un aerogenerador de 1,5 kW a 95 m sotavento de una alameda de H = 11 m que corta los vientos predominantes.',
    givenData: ['Obstáculo H = 11 m', 'Distancia sotavento = 95 m (<150 m)', 'Zona de estela = 2H × 20H'],
    solutionSteps: [
      'Alcance de estela sotavento: L_sotavento = 20 × 11 m = 220 m (la torre a 95 m cae de lleno dentro del cono).',
      'Altura de la burbuja turbulenta: h_wake = 2 × 11 m = 22 m.',
      'Para salir de la turbulencia severa: elevar torre ≥ 24 m O trasladar el sitio a >220 m sotavento (o >22 m a barlovento).',
    ],
    finalResult: 'Se requiere torre ≥ 24 m o reubicar el mástil a barlovento / fuera del sector dominante.',
    engineeringLesson:
      'Ahorrar en 6 metros de caño dejando el rotor dentro de la burbuja de 2H reduce hasta 30–50% la energía anual y rompe rodamientos.',
  },
  {
    id: 'wp-inti-house',
    manualRef: 'INTI §3.3 (p. 16)',
    title: 'Balance de Demanda y Pico de Arranque de Vivienda de 4 Personas',
    statement:
      'Dimensioná el banco de baterías (3 días de calma, 24 V CC, DoD 55%) e inversor (220 V / 50 Hz) para el inventario estándar INTI de 4 personas.',
    givenData: ['Demanda diaria = 5.020 Wh/día', 'Potencia pico arranque = 5.236 W', 'Autonomía = 3 días · 24 V CC'],
    solutionSteps: [
      'Energía bruta requerida en banco (DoD 0,55, η_inv 0,90): E_banco = (5.020 × 3) / (0,55 × 0,90) = 30.424 Wh (30,4 kWh).',
      'Capacidad en amperios-hora a 24 V CC: C = 30.424 / 24 = 1.268 Ah (en 48 V baja a 634 Ah).',
      'Inversor senoidal 220 V / 50 Hz: potencia continua ≥ 1,2 × 1.895 W ≈ 2.300 W y capacidad de pico ≥ 5.500 W (para compresor heladera + motor lavarropas).',
    ],
    finalResult: 'Banco 48 V · ~650 Ah (o 24 V · 1.270 Ah) + inversor ≥ 2,5 kW continuos / 5,5 kW pico + dump load.',
    engineeringLesson:
      'Sin especificar la potencia pico de motores inductivos, la heladera dispara por sobrecarga el inversor al arrancar.',
  },
  {
    id: 'wp-rayleigh-viability',
    manualRef: 'INTI §3.4 (p. 17)',
    title: 'Decisión de Viabilidad por Curva Rayleigh (4 m/s vs 6 m/s)',
    statement:
      'Un productor rural de Valle Fértil necesita 2.000 kWh/año (≈167 kWh/mes). Evaluá el equipo de referencia INTI (~750 W) en dos sitios de 4 m/s y 6 m/s.',
    givenData: ['Demanda anual = 2.000 kWh/año', 'Tabla Rayleigh INTI (4 m/s → 867 kWh/año)', 'Sitio B = 6 m/s (2.398 kWh/año)'],
    solutionSteps: [
      'Con v_media = 4 m/s (Índice vegetación 02): genera solo 867 kWh/año (cubre apenas 43% de la demanda).',
      'Con v_media = 6 m/s (Índice vegetación 03–04): genera 2.398 kWh/año (+176% respecto a 4 m/s), superando el requerimiento anual con superávit del 20%.',
      'Verificar costo de inversión eólico vs fotovoltaico (<10 kWh/día) si el sitio no alcanza >5 m/s.',
    ],
    finalResult: 'Sitio a 4 m/s descartado para solo eólica; sitio a 6 m/s plenamente viable (>2.000 kWh/año).',
    engineeringLesson:
      'Apenas +2 m/s de velocidad media duplican casi 3 veces la energía anual entregada bajo distribución Rayleigh.',
  },
  {
    id: 'wp-bunca-cf',
    manualRef: 'BUN-CA Anexo 3 (p. 38)',
    title: 'Cálculo de Factor de Capacidad y Energía Real Anual',
    statement:
      'Un generador de 1 kW nominal produce 6.000 kWh medidos en un año calendario (caso ejemplo de BUN-CA). Calculá su factor de capacidad.',
    givenData: ['P_nom = 1 kW', 'Horas año = 8.760 h', 'Energía anual = 6.000 kWh'],
    solutionSteps: [
      'Generación teórica máxima continua: E_max = 1 kW × 8.760 h = 8.760 kWh/año.',
      'Factor de Capacidad: FC = (6.000 / 8.760) × 100% = 68,5% (valor excepcionalmente alto frente al promedio mundial 25–45%).',
    ],
    finalResult: 'Factor de Capacidad FC = 68,5%; útil para comparar tecnologías sin confundir potencia instalada con energía entregada.',
    engineeringLesson:
      'Nunca vendas energía anual multiplicando P_nom × 24 × 365: siempre aplicá el Factor de Capacidad local.',
  },
  {
    id: 'wp-bunca-water-land',
    manualRef: 'BUN-CA Cap. 7 (pp. 18–20)',
    title: 'Huella Territorial y Ahorro de Agua Dulce en Parque de 10 MW',
    statement:
      'Evaluá el impacto en superficie agropecuaria y agua consumida de un parque eólico de 10 MW (FC = 38%) frente a una central térmica equivalente (1,5 L/kWh).',
    givenData: ['P = 10 MW · <8 ha/MW nominales', 'Ocupación permanente 1%–5%', 'Agua eólica 0,004 vs térmica 1,5 L/kWh'],
    solutionSteps: [
      'Generación anual estimada: 10.000 kW × 8.760 h × 0,38 = 33.288.000 kWh/año (~33,3 GWh/año).',
      'Agua ahorrada al año: 33.288.000 × (1,5 − 0,004) = 49,8 millones de litros/año preservados.',
      'Superficie total abarcada: ≤ 80 ha; terreno ocupado físicamente por zapatas y caminos (~3%): 2,4 ha (quedan 77,6 ha libres para pastoreo o cultivo).',
    ],
    finalResult: 'Se ahorran ~50 millones de litros de agua por año y >95% del campo permanece productivo.',
    engineeringLesson:
      'La compatibilidad agro-ganadera y el consumo casi nulo de agua constituyen argumentos centrales en estudios de impacto ambiental (EIA).',
  },
];

export interface WindQuizQuestion {
  id: string;
  sectionRef: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const WIND_MASTERY_QUIZ: WindQuizQuestion[] = [
  {
    id: 'wq1',
    sectionRef: 'BUN-CA Cap. 3 (p. 7)',
    question:
      'Si la velocidad media del viento en un emplazamiento pasa de 4 m/s a 8 m/s (el doble), ¿qué ocurre con la potencia disponible del viento?',
    options: [
      'Se duplica (2×).',
      'Se cuadruplica (4×).',
      'Se multiplica por 8 veces (2³ = 8×).',
      'Aumenta apenas un 35% por el Límite de Betz.',
    ],
    correctIndex: 2,
    explanation:
      'La potencia eólica sigue la ley cúbica P = ½·ρ·A·v³: al duplicar v, la energía por segundo crece 2³ = 8 veces.',
  },
  {
    id: 'wq2',
    sectionRef: 'BUN-CA Cap. 4 (p. 8)',
    question:
      '¿Por qué los aerogeneradores modernos fabrican sus palas en fibra de vidrio con resinas (PRFV) en lugar de acero?',
    options: [
      'Porque el acero es demasiado liviano para girar a baja velocidad.',
      'Para evitar interferencia electromagnética con TV, radio, microondas y navegación aérea.',
      'Porque la fibra de vidrio duplica el Límite de Betz al 90%.',
      'Solo por razones estéticas de color.',
    ],
    correctIndex: 1,
    explanation:
      'BUN-CA Cap. 4 detalla que las palas metálicas generan ecos e interferencias electromagnéticas y sobrecargan el eje por su alto peso.',
  },
  {
    id: 'wq3',
    sectionRef: 'INTI Cap. 4 (p. 23)',
    question:
      'Según la regla de Ehrlich citada por el INTI, ¿cuánto abarca la burbuja de turbulencia detrás de un árbol o galpón de altura H = 10 m?',
    options: [
      'Sube hasta H (10 m) y llega hasta 5H (50 m) sotavento.',
      'Sube hasta 2H (20 m) y se extiende 2H barlovento y 20H (200 m) sotavento.',
      'Se disipa siempre a los 30 m sin importar la altura H.',
      'Afecta únicamente si el obstáculo está al Norte geográfico.',
    ],
    correctIndex: 1,
    explanation:
      'Un obstáculo de altura H crea turbulencia hasta 2H de alto, 2H por delante y 20H por detrás (si dista >150 m deja de influir).',
  },
  {
    id: 'wq4',
    sectionRef: 'INTI Cap. 2 (p. 11)',
    question:
      '¿Cuál es la función indispensable de la resistencia de disipación (dump load) en un sistema eólico autónomo con baterías?',
    options: [
      'Aumentar el voltaje de la red de 220 V a 380 V en invierno.',
      'Derivar la energía cuando la batería está llena o se corta la carga para impedir que el rotor se embale sin freno.',
      'Medir la velocidad del viento igual que un anemómetro.',
      'Reemplazar los diodos rectificadores dentro del generador.',
    ],
    correctIndex: 1,
    explanation:
      'Desconectar un aerogenerador en vacío bajo ráfagas lo deja sin torque resistente y provoca sobrevelocidad destructiva; el regulador deriva la carga a resistencias calefactoras/disipadoras.',
  },
  {
    id: 'wq5',
    sectionRef: 'INTI Cap. 4 (p. 22)',
    question:
      'Al inspeccionar árboles en campo con el Índice UFLO de deformación vegetal, ¿qué código marca el inicio práctico de un recurso viable (5–6 m/s)?',
    options: [
      'Índice 00 (Sin deformación).',
      'Índice 01 (Deformación mínima, 3–4 m/s).',
      'Índice 03 (Deformación moderada, 5–6 m/s).',
      'Solo sirve el Índice 07 de aplastamiento total.',
    ],
    correctIndex: 2,
    explanation:
      'El umbral mínimo anual de INTI (>5 m/s ≈ 18 km/h) coincide con el Índice 03 de deformación moderada de copa.',
  },
  {
    id: 'wq6',
    sectionRef: 'INTI Cap. 3 (p. 16)',
    question:
      'En el inventario doméstico argentino del INTI (5.020 Wh/día), ¿por qué la potencia pico supera los 5.200 W aunque la suma nominal sea ~1,8 kW?',
    options: [
      'Por pérdidas térmicas del cableado submarino.',
      'Por los picos de arranque inductivos de motores (heladera 1.600 W y lavarropas 3.000 W).',
      'Porque el inversor transforma 50 Hz en 400 Hz.',
      'Por un error de lectura de las lámparas LED.',
    ],
    correctIndex: 1,
    explanation:
      'Los motores de inducción demandan 3× a 4× su potencia nominal en los primeros segundos de arranque.',
  },
  {
    id: 'wq7',
    sectionRef: 'BUN-CA Cap. 5 (pp. 10–12)',
    question:
      '¿Qué diferencia clave separa una aerobomba mecánica (molino multipala) de un sistema de bombeo eléctrico eólico?',
    options: [
      'La aerobomba mecánica usa 10–20 palas (alto par a bajas RPM directo sobre el pozo), mientras el bombeo eléctrico permite colocar la turbina lejos, en la loma más ventosa.',
      'La aerobomba mecánica requiere obligatoriamente bancos grandes de baterías.',
      'El bombeo eléctrico solo funciona con 20 palas de acero.',
      'No existe ninguna diferencia operativa entre ambos.',
    ],
    correctIndex: 0,
    explanation:
      'El bombeo eléctrico transmite potencia por cable sin baterías, permitiendo ubicar la turbina en la cresta ventosa aunque el pozo esté en el bajo.',
  },
  {
    id: 'wq8',
    sectionRef: 'BUN-CA Cap. 5 (p. 12)',
    question:
      'Para electrificar viviendas rurales agrupadas, ¿a partir de qué consumo diario un sistema eólico centralizado suele resultar más competitivo que sistemas PV individuales?',
    options: [
      'Por debajo de 0,5 kWh/día.',
      'Por encima de 10 kWh/día totales (en zonas con buen viento).',
      'Solo cuando el consumo supera los 50.000 kWh/día.',
      'Nunca, porque la energía eólica siempre requiere paneles solares.',
    ],
    correctIndex: 1,
    explanation:
      'BUN-CA Cap. 5 señala que en comunidades agrupadas (>10 kWh/día) los sistemas eólicos centralizados o híbridos bajan el costo unitario frente a kits PV aislados.',
  },
  {
    id: 'wq9',
    sectionRef: 'BUN-CA Cap. 7 (pp. 18–19)',
    question:
      '¿Cuánta agua consume la generación eólica frente a una central termoeléctrica convencional y cuánto terreno ocupa permanentemente un parque?',
    options: [
      'Eólica consume 2 L/kWh de agua y ocupa 100% del campo sin permitir ganadería.',
      'Eólica consume ~0,004 L/kWh (vs 1–2 L/kWh térmica) y solo ocupa 1%–5% del terreno en bases/caminos.',
      'Ambas consumen exactamente 1 L/kWh.',
      'La eólica requiere 10 veces más agua de enfriamiento que una central a gas.',
    ],
    correctIndex: 1,
    explanation:
      'El parque convive con agricultura/ganadería (95–99% del suelo libre) y preserva agua dulce clave en regiones áridas.',
  },
  {
    id: 'wq10',
    sectionRef: 'INTI Cap. 5 (pp. 24–25)',
    question:
      '¿Qué experiencia real documentada por el INTI operó >2 años en Cuyo con mínimo mantenimiento y qué caso usó un híbrido eólico-solar para agua potable?',
    options: [
      'Ambas funcionaron en la ciudad de Rosario sin vientos.',
      'Volcán Peteroa (Malargüe · ST Charger 600 W CNEA) y Aguas Amargas (Malargüe · Bottino 1.500 W híbrido + potabilización).',
      'Únicamente turbinas nucleares de 500 MW.',
      'Solo bombas manuales sin electricidad.',
    ],
    correctIndex: 1,
    explanation:
      'Ambos casos en Malargüe (Mendoza) prueban el desempeño de equipos nacionales en condiciones andinas y microrredes híbridas de agua potable.',
  },
];
