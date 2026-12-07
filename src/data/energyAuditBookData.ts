// Knowledge Dataset extracted from:
// 1) ANDI / BCIE / GIZ (2015) — Manual para la Preparación de Auditorías Energéticas y Evaluación Financiera de Proyectos de EE (Vol. I Electricidad, 80 pp.)
// 2) MINEM / Fundación Vida Silvestre Argentina / IAPG (2017) — Uso Racional y Eficiente de la Energía: Material educativo para docentes (75 pp.)

export const AUDIT_MANUAL_REFERENCE =
  'ANDI / BCIE / GIZ (2015) — Manual para la Preparación de Auditorías Energéticas y Evaluación Financiera (Vol. I, 80 pp.)';
export const URE_DOCENTE_REFERENCE =
  'MINEM / Fundación Vida Silvestre / IAPG (2017) — Uso Racional y Eficiente de la Energía: Material Docente (75 pp.)';

export interface MatrixComparisonRow {
  source: string;
  argentinaPct: number;
  worldPct: number;
  color: string;
}

// MINEM / BEN 2015 vs IEA 2014 (MINEM p. 27)
export const MATRIX_ARGENTINA_VS_WORLD: MatrixComparisonRow[] = [
  { source: 'Gas Natural', argentinaPct: 55, worldPct: 21, color: '#0284C7' },
  { source: 'Petróleo', argentinaPct: 30, worldPct: 31, color: '#334155' },
  { source: 'Carbón Mineral', argentinaPct: 2, worldPct: 29, color: '#0F172A' },
  { source: 'Biomasa / Leña', argentinaPct: 2, worldPct: 10.5, color: '#65A30D' },
  { source: 'Hidráulica', argentinaPct: 4, worldPct: 2.4, color: '#0891B2' },
  { source: 'Nuclear', argentinaPct: 3, worldPct: 4.8, color: '#7C3AED' },
  { source: 'Otras Renovables (Sol/Viento)', argentinaPct: 4, worldPct: 1.3, color: '#D97706' },
];

export interface HistoricalMatrixPoint {
  year: string;
  biomassPct: number;
  coalPct: number;
  oilPct: number;
  gasPct: number;
  nuclearAndRenewPct: number;
}

// Historical transition & projection (MINEM p. 26)
export const HISTORICAL_WORLD_MATRIX: HistoricalMatrixPoint[] = [
  { year: '1850', biomassPct: 84, coalPct: 15, oilPct: 0, gasPct: 0, nuclearAndRenewPct: 1 },
  { year: '1900', biomassPct: 42, coalPct: 55, oilPct: 2, gasPct: 1, nuclearAndRenewPct: 0 },
  { year: '1950', biomassPct: 20, coalPct: 48, oilPct: 24, gasPct: 7, nuclearAndRenewPct: 1 },
  { year: '1990', biomassPct: 11, coalPct: 26, oilPct: 37, gasPct: 19, nuclearAndRenewPct: 7 },
  { year: '2014', biomassPct: 10.5, coalPct: 29, oilPct: 31, gasPct: 21, nuclearAndRenewPct: 8.5 },
  { year: '2040*', biomassPct: 9, coalPct: 23, oilPct: 27, gasPct: 24, nuclearAndRenewPct: 17 },
];

export interface SadiDemandPoint {
  hour: number;
  winterMw: number;
  summerMw: number;
}

// SADI Argentine daily demand curves (MINEM p. 35 — winter lighting/heating peak 19-20h vs summer HVAC late-afternoon & 21-23h peak)
export const SADI_DAILY_CURVES: SadiDemandPoint[] = [
  { hour: 0, winterMw: 15800, summerMw: 18600 },
  { hour: 2, winterMw: 14100, summerMw: 16900 },
  { hour: 4, winterMw: 13200, summerMw: 15800 },
  { hour: 6, winterMw: 13900, summerMw: 16100 },
  { hour: 8, winterMw: 16100, summerMw: 17300 },
  { hour: 10, winterMw: 17500, summerMw: 19000 },
  { hour: 12, winterMw: 17800, summerMw: 20200 },
  { hour: 14, winterMw: 17300, summerMw: 21300 },
  { hour: 16, winterMw: 17600, summerMw: 21600 },
  { hour: 18, winterMw: 18700, summerMw: 21000 },
  { hour: 19, winterMw: 20100, summerMw: 20700 },
  { hour: 20, winterMw: 20300, summerMw: 21100 },
  { hour: 21, winterMw: 19800, summerMw: 21900 },
  { hour: 22, winterMw: 18600, summerMw: 22100 },
  { hour: 23, winterMw: 17100, summerMw: 20400 },
];

// Residential Electricity Breakdown Argentina (MINEM p. 46)
export const ARG_RESIDENTIAL_ELECTRIC_BREAKDOWN = [
  { label: 'Heladeras y Freezers', pct: 32, color: '#0284C7', note: 'Operan 24/365; clase D vs A ahorra 290 kWh/año.' },
  { label: 'Iluminación', pct: 30, color: '#D97706', note: 'Recambio a LED clase A reduce hasta 70–80% el consumo.' },
  { label: 'Otros (Climatización, Agua, Lavado)', pct: 30, color: '#059669', note: 'Consigna 24 °C en verano evita +7% por cada °C inferior.' },
  { label: 'Electrodomésticos en Standby', pct: 8, color: '#DC2626', note: 'Consumo fantasma permanente (TV, decos, microondas, cargadores).' },
];

// Sectorial Final Energy & CO2/capita Benchmarks (MINEM p. 28)
export const ARG_SECTOR_DEMAND_PCT = [
  { sector: 'Transporte', pct: 30, color: '#0F172A' },
  { sector: 'Residencial', pct: 27, color: '#0284C7' },
  { sector: 'Industrial', pct: 24, color: '#D97706' },
  { sector: 'Agropecuario / Comercial / Público', pct: 19, color: '#059669' },
];

export const CO2_PER_CAPITA_BENCHMARK = [
  { country: 'EE.UU.', kgCo2PerCapita: 16218, color: '#DC2626' },
  { country: 'Rusia', kgCo2PerCapita: 10204, color: '#EA580C' },
  { country: 'Alemania', kgCo2PerCapita: 8931, color: '#D97706' },
  { country: 'Argentina (Matriz 55% Gas)', kgCo2PerCapita: 4477, color: '#0284C7' },
];

// UNSAM 2011 Summer Residential Natural Gas Composition (MINEM p. 19)
export const PILOT_LIGHT_BREAKDOWN = [
  { label: 'Calentamiento de agua útil', m3PerDay: 1.25, pct: 61, color: '#0284C7' },
  { label: 'Cocción de alimentos', m3PerDay: 0.30, pct: 15, color: '#059669' },
  { label: 'Piloto permanente (calefón/termo/estufas)', m3PerDay: 0.50, pct: 24, color: '#DC2626' },
];

// IRAM 7-Class Energy Efficiency Label Scale (MINEM pp. 62-63)
export const IRAM_EFFICIENCY_SCALE = [
  { grade: 'A+++', color: '#15803D', widthPct: 38, note: 'Máxima eficiencia vigente (heladeras/A.A. inverter/lavarropas).' },
  { grade: 'A++', color: '#16A34A', widthPct: 45, note: 'Muy bajo consumo anual; repago acelerado frente a equipos estándar.' },
  { grade: 'A+', color: '#22C55E', widthPct: 52, note: 'Línea eficiente recomendada por IRAM para uso continuo.' },
  { grade: 'A', color: '#65A30D', widthPct: 60, note: 'Referencia base eficiente (IRAM 62404-2 lámparas / 2404-3 / 62406).' },
  { grade: 'B', color: '#84CC16', widthPct: 68, note: 'Consumo moderado; aceptable solo en usos eventuales de bajas horas.' },
  { grade: 'C', color: '#EAB308', widthPct: 76, note: 'Consumo medio (ej. halógenas clase C vs LED clase A).' },
  { grade: 'D', color: '#F59E0B', widthPct: 84, note: 'Ineficiente para equipos 24h (heladera clase D consume +72% más que A).' },
  { grade: 'E / F / G', color: '#DC2626', widthPct: 96, note: 'Desperdicio crítico e inaceptable para compras nuevas o auditorías.' },
];

// Diagnostic Instruments from ANDI §1.1.8 (pp. 16-20)
export interface DiagnosticInstrumentCard {
  id: 'thermography' | 'vna' | 'luxmeter';
  title: string;
  modelRef: string;
  spectralOrPhysicalPrinciple: string;
  whatItDetects: string[];
  fieldCaution: string;
}

export const AUDIT_INSTRUMENTS: DiagnosticInstrumentCard[] = [
  {
    id: 'thermography',
    title: 'Cámara Termográfica Infrarroja',
    modelRef: 'Serie FLIR / Pseudocolor Térmico',
    spectralOrPhysicalPrinciple:
      'Captura radiación infrarroja emitida proporcional a T⁴ y asigna mapa pseudocolor sin contacto bajo carga operativa.',
    whatItDetects: [
      'Bornes flojos, empalmes sulfatados y desequilibrio entre fases en tableros BT/MT.',
      'Sobrecalentamiento de rodamientos y devanados en motores/compresores.',
      'Puntos calientes (hot-spots) y diodos bypass en corto dentro de strings FV.',
    ],
    fieldCaution:
      'Ajustar emisividad (ε ≈ 0,95 en cintas aislantes vs ε < 0,2 en barras de cobre pulidas) para no subestimar temperaturas.',
  },
  {
    id: 'vna',
    title: 'Analizador de Redes Eléctricas (SNA / VNA)',
    modelRef: 'Extech / Fluke 4V + 4I True RMS',
    spectralOrPhysicalPrinciple:
      'Registra ondas y fasores (SNA escala escalar vs VNA magnitud + ángulo φ) calculando potencia activa P, reactiva Q, aparente S, FP real y THD.',
    whatItDetects: [
      'Curva de carga horaria durante 7 días para ubicar picos facturados por potencia máxima.',
      'Sub/sobretensión (> ±5% nominal), desequilibrio de fases y flicker en arranques.',
      'Armónicos (THD) de rectificadores/variadores para dimensionar bancos con filtros antiresonantes.',
    ],
    fieldCaution:
      'Colocar pinzas de corriente respetando sentido de flujo (k→l) y verificar secuencia R-S-T antes de promediar.',
  },
  {
    id: 'luxmeter',
    title: 'Luxómetro de Campo con Filtro Espectral',
    modelRef: 'Sensor fotodiodo adaptado a curva fotópica (555 nm)',
    spectralOrPhysicalPrinciple:
      'A diferencia del piranómetro FV (espectro completo W/m²), incorpora filtro que solo pondera el espectro visible humano (1 W @ 555 nm = 683 lm).',
    whatItDetects: [
      'Niveles reales de iluminancia en lux (lm/m²) en escritorios, pasillos y líneas industriales.',
      'Cumplimiento legal laboral argentino (Ley 19.587 / Dec. 351/79 Anexo IV).',
      'Zonas sobre-iluminadas aptas para delamping o integración con sensores de luz natural.',
    ],
    fieldCaution:
      'Medir sobre el plano útil de trabajo a la altura real de tarea evitando hacer sombra con el cuerpo del auditor.',
  },
];

// ANDI Tabla 5: Typical Power Factor by Equipment (pp. 55-56)
export interface EquipmentPfRow {
  equipment: string;
  cosPhiRange: string;
  remark: string;
}

export const PF_EQUIPMENT_TABLE: EquipmentPfRow[] = [
  { equipment: 'Transformador en vacío (sin carga)', cosPhiRange: '0,10 – 0,15', remark: 'Corriente casi puramente magnetizante; evitar trafos sobredimensionados.' },
  { equipment: 'Soldador de arco eléctrico', cosPhiRange: '0,35 – 0,60', remark: 'Alta reactiva transitoria; requiere compensación local dedicada.' },
  { equipment: 'Fluorescente sin compensación', cosPhiRange: '0,40 – 0,60', remark: 'Balastos electromagnéticos viejos consumen el doble de corriente aparente.' },
  { equipment: 'Variador de velocidad CC (DC Drive)', cosPhiRange: '0,40 – 0,75', remark: 'Puente tiristorizado desplaza y distorsiona la corriente de red.' },
  { equipment: 'Motor de inducción (bajo carga parcial)', cosPhiRange: '0,70 – 0,85', remark: 'Cae bruscamente debajo de 75% de carga; dimensionar 5–15% reserva.' },
  { equipment: 'Variador de frecuencia CA (VFD PWM)', cosPhiRange: '0,95 – 0,97', remark: 'Etapa de enlace CC mantiene excelente FPD, vigilar THD armónico.' },
  { equipment: 'Calefactor / lámpara incandescente', cosPhiRange: '1,00', remark: 'Carga resistiva pura; sin desfase ni potencia reactiva Q.' },
];

// ANDI Tabla 1: Specific Lighting Area Recommendations (pp. 29-30)
export interface LightingRecommendationRow {
  area: string;
  recommendation: string;
  typicalPayback: string;
}

export const LIGHTING_AREA_GUIDE: LightingRecommendationRow[] = [
  { area: 'Pasillos y espacios 24 horas', recommendation: 'Prioridad 1: recambio inmediato a LED (alta utilización anual).', typicalPayback: '< 6 meses' },
  { area: 'Oficinas administrativas', recommendation: 'LED neutro/frío ~5000 K (alto CRI), balastos electrónicos y delamping.', typicalPayback: '1,0 – 2,0 años' },
  { area: 'Almacenes y naves industriales', recommendation: 'Sustituir campanas HID (400 W) por High-Bay LED (150–175 W) + presencia.', typicalPayback: '1,5 – 2,8 años' },
  { area: 'Sanitarios, depósitos y salas esporádicas', recommendation: 'Sensores de ocupación/movimiento (ahorro promedio ~50%).', typicalPayback: '< 1 año' },
  { area: 'Naves con luz diurna lateral/cenital', recommendation: 'Celdas fotoeléctricas y circuitos por línea de ventanas para apagar franjas.', typicalPayback: '1,0 – 1,8 años' },
];

// Real Financial Presets from ANDI Manual (Tablas 2, 3, 4, 6 + ABB)
export interface AuditFinancialPreset {
  id: string;
  name: string;
  manualRef: string;
  description: string;
  capexUsd: number;
  annualGrossSavingsUsd: number;
  annualOmUsd: number;
  years: number;
  discountRatePct: number;
  annualDegradationPct: number;
  publishedSummary: string;
}

export const AUDIT_FINANCIAL_PRESETS: AuditFinancialPreset[] = [
  {
    id: 'luz-y-energia',
    name: 'Caso "Luz y Energía" — 20 HID 400 W → LED 175 W',
    manualRef: 'ANDI Tabla 2 (pp. 30–31)',
    description: 'Reemplazo de 20 luminarias industriales HID 400 W por LED 175 W @ 208 V (-19.710 kWh/año a US$ 0,25/kWh).',
    capexUsd: 13824.88,
    annualGrossSavingsUsd: 4927.5,
    annualOmUsd: 0,
    years: 10,
    discountRatePct: 3,
    annualDegradationPct: 0,
    publishedSummary: 'Ahorro 19.710 kWh/año · Repago simple < 3 años · Alta rentabilidad y menor calor interno.',
  },
  {
    id: 'esperanza-vfd',
    name: 'Caso "Esperanza" — Variador VFD en Ventilador',
    manualRef: 'ANDI Fig. 11–12 & Tabla 3 (pp. 38–40)',
    description: 'Extractor industrial de 1.800 RPM reducido por lazo de presión (27–30 PSI) a 1.600 RPM (-4.000 kWh/año a US$ 0,25/kWh).',
    capexUsd: 2000,
    annualGrossSavingsUsd: 1000,
    annualOmUsd: 100,
    years: 5,
    discountRatePct: 3,
    annualDegradationPct: 0,
    publishedSummary: 'Ahorro 4.000 kWh/año · Repago ~2,2 años · Ley cúbica de ventilación reduce drásticamente el consumo.',
  },
  {
    id: 'pv-balance-neto',
    name: 'Caso "Balance Neto" — Planta FV 3,6 kWp On-Grid',
    manualRef: 'ANDI Tabla 6 (p. 62)',
    description: 'Sistema FV conectado a red de 3.600 Wp (486 kWh/mes a US$ 0,22/kWh) con degradación anual leve.',
    capexUsd: 10800,
    annualGrossSavingsUsd: 1283.04,
    annualOmUsd: 0,
    years: 20,
    discountRatePct: 4,
    annualDegradationPct: 0.5,
    publishedSummary: 'TIR ~10% · Payback ~9–10 años · Requiere cubrir primero medidas EE de repago < 3 años.',
  },
  {
    id: 'banco-ahorro-trafo',
    name: 'Caso "Banco Ahorro" — Cambio Trafo 500 → 150 kVA',
    manualRef: 'ANDI Tabla 4 (pp. 51–52)',
    description: 'Reemplazo anticipado de trafo sobredimensionado (pico 100 kVA, pérdida 7.300 → 1.369 kWh/año = 5.931 kWh/año).',
    capexUsd: 15000,
    annualGrossSavingsUsd: 1482.75,
    annualOmUsd: 0,
    years: 10,
    discountRatePct: 3,
    annualDegradationPct: 0,
    publishedSummary: 'Lección clave: a mitad de vida útil NO cierra en < 10 años; solo conviene pagando el diferencial al comprar equipo nuevo.',
  },
];

// Real Industrial Audit Case: Avícola Río Amarillo — AVIARIA (ANDI Cap. IV, pp. 63-65)
export interface AviariaActionRow {
  measure: string;
  category: 'Eficiencia' | 'Renovable' | 'Calidad / Seguridad';
  capexUsd: number;
  annualSavingsUsd: number;
  co2ReductionTonsYr: number;
  paybackYears: string;
  auditPriority: string;
}

export const AVIARIA_AUDIT_ACTIONS: AviariaActionRow[] = [
  {
    measure: 'Corrección de Factor de Potencia (banco de capacitores)',
    category: 'Eficiencia',
    capexUsd: 5825,
    annualSavingsUsd: 3640,
    co2ReductionTonsYr: 0,
    paybackYears: '1,60 años',
    auditPriority: '1° (Repago más rápido)',
  },
  {
    measure: 'Microcentral Hidráulica 8 kW en sitio',
    category: 'Renovable',
    capexUsd: 25000,
    annualSavingsUsd: 14226,
    co2ReductionTonsYr: 32,
    paybackYears: '1,75 años',
    auditPriority: '2° (Base continua 24 h)',
  },
  {
    measure: 'Biodigestor + Generación Biogás 30 kW (cama avícola)',
    category: 'Renovable',
    capexUsd: 210000,
    annualSavingsUsd: 76212,
    co2ReductionTonsYr: 563, // 173 energ. + 390 metano fugitivo evitado
    paybackYears: '3,0 años',
    auditPriority: '3° (Mitiga 563 tCO₂e/año)',
  },
  {
    measure: 'Cambio motor sobredimensionado de molino (-2,6 kW)',
    category: 'Eficiencia',
    capexUsd: 2952,
    annualSavingsUsd: 912,
    co2ReductionTonsYr: 1.9,
    paybackYears: '3,24 años',
    auditPriority: '4° (Ajuste de carga)',
  },
  {
    measure: 'Ahorradores de Gas LP en calefacción galpones (-1.260 lb/año)',
    category: 'Eficiencia',
    capexUsd: 2890,
    annualSavingsUsd: 734,
    co2ReductionTonsYr: 1.63,
    paybackYears: '3,9 años',
    auditPriority: '5° (Térmico avícola)',
  },
  {
    measure: 'Filtro de Armónicos + Sincronismo + Puesta a Tierra',
    category: 'Calidad / Seguridad',
    capexUsd: 24810, // 9000 + 11100 + 4710
    annualSavingsUsd: 0,
    co2ReductionTonsYr: 0,
    paybackYears: 'Obligatorio (Seguridad)',
    auditPriority: 'Mandatorio (Calidad y riesgo)',
  },
];

export interface UreAuditSyllabusBlock {
  id: string;
  code: string;
  sourceLabel: 'ANDI / BCIE / GIZ' | 'MINEM / FVSA / IAPG' | 'Integrado';
  pages: string;
  title: string;
  focusSummary: string;
  coreIntuition: string;
  formulas: { symbol: string; formula: string; meaning: string }[];
  cuyoContext: string;
  fieldTrap: string;
  topics: string[];
}

export const URE_AUDIT_SYLLABUS: UreAuditSyllabusBlock[] = [
  {
    id: 'matriz-cadena-ure',
    code: 'Módulo 1',
    sourceLabel: 'Integrado',
    pages: 'MINEM pp. 7–38 · ANDI pp. 8–12',
    title: 'Propiedades de la Energía, Matriz Argentina vs Mundo y Cadena de Pérdidas',
    focusSummary:
      'Conservación y degradación (energía útil vs pérdidas), matriz primaria nacional 55% gas vs mundo 31% petróleo + 29% carbón, red SADI 500–132 kV y curvas invierno/verano.',
    coreIntuition:
      'En una cadena térmica fósil convencional (60% gen + 5% tx + 25% dx + 20% uso final), cada 1 kWh ahorrado en el enchufe evita ~4,4 kWh de combustible primario quemado en usina.',
    formulas: [
      {
        symbol: 'Cadena eléctrica fósil',
        formula: 'η_cadena = 0,40 × 0,95 × 0,75 × 0,80 = 22,8%',
        meaning: 'ANDI Fig. 2: ~77% de la energía primaria se disipa antes de volverse luz o fuerza útil.',
      },
      {
        symbol: 'Conversión tep / Emisión AR',
        formula: '1 tep = 41,868 GJ · f_CO2 = 0,532 kg CO₂/kWh',
        meaning: 'IAE Argentina & MINEM p. 60 permiten unificar gas, electricidad y huella de carbono.',
      },
    ],
    cuyoContext:
      'En San Juan el pico veraniego vespertino/nocturno de aire acondicionado exige bajar carga térmica edilicia antes de ampliar transformadores de Energía San Juan.',
    fieldTrap:
      'Confundir el uso racional (hábito a costo cero: 24 °C, apagar standby 8% y piloto gas 24%) con eficiencia tecnológica (LED, inverter clase A, motor IE3).',
    topics: [
      '4 propiedades: se transforma, se conserva, se transfiere (conducción/convección/radiación), se degrada.',
      'Sector residencial argentino: Heladeras 32%, Iluminación 30%, Otros 30%, Standby 8%.',
      'Efecto piloto UNSAM: apagar piloto permanente ahorra 0,5 m³/día (~24% gas estival).',
      'Picos SADI: invierno 19–20 h (~20.300 MW) vs verano sostenido con cima 21–23 h.',
    ],
  },
  {
    id: 'auditoria-instrumental',
    code: 'Módulo 2',
    sourceLabel: 'ANDI / BCIE / GIZ',
    pages: 'ANDI §1.1.7–1.1.8, pp. 13–24',
    title: 'Metodología de Auditoría Energética e Instrumental de Campo',
    focusSummary:
      'Etapas de proyecto (Identificación → Factibilidad → Ejecución → Operación), análisis de facturas y uso de termografía FLIR, analizador de redes VNA y luxómetro Ley 19.587.',
    coreIntuition:
      'Medir 7 días con analizador de redes y cámara infrarroja convierte sospechas en una línea base cuantificable sin interrumpir la producción de la pyme.',
    formulas: [
      {
        symbol: 'Valor Actual Neto (VAN)',
        formula: 'VAN = −I + Σ [Q_n / (1 + r)^n]',
        meaning: 'ANDI Fórmula 1: un proyecto crea valor si VAN > 0 a la tasa de descuento r del cliente.',
      },
      {
        symbol: 'Eficacia luminosa humana',
        formula: '1 W @ 555 nm = 683,002 lm · E = Φ / Área [lux]',
        meaning: 'Fundamento físico del luxómetro fotópico bajo exigencias laborales de Ley 19.587.',
      },
    ],
    cuyoContext:
      'La Ley Nacional 19.587 de Higiene y Seguridad fija niveles mínimos de lux en bodegas, galpones y escuelas sanjuaninas; una auditoría nunca ahorra bajando debajo de norma.',
    fieldTrap:
      'Comparar facturas solo en pesos ($) distorsionados por inflación/subsidios en vez de auditar en kWh/mes, kW de demanda máxima, m³/mes y factor de potencia.',
    topics: [
      'Curva incertidumbre vs inversión: la EE cuesta menos estudiar e implementar que hidro/biogás.',
      'Analizador escalar SNA vs vectorial VNA: True RMS, armónicos THD, flicker y cos φ.',
      'Diferencia espectral entre piranómetro solar (W/m²) y luxómetro fotópico (lm/m²).',
      'Diagnóstico predictivo de tableros y rodamientos mediante termografía pseudocolor.',
    ],
  },
  {
    id: 'iluminacion-y-etiquetado-hogar',
    code: 'Módulo 3',
    sourceLabel: 'Integrado',
    pages: 'ANDI §3.1, pp. 25–31 · MINEM pp. 58–66',
    title: 'Iluminación Eficiente, Etiqueta IRAM y Ahorro Integral en Hogar',
    focusSummary:
      'IRC/CRI, temperatura TCC (2700 K vs 5000 K), incandescente (90% calor) vs LED, Tabla 1 por áreas, caso "Luz y Energía" y paquete MINEM 10 lámparas + heladera + A.A. (-1.147 kWh/año).',
    coreIntuition:
      'Reemplazar luminarias en áreas de operación continua (pasillos 24 h, galpones) reduce simultáneamente consumo eléctrico directo y carga térmica sobre el aire acondicionado.',
    formulas: [
      {
        symbol: 'Paquete hogar MINEM',
        formula: '10 lámparas (767) + Heladera D→A (290) + A.A. D→A (90) = 1.147 kWh/año',
        meaning: 'Evita 610 kg CO₂/año (MINEM p. 60) con repago directo de 1–3 años.',
      },
      {
        symbol: 'Reglas HVAC y gas hogar',
        formula: '−1 °C bajo 24 °C = +7% consumo · Filtro sucio = +10% · 50 kcal/h·m³',
        meaning: 'Abrir horno pierde 20% calor; heladera requiere 15 cm despeje trasero y burlete sano.',
      },
    ],
    cuyoContext:
      'En verano sanjuanino (>38 °C exteriores), mantener el aire acondicionado a 24 °C y filtros limpios tras viento Zonda evita picos del 25–38% extra en la factura.',
    fieldTrap:
      'Instalar tubos LED sin retirar o puentear el balasto electromagnético viejo cuando corresponde, desperdiciando potencia reactiva y acortando vida útil.',
    topics: [
      'IRC/CRI 90–100 vs TCC (2700–3500 K calidez hogar vs ≥5000 K productividad taller).',
      'Normativa argentina IRAM 62404-2 (lámparas), 62406 (A.A.), 2404-3 (heladeras clase ST), 2141-3.',
      'Caso real "Luz y Energía": 20 × 400 W HID → 175 W LED ahorra 19.710 kWh/año (<3 años).',
      'Gasodomésticos INTI 2009: llama azul, termotanque máx. 50 °C y reemplazo a los 15 años.',
    ],
  },
  {
    id: 'motores-vfd-trafos-fp',
    code: 'Módulo 4',
    sourceLabel: 'ANDI / BCIE / GIZ',
    pages: 'ANDI §3.2–3.3, pp. 32–56',
    title: 'Motores Eléctricos, Variadores VFD, Transformadores y Factor de Potencia',
    focusSummary:
      'Peso industrial 50–75% en motores, ciclo de vida 10 años (95% electricidad), velocidad sincrónica, bombas/ventiladores (Caso Esperanza VFD), trafos (Caso Banco Ahorro) y banco ABB Qc.',
    coreIntuition:
      'El precio de compra de un motor es solo 1% de su costo a 10 años frente a 95% de electricidad; corregir cos φ de 0,80 a 0,93 baja la corriente 14% y recorta pérdidas por efecto Joule un 26%.',
    formulas: [
      {
        symbol: 'Banco de capacitores ABB',
        formula: 'Q_c = P · (tan φ₁ − tan φ₂)',
        meaning: 'Ejemplo ABB 300 kW (0,80→0,93): Q_c = 108 kVAr; corriente baja de 452 A a 388 A.',
      },
      {
        symbol: 'Velocidad sincrónica y VFD',
        formula: 'n_s = 120·f / p · P_bomba ∝ (N / N_nom)³',
        meaning: 'En Argentina (50 Hz), 4 polos gira a 1.500 rpm (deslizamiento 1–6%); bajar 11% RPM ahorra ~30% potencia.',
      },
    ],
    cuyoContext:
      'En bodegas, fincas con bombeo de riego profundo y minería no metalífera de San Juan, bombas y extractores representan >55% de la carga de motores de inducción.',
    fieldTrap:
      'Cambiar prematuramente un transformador sano en media vida útil ("Banco Ahorro"): el VAN es negativo; la eficiencia de núcleo Fe se paga al especificar la compra inicial.',
    topics: [
      'Reserva ideal de motor 5–15%; >25% sobredimensionado o rebobinado deficiente (−2 a −4%) dispara pérdidas.',
      'Desbalance y variación de tensión más allá de ±5% (NEMA ±10%) recalientan estatores.',
      'Pérdidas en núcleo de acero al silicio 0,35 mm (Fe constante) vs devanado R·I² (Cu cuadrático).',
      'Criterio IE3: 10–75 HP con ≥2.500 h/año o <10/>75 HP con ≥4.500 h/año (repago 2–3 años).',
    ],
  },
  {
    id: 'finanzas-autoconsumo-casos',
    code: 'Módulo 5',
    sourceLabel: 'ANDI / BCIE / GIZ',
    pages: 'ANDI §3.4 & Cap. IV, pp. 56–66',
    title: 'Evaluación Financiera (VAN/TIR), Autoconsumo FV y Caso Industrial AVIARIA',
    focusSummary:
      'Arquitecturas aislada / balance neto / conmutada (<10 ms), caso FV 3,6 kWp, auditoría real Avícola Río Amarillo (8 medidas desde FP 1,6 años hasta biogás 30 kW) y reporte ejecutivo.',
    coreIntuition:
      'El auditor profesional prioriza en escalera: primero medidas de 1–2 años de repago (FP, VFD, LED) cuyo flujo financiero acelera el repago posterior de generación renovable (biogás, hidro, FV).',
    formulas: [
      {
        symbol: 'Prioridad financiera',
        formula: 'Payback = Inversión / Ahorro_anual · TIR = r tal que VAN(r) = 0',
        meaning: 'AVIARIA demuestra ordenamiento real: FP (1,6 a) → Microhidro (1,75 a) → Biogás (3,0 a) → Motor/Gas.',
      },
      {
        symbol: 'Criterio de decisión',
        formula: 'VAN > 0 ∧ TIR > r_descuento ∧ Requisitos seguridad PQ = Aprobado',
        meaning: 'Filtros armónicos y puesta a tierra no tienen payback monetario pero son obligatorios.',
      },
    ],
    cuyoContext:
      'La lógica de Balance Neto (ANDI §3.4) coincide con el régimen argentino Ley 27.424 de Usuario-Generador ya reglamentado en San Juan ante EPRE.',
    fieldTrap:
      'Prometer ahorros de generación FV sin haber descontado antes consumos reactivos multados, fugas ni horarios de demanda pico.',
    topics: [
      'Sistema FV aislado vs interconectado con Balance Neto vs conmutado rápido (<10 ms) con batería mínima.',
      'Auditoría AVIARIA: 96% de energía en galpones (85% ventilación) pasando de 44,8 a 100 MWh/año.',
      'Desglose de mitigación GEI: 563 tCO₂e/año en biogás al sumar captura de metano fugitivo.',
      'Medidas obligatorias sin payback directo: filtro de armónicos, sincronismo y puesta a tierra.',
    ],
  },
];

export interface AuditWorkedProblem {
  id: string;
  source: string;
  title: string;
  given: string;
  formula: string;
  steps: string[];
  finalAnswer: string;
}

export const URE_WORKED_PROBLEMS: AuditWorkedProblem[] = [
  {
    id: 'prob-abb-pf',
    source: 'ANDI p. 55 (Ejemplo ABB)',
    title: '1. Banco de Capacitores y Reducción de Corriente en Alimentador 480 V',
    given:
      'Una planta industrial demanda P = 300 kW trifásicos a V = 480 V con factor de potencia inicial cos φ₁ = 0,80 y busca corregir a cos φ₂ = 0,93.',
    formula: 'Q_c = P · (tan φ₁ − tan φ₂)  |  I = P / (√3 · V · cos φ)',
    steps: [
      'Obtener ángulos: φ₁ = arccos(0,80) = 36,87° (tan φ₁ = 0,750); φ₂ = arccos(0,93) = 21,57° (tan φ₂ = 0,395).',
      'Calcular potencia reactiva del banco: Q_c = 300 kW × (0,750 − 0,395) = 106,5 kVAr (escalón comercial 108 kVAr).',
      'Corriente inicial: I₁ = 300.000 / (1,732 × 480 × 0,80) = 451,0 A (≈ 452 A, requiere conductor 600 MCM).',
      'Corriente corregida: I₂ = 300.000 / (1,732 × 480 × 0,93) = 388,0 A (−14% de corriente y −26% de pérdidas I²·R; baja a conductor 500 MCM).',
    ],
    finalAnswer:
      'Banco de 108 kVAr reduce la corriente de 451 A a 388 A, recorta 26% las pérdidas en cables y elimina multas por cos φ < 0,90.',
  },
  {
    id: 'prob-luz-y-energia',
    source: 'ANDI Tabla 2 (pp. 30–31)',
    title: '2. Recambio de Iluminación Industrial ("Luz y Energía": 20 HID → LED)',
    given:
      '20 lámparas HID de 400 W operando 12 h/día (365 d) a US$ 0,25/kWh se reemplazan por 20 campanas LED de 175 W. Inversión = US$ 13.824,88; horizonte 10 años; tasa r = 3%.',
    formula: 'ΔE = N · (P_vieja − P_nueva) · h/año ÷ 1000  |  Payback = I / Flujo_anual',
    steps: [
      'Ahorro de potencia unitaria: 400 W − 175 W = 225 W por luminaria (4.500 W totales = 4,5 kW).',
      'Energía anual ahorrada: ΔE = 4,5 kW × (12 × 365 h) = 19.710 kWh/año.',
      'Ahorro económico anual: 19.710 kWh × US$ 0,25/kWh = US$ 4.927,50/año.',
      'Payback simple: 13.824,88 / 4.927,50 = 2,81 años (VAN descontado al 3% en 10 años = +US$ 28.208; TIR = 33,6%).',
    ],
    finalAnswer:
      'Ahorra 19.710 kWh/año (US$ 4.927,50/año) recuperando el capital en 2,81 años con VAN altamente positivo.',
  },
  {
    id: 'prob-esperanza-vfd',
    source: 'ANDI Fig. 11–12 & Tabla 3 (pp. 38–40)',
    title: '3. Variador de Frecuencia (VFD) en Extractor Industrial ("Esperanza")',
    given:
      'Ventilador a 1.800 RPM opera con presión estática de 27 PSI subiendo a 30 PSI en baja carga. Un VFD baja la velocidad a 1.600 RPM ahorrando 4.000 kWh/año (US$ 0,25/kWh). CAPEX = US$ 2.000; O&M = US$ 100/año; horizonte 5 años al 3%.',
    formula: 'P₂ / P₁ = (N₂ / N₁)³  |  Flujo_neto = Ahorro_bruto − O&M',
    steps: [
      'Relación de velocidades: 1.600 / 1.800 = 0,889 → relación teórica de potencia cúbica = (0,889)³ = 0,702 (−29,8% en eje).',
      'Flujo neto anual: (4.000 kWh × US$ 0,25) − US$ 100 O&M = US$ 900/año.',
      'Payback simple: US$ 2.000 / US$ 900 = 2,22 años.',
      'VAN a 5 años al 3%: −2.000 + 900 × [1 − (1,03)⁻⁵]/0,03 = −2.000 + 4.121,7 = +US$ 2.121,7 (TIR = 34,9%).',
    ],
    finalAnswer:
      'Reducción de apenas 200 RPM corta ~30% la potencia requerida y amortiza el VFD en ~2,2 años.',
  },
  {
    id: 'prob-minem-hogar',
    source: 'MINEM Argentina p. 60 & p. 66',
    title: '4. Auditoría Domiciliaria Integral IRAM (10 Lámparas + Heladera + A.A.)',
    given:
      'Vivienda argentina reemplaza 10 halógenas clase C (60 W) por LED clase A (18 W, 5 h/día), heladera D (690 kWh/año) → A (400 kWh/año) y aire A.A. D (520 kWh/año) → A (430 kWh/año). Factor de red = 0,532 kg CO₂/kWh.',
    formula: 'ΔE_total = ΔE_luz + ΔE_heladera + ΔE_AA  |  ΔCO₂ = ΔE_total × 0,532',
    steps: [
      'Iluminación: 10 × (60 − 18) W × 5 h/d × 365 d / 1.000 = 766,5 kWh/año (~767 kWh/año).',
      'Heladera clase D → A: 690 − 400 = 290 kWh/año.',
      'Aire acondicionado clase D → A: 520 − 430 = 90 kWh/año (sin contar recargo de +7%/°C si baja de 24 °C).',
      'Suma eléctrica total: 766,5 + 290 + 90 = 1.146,5 kWh/año (≈ 1.147 kWh/año) → 1.146,5 × 0,532 = 610 kg CO₂/año evitados.',
    ],
    finalAnswer:
      'Ahorro anual de 1.147 kWh/año y 610 kg CO₂/año equivalente a evitar cientos de metros cúbicos de gas quemados en central térmica.',
  },
  {
    id: 'prob-piloto-y-estufa',
    source: 'MINEM pp. 19, 64–65 (UNSAM / INTI)',
    title: '5. Eliminación de Piloto de Gas (UNSAM) y Dimensionado Térmico de Ambiente',
    given:
      'En verano un hogar argentino consume 1,25 m³/d en agua útil, 0,30 m³/d en cocción y 0,50 m³/d en piloto permanente. Además se desea calefaccionar un ambiente de 4 m × 5 m × 2,8 m de alto en zona templada.',
    formula: '%Piloto = C_piloto / C_total_verano  |  Potencia_kcal = Volumen [m³] × 50 kcal/(h·m³)',
    steps: [
      'Consumo total de gas en verano: 1,25 + 0,30 + 0,50 = 2,05 m³/día.',
      'Participación del piloto apagable: 0,50 / 2,05 = 24,4% del gas estival (182,5 m³/año desperdiciados).',
      'Volumen del ambiente a calefaccionar: V = 4 m × 5 m × 2,8 m = 56,0 m³.',
      'Capacidad térmica necesaria (regla 50 kcal/h·m³): Q = 56 × 50 = 2.800 kcal/h (tiro balanceado ~3.000 kcal/h).',
    ],
    finalAnswer:
      'Pasar a encendido electrónico ahorra 24,4% del gas en verano (182,5 m³/año) y la estufa correcta es de ~2.800–3.000 kcal/h.',
  },
  {
    id: 'prob-cadena-tco-motor',
    source: 'ANDI Fig. 2 & §3.2.1.4.4 (pp. 10, 36)',
    title: '6. Energía Primaria Evitada y Costo Total de Ciclo de Vida (TCO 10 años) de Motor',
    given:
      'Al eficientizar un motor de bombeo se ahorran 10.000 kWh/año en bornes (US$ 0,20/kWh). Cadena eléctrica fósil rinde 22,8% global. Por otro lado, un motor similar se compró en US$ 1.200 y representa el 1% de su costo a 10 años.',
    formula: 'E_primaria = E_útil / 0,228  |  TCO_10a = Compra / 0,01',
    steps: [
      'Ahorro en energía primaria en usina térmica: 10.000 kWh / 0,228 = 43.860 kWh térmicos evitados (~3,77 tep/año).',
      'Valor de compra del motor = 1% del TCO a 10 años → TCO total = US$ 1.200 / 0,01 = US$ 120.000.',
      'Distribución 10 años ANDI: Electricidad (95%) = US$ 114.000 · Mantenimiento (3%) = US$ 3.600 · Compra (1%) = US$ 1.200 · Ingeniería (1%) = US$ 1.200.',
    ],
    finalAnswer:
      'Cada 10 MWh ahorrados en eje evita ~43,9 MWh primarios; ahorrar 3% de energía en el motor supera 3 veces todo su precio de compra.',
  },
];

export interface UreQuizQuestion {
  id: string;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const URE_MASTERY_QUIZ: UreQuizQuestion[] = [
  {
    id: 'uq1',
    topic: 'Cadena de pérdidas eléctricas (ANDI Fig. 2)',
    prompt:
      'En una red alimentada por generación térmica fósil (60% pérdida gen., 5% tx, 25% dx, 20% uso final), ¿qué porcentaje aproximado de la energía primaria llega a trabajo útil?',
    options: ['65%', '40%', '23% (22,8% exacto)', '85%'],
    correctIndex: 2,
    explanation:
      '0,40 × 0,95 × 0,75 × 0,80 = 0,228 (~23%). Por eso cada kWh ahorrado en uso final evita ~4,4 kWh de combustible primario.',
  },
  {
    id: 'uq2',
    topic: 'Matriz Energética Argentina (MINEM p. 27)',
    prompt:
      'Según el Balance Energético Nacional incorporado en el manual MINEM, ¿cuál es el combustible predominante en la matriz energética primaria de Argentina?',
    options: [
      'Carbón mineral (55%)',
      'Gas natural (~52–55%) seguido por petróleo (30%)',
      'Energía nuclear (45%)',
      'Hidráulica (60%)',
    ],
    correctIndex: 1,
    explanation:
      'A diferencia del promedio mundial (liderado por petróleo 31% y carbón 29%), Argentina depende fuertemente del gas natural (~55%) y explica su menor emisión per cápita frente a EE.UU. o Alemania.',
  },
  {
    id: 'uq3',
    topic: 'Consumo residencial y piloto de gas (MINEM pp. 19 & 46)',
    prompt:
      '¿Qué porcentaje del consumo eléctrico residencial argentino absorbe el Standby y qué fracción del gas estival consume un piloto permanente (UNSAM 2011)?',
    options: [
      'Standby 8% eléctrico · Piloto 24% del gas estival',
      'Standby 1% eléctrico · Piloto 3% del gas estival',
      'Standby 32% eléctrico · Piloto 61% del gas estival',
      'Standby 20% eléctrico · Piloto 5% del gas estival',
    ],
    correctIndex: 0,
    explanation:
      'En Argentina el standby representa ~8% de la electricidad doméstica (y heladeras 32%, iluminación 30%), mientras que el piloto permanente (0,5 m³/d) alcanza 24% del gas domiciliario de verano.',
  },
  {
    id: 'uq4',
    topic: 'Factor de Potencia ABB (ANDI p. 55)',
    prompt:
      'Para corregir una carga trifásica de 300 kW desde cos φ₁ = 0,80 (tan φ₁ = 0,75) hasta cos φ₂ = 0,93 (tan φ₂ = 0,395), ¿qué banco de capacitores Q_c se necesita?',
    options: ['35 kVAr', '108 kVAr (exacto 106,5 kVAr)', '300 kVAr', '225 kVAr'],
    correctIndex: 1,
    explanation:
      'Q_c = P · (tan φ₁ − tan φ₂) = 300 × (0,75 − 0,395) ≈ 106,5 kVAr (banco comercial 108 kVAr), bajando la corriente de línea de 452 A a 388 A.',
  },
  {
    id: 'uq5',
    topic: 'Ciclo de vida de motores (ANDI §3.2.1.4.4)',
    prompt:
      'En un motor eléctrico industrial operando 10 años, ¿cómo se distribuye aproximadamente su costo total de ciclo de vida?',
    options: [
      '50% compra inicial y 50% electricidad',
      '95% electricidad, 3% mantenimiento, 1% compra y 1% ingeniería/logística',
      '70% compra, 20% mantenimiento y 10% electricidad',
      '60% mantenimiento y 40% electricidad',
    ],
    correctIndex: 1,
    explanation:
      'La electricidad representa el 95% del TCO a 10 años; por eso pagar un poco más por un motor IE3 o evitar un mal rebobinado (−2% a −4% rendimiento) es altamente rentable.',
  },
  {
    id: 'uq6',
    topic: 'Climatización y Uso Racional (MINEM p. 66)',
    prompt:
      'En verano, la temperatura eficiente recomendada para aire acondicionado es 24 °C. ¿Cuánto aumenta aproximadamente el consumo por cada 1 °C que se baja el termostato por debajo de 24 °C?',
    options: ['+1% por °C', '+7% por °C (y +10% adicional si el filtro está sucio)', '+25% por °C', 'No varía porque el compresor es todo/nada'],
    correctIndex: 1,
    explanation:
      'Cada grado por debajo de 24 °C suma ~7% de consumo eléctrico, y los filtros tapados agregan otro 10% al forzar el intercambio térmico.',
  },
  {
    id: 'uq7',
    topic: 'Instrumental de auditoría (ANDI §1.1.8)',
    prompt:
      '¿Cuál es la diferencia instrumental clave entre un luxómetro y un piranómetro solar?',
    options: [
      'No tienen diferencia; ambos miden W/m²',
      'El luxómetro incorpora filtro espectral ponderado al ojo humano (lux a ~555 nm), mientras el piranómetro mide energía total W/m²',
      'El luxómetro solo mide radiación infrarroja FLIR',
      'El piranómetro solo funciona en oficinas bajo Ley 19.587',
    ],
    correctIndex: 1,
    explanation:
      'Para auditar niveles laborales bajo Ley 19.587 se requiere un luxómetro fotópico, mientras el piranómetro mide irradiancia solar completa para sistemas FV.',
  },
  {
    id: 'uq8',
    topic: 'Velocidad sincrónica y VFD (ANDI §3.2)',
    prompt:
      '¿Cuál es la velocidad sincrónica de un motor de 4 polos conectado a la red eléctrica argentina (50 Hz) y qué ocurre al reducir la velocidad de un ventilador un 11% con VFD?',
    options: [
      '1.800 rpm · el consumo baja 11%',
      '1.500 rpm · el consumo cae ~30% por la ley cúbica de potencia (N₂/N₁)³',
      '3.000 rpm · el consumo sube 11%',
      '750 rpm · el consumo no cambia',
    ],
    correctIndex: 1,
    explanation:
      'n_s = 120·50 / 4 = 1.500 rpm en 50 Hz (1.800 rpm en 60 Hz). Como la potencia hidráulica/aerodinámica escala con el cubo de la velocidad, bajar ~11% las RPM recorta ~30% la potencia.',
  },
  {
    id: 'uq9',
    topic: 'Lección financiera de transformadores (ANDI Tabla 4 "Banco Ahorro")',
    prompt:
      '¿Qué concluyó el manual al evaluar el reemplazo anticipado de un transformador sano de 500 kVA (subutilizado a 100 kVA pico) por uno nuevo de 150 kVA?',
    options: [
      'Tiene payback de 6 meses y conviene cambiar todo trafo existente',
      'Resultó financieramente no rentable a mitad de vida útil: la alta eficiencia de transformadores se decide al comprar el equipo nuevo pagando solo el diferencial de precio',
      'Triplica el factor de potencia instantáneamente',
      'Elimina la necesidad de puesta a tierra',
    ],
    correctIndex: 1,
    explanation:
      'Pagar US$ 15.000 completos por cambiar un trafo en servicio arroja retorno muy largo; la mejora de núcleo se justifica en etapa de diseño o fin de vida pagando solo la diferencia entre 96% y 97,5% de eficiencia.',
  },
  {
    id: 'uq10',
    topic: 'Auditoría industrial real AVIARIA (ANDI Cap. IV)',
    prompt:
      'En la auditoría de Avícola Río Amarillo (AVIARIA), ¿cuál fue la medida de menor inversión inicial y repago más rápido (1,60 años) frente a generación renovable?',
    options: [
      'Biodigestor 30 kW (US$ 210.000)',
      'Corrección de Factor de Potencia (US$ 5.825 · ahorro US$ 3.640/año · payback 1,60 años)',
      'Instalación de filtro de armónicos (payback directo 1 año)',
      'Ahorradores de gas LP (3,9 años)',
    ],
    correctIndex: 1,
    explanation:
      'La corrección de FP recuperó el capital en 1,60 años, seguida de microhidro (1,75 a) y biogás (3,0 a); los filtros de armónicos y puesta a tierra no tienen payback económico pero son obligatorios por seguridad.',
  },
];
