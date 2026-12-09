import { ResourceLink } from './curriculumData';

export type SubjectVisualId =
  | 'imryd-report'
  | 'integral-trig'
  | 'heat-energy'
  | 'just-transition'
  | 'sadi-mix'
  | 'series-parallel-ac'
  | 'electrochem-n'
  | 'thermosiphon'
  | 'pvsyst-losses'
  | 'aea-unifilar'
  | 'cat3-safety'
  | 'cad-orthographic'
  | 'iv-temp-curve'
  | 'client-pitch'
  | 'gantt-cashflow'
  | 'biodigester-cn'
  | 'wind-cubic'
  | 'hydro-head'
  | 'heatpump-cop'
  | 'commissioning-dossier'
  | 'scada-pr'
  | 'ure-pareto'
  | 'bioclimatic-section'
  | 'ley-27424-flow'
  | 'ethics-tree'
  | 'datasheet-english'
  | 'iper-loto'
  | 'domotics-modbus'
  | 'esco-canvas'
  | 'capstone-trilogy';

export interface WorkedExample {
  title: string;
  scenario: string;
  steps: string[];
  result: string;
}

export interface SubjectEnrichment {
  visualId: SubjectVisualId;
  visualTitle: string;
  visualCaption: string;
  workedExample: WorkedExample;
  commonPitfall: string;
  regionalNote: string;
  unitTakeaways: string[];
  additionalResources: ResourceLink[];
}

export const SUBJECT_ENRICHMENTS: Record<string, SubjectEnrichment> = {
  'alfabetizacion-academica': {
    visualId: 'imryd-report',
    visualTitle: 'Arquitectura IMRyD de un Informe Técnico Renovable',
    visualCaption: 'Cómo ordenar datos medidos en campo para que cliente, distribuidora y docente aprueben sin objeciones.',
    workedExample: {
      title: 'Memoria descriptiva de 1 página para vivienda en Capital (San Juan)',
      scenario: 'Debés justificar ante un cliente por qué instalar 6 módulos de 550 W en lugar de 4.',
      steps: [
        'Objetivo: Cubrir el 85% de una demanda media de 390 kWh/mes registrados en la factura de Energía San Juan.',
        'Método: Aplicar recurso local 5,6 HSP/día y Performance Ratio conservador de 0,78 por calor estival.',
        'Resultado: 3,3 kWp × 5,6 HSP × 30 días × 0,78 ≈ 432 kWh/mes generados frente a 390 kWh/mes consumidos.',
      ],
      result: 'Conclusión respaldada con tabla de mediciones y cita a Ley 27.424 y Reglamento AEA 90364.',
    },
    commonPitfall: 'Escribir adjetivos vagos ("muy rentable", "ahorra muchísimo") sin declarar tarifa, HSP ni período de retorno en años.',
    regionalNote: 'Los legajos que se presentan en EPRE y municipios sanjuaninos exigen carátula normalizada, memoria de cálculo y citas exactas a IRAM/AEA.',
    unitTakeaways: [
      'Identificá datos garantizados (STC, IP65, Voc) dentro de hojas de fabricante antes de redactar.',
      'Cada afirmación del informe debe derivar de una medición o cálculo previo verificable.',
      'Citá número de sección AEA o artículo de ley para blindar el respaldo profesional.',
      'Sintetizá en 3 métricas clave al exponer frente a clientes: kWh/año, inversión y payback.',
    ],
    additionalResources: [
      {
        label: 'IRAM — Guía de Documentación Técnica y Normas Eléctricas',
        detail: 'Criterios argentinos de citación normativa y rótulos en memorias descriptivas.',
        url: 'https://www.iram.org.ar',
      },
    ],
  },
  'matematica-aplicada': {
    visualId: 'integral-trig',
    visualTitle: 'Área bajo la curva P(t) y Trigonometría de Sombras',
    visualCaption: 'La energía diaria es la integral (área) de la potencia en el tiempo; la distancia entre filas nace de cot(α).',
    workedExample: {
      title: 'Separación mínima entre filas de paneles en solsticio de invierno',
      scenario: 'Panel de 2,2 m de largo inclinado a β = 30° en San Juan (altura solar mínima α = 35° al mediodía del 21 de junio).',
      steps: [
        'Calcular altura vertical proyectada del módulo: h = 2,2 m × sen(30°) = 1,10 m.',
        'Aplicar sombra proyectada horizontal: d_sombra = h / tan(35°) = 1,10 / 0,7002 = 1,57 m.',
        'Sumar proyección propia del módulo: L_base = 2,2 m × cos(30°) = 1,91 m → paso total = 3,48 m.',
      ],
      result: 'Distancia mínima entre ejes de fila = 3,48 m para garantizar 0% de sombreado invernal a mediodía.',
    },
    commonPitfall: 'Confundir grados sexagesimales con radianes en la calculadora al calcular sen(30°) o tan(35°).',
    regionalNote: 'En latitud ~31,5° S (Gran San Juan), la inclinación óptima anual es ≈ 30° mirando al Norte geográfico.',
    unitTakeaways: [
      'Convertí siempre kWh/mes → kWh/día → kWp antes de elegir equipos.',
      'Modelá la pérdida anual del 0,55% con función exponencial (1 − 0,0055)^n.',
      'Aplicá seno y coseno para descomponer fuerzas de viento y alturas de sombra.',
      'Usá sistemas 2×2 cuando combinás banco solar + red o dos tarifas horarias.',
      'La desviación estándar de HSP invernal define cuántos días de autonomía necesitás.',
      'Sumá rectángulos horarios bajo una curva de demanda para obtener el consumo diario exacto.',
    ],
    additionalResources: [
      {
        label: 'GeoGebra Clásico (Gráficas y Trigonometría Interactiva)',
        detail: 'Herramienta gratuita en español para visualizar curvas exponenciales, senoidales y sombras.',
        url: 'https://www.geogebra.org',
      },
    ],
  },
  'fisica-aplicada': {
    visualId: 'heat-energy',
    visualTitle: 'Cadena de Conservación y Pérdidas Energéticas',
    visualCaption: 'La energía no se crea ni se destruye: cada etapa de conversión entrega trabajo útil más calor disipado.',
    workedExample: {
      title: 'Energía térmica para calentar 150 L de agua en San Juan',
      scenario: 'Agua entra de red a 16 °C en invierno y se requiere elevarla a 56 °C en un acumulador doméstico.',
      steps: [
        'Calcular salto térmico: ΔT = 56 °C − 16 °C = 40 °C (equivale a 40 K).',
        'Aplicar calor específico del agua (cp = 4,186 kJ/kg·°C) para m = 150 kg: Q = 150 × 4,186 × 40 = 25.116 kJ.',
        'Convertir a kWh sabiendo que 1 kWh = 3.600 kJ: E = 25.116 / 3.600 = 6,98 kWh térmicos.',
      ],
      result: 'Se necesitan 6,98 kWh útiles diarios; un colector solar térmico al 68% requiere 10,3 kWh incidentes (~2 m² en SJ).',
    },
    commonPitfall: 'Sumar kW (potencia instantánea) con kWh (energía acumulada) o afirmar que un equipo tiene rendimiento > 100% sin distinguir COP térmico.',
    regionalNote: 'La gran amplitud térmica cuyana (hasta 20 °C entre noche y día) exige validar dilataciones y aislación térmica.',
    unitTakeaways: [
      'Dominá los prefijos k (10³), M (10⁶), G (10⁹) y el paso directo de kJ a kWh (÷ 3.600).',
      'La energía cinética del viento crece con v², por eso el flujo de potencia crece con v³.',
      'Todo rendimiento real η = E_útil / E_entrada es menor a 1 en conversiones térmicas o eléctricas.',
      'Conducción en metales, convección en termosifones y radiación desde el sol actúan juntos.',
      'Solo fotones con energía ≥ banda prohibida (1,1 eV en Si) liberan electrones en la celda.',
      'Diferencia de potencial (V) impulsa la corriente (I) cerrando el puente hacia Electrotecnia.',
    ],
    additionalResources: [
      {
        label: 'HyperPhysics en Español — Energía y Termodinámica',
        detail: 'Mapas conceptuales claros de mecánica, calorimetría y radiación electromagnética.',
        url: 'http://hyperphysics.phy-astr.gsu.edu/hbasees/hframe.html',
      },
    ],
  },
  'tecnologia-ambiente-sociedad': {
    visualId: 'just-transition',
    visualTitle: 'Análisis de Ciclo de Vida (LCA) y Transición Justa',
    visualCaption: 'Comparación de huella de carbono por kWh generado y pilares de justicia energética territorial.',
    workedExample: {
      title: 'Balance de carbono evitado en comunidad rural de Valle Fértil',
      scenario: '20 viviendas reemplazan generadores diésel comunitarios (30.000 kWh/año) por microrred FV + baterías.',
      steps: [
        'Emisión diésel estimada (~0,85 kg CO₂/kWh): 30.000 × 0,85 = 25.500 kg CO₂/año.',
        'Huella LCA de FV + BESS (~0,05 kg CO₂/kWh amortizada en fabricación): 30.000 × 0,05 = 1.500 kg CO₂/año.',
        'Ahorro neto anual: 24 toneladas de CO₂ menos y eliminación de ruido y dependencia logística de combustible.',
      ],
      result: 'Impacto doble: descarbonización verificable y autonomía energética gestionada por cooperativa local.',
    },
    commonPitfall: 'Creer que las energías renovables tienen "impacto cero": requieren minería, logística y gestión de residuos al fin de vida.',
    regionalNote: 'San Juan combina desarrollo minero-industrial con alta radiación y comunidades rurales alejadas que demandan inclusión energética.',
    unitTakeaways: [
      'Comprendé por qué cada matriz energética responde a decisiones económicas y geopolíticas.',
      'Conectá las metas NDC argentinas con oportunidades reales de financiamiento climático.',
      'Evaluá el impacto completo (extracción, fabricación, operación 25 años y reciclado).',
      'Medí pobreza energética cuando un hogar destina >10% de sus ingresos a energía o sufre déficit térmico.',
      'Estructurá proyectos asociativos replicables desde economías sociales locales.',
    ],
    additionalResources: [
      {
        label: 'IPCC — Resúmenes para Responsables de Políticas (Español)',
        detail: 'Síntesis científica oficial sobre mitigación energética y transición justa.',
        url: 'https://www.ipcc.ch/languages-2/spanish/',
      },
    ],
  },
  'energias-renovables-intro': {
    visualId: 'sadi-mix',
    visualTitle: 'Despacho Argentino (SADI) y Factor de Planta Comparado',
    visualCaption: 'Cuántas horas equivalentes a plena carga entrega cada tecnología al año por cada MW instalado.',
    workedExample: {
      title: 'Energía anual esperada de 1 MW solar en San Juan vs Buenos Aires',
      scenario: 'Misma potencia instalada de 1 MWp, comparando Factor de Planta 29% (San Juan) vs 19% (Pampa Húmeda).',
      steps: [
        'Horas totales del año: 8.760 h.',
        'San Juan: E = 1 MW × 8.760 h × 0,29 = 2.540 MWh/año.',
        'Pampa Húmeda: E = 1 MW × 8.760 h × 0,19 = 1.664 MWh/año (+52,6% de producción en Cuyo).',
      ],
      result: 'La misma inversión de capital en San Juan amortiza mucho más rápido gracias al mayor factor de planta.',
    },
    commonPitfall: 'Comparar centrales por su potencia nominal en MW sin multiplicar por su Factor de Planta anual.',
    regionalNote: 'San Juan supera los 500 MW solares operativos (Ullum, Caucete, Tocota) con participación central de EPSE.',
    unitTakeaways: [
      'Distinguí Generación, Transporte en alta tensión, Distribución y Demanda en el SADI.',
      'Mapeá qué recurso lidera cada región argentina (solar en Cuyo/NOA, eólico en Patagonia).',
      'Manejá órdenes de magnitud: casa (3 kW), pyme (50 kW), parque provincial (45 MW).',
      'Explicá el derrumbe del LCOE solar que hoy hace más barato generar con sol que quemar gas.',
      'Identificá roles reales de CAMMESA, ENRE, EPRE provincial y EPSE.',
      'Definí desde 1° año qué perfil laboral te interesa (campo, diseño, O&M o gestión).',
    ],
    additionalResources: [
      {
        label: 'IRENA — Renewable Power Generation Costs (LCOE)',
        detail: 'Datos globales anuales de costos reales por tecnología renovable.',
        url: 'https://www.irena.org/Publications',
      },
    ],
  },
  'electrotecnia': {
    visualId: 'series-parallel-ac',
    visualTitle: 'Conexión Serie/Paralelo CC y Triángulo de Potencias CA',
    visualCaption: 'En serie se suman tensiones (V); en paralelo corrientes (I). En CA la potencia reactiva Q penaliza el cos(φ).',
    workedExample: {
      title: 'Arreglo de 10 paneles (550 W · Vmp 41,8 V · Imp 13,16 A) en 2 strings',
      scenario: 'Un inversor acepta hasta 500 V CC por MPPT y 30 A de corriente máxima.',
      steps: [
        'Probar 1 string de 10 en serie: Vmp_string = 10 × 41,8 V = 418 V (y Voc frío puede superar 540 V → riesgoso).',
        'Armar 2 strings paralelos de 5 paneles en serie (5S2P): Vmp = 5 × 41,8 V = 209 V; Imp = 2 × 13,16 A = 26,32 A.',
        'Potencia total del arreglo: P = 209 V × 26,32 A = 5.501 Wp, dentro de rango seguro de tensión e intensidad.',
      ],
      result: 'Configuración 5S2P segura: 209 V CC nominales, 26,32 A y 5,5 kWp sin riesgo de sobretensión invernal.',
    },
    commonPitfall: 'Conectar 10 paneles en serie mirando solo Vmp sin verificar que Voc a 0 °C supera la tensión máxima del inversor y lo quema.',
    regionalNote: 'Las heladas matinales de invierno en San Juan (−2 °C) elevan Voc ~10% sobre STC (25 °C); siempre verificá Voc_frío.',
    unitTakeaways: [
      'Usá la Ley de Ohm como reflejo automático y distinguí valor medio, rectificado y RMS verdadero.',
      'Aplicá leyes de Kirchhoff y Kennelly Y↔Δ para resolver mallas desequilibradas (secuencímetro).',
      'Serie multiplica voltaje; paralelo multiplica corriente; trifásica ahorra 75% de cobre frente a 1φ.',
      'Manejá polaridad estricta y protecciones especiales en CC (no hay cruce por cero).',
      'Distinguí sistemas 380/220 V 50 Hz, armónicos 3k homopolares en neutro y Factor K de trafos.',
      'Corregí cos(φ) y distinguí FPD de FP real = P/S usando Blondel, Aaron y Boucherot.',
      'Determiná circuito Kapp (R_Fe, L_m, R_Cu, L_f) con ensayos de vacío/corto e histéresis B–H.',
      'Coordiná térmica + diferencial 30 mA + SPD y nunca dejes abierto el secundario de un TI.',
    ],
    additionalResources: [
      {
        label: 'Conceptos Básicos de Electrotecnia — Dr. Ing. Hernán E. Tacca (FIUBA / UBA, 2020)',
        detail: 'Libro completo (236 pp. PDF, acceso público FIUBA): ondas, fasores, trifásica, armónicos IEEE 1459, Aaron/Boucherot, Clarke/Park, transformadores y Steinmetz.',
        url: 'https://campusgrado.fi.uba.ar/pluginfile.php/134516/mod_folder/content/0/Conceptos%20B%C3%A1sicos%20de%20Electrotecnia_Tacca.pdf',
      },
      {
        label: 'All About Circuits — Libro Abierto de Electrotecnia',
        detail: 'Manual técnico gratuito de circuitos CC, CA, trifásica y máquinas eléctricas.',
        url: 'https://www.allaboutcircuits.com/textbook/',
      },
    ],
  },
  'quimica-aplicada': {
    visualId: 'electrochem-n',
    visualTitle: 'Electroquímica LiFePO₄, Electrólisis H₂ y Ciclo de Nitratos/NOx',
    visualCaption: 'Intercambio iónico en baterías, disociación del agua y control químico de nitrógeno en biodigestión y calderas.',
    workedExample: {
      title: 'Banco LiFePO₄ 48 V · 150 Ah y control de nitratos/amonio en digestato',
      scenario: 'Dimensionar energía útil nocturna de batería (DoD 85%) y valorar biofertilizante de biogás.',
      steps: [
        'Energía nominal del banco: E_nom = 48 V × 150 Ah = 7.200 Wh (7,2 kWh).',
        'Energía útil con DoD 85% y eficiencia inversor 94%: E_útil = 7,2 × 0,85 × 0,94 = 5,75 kWh.',
        'En química de biomasa, la digestión anaeróbica conserva el nitrógeno orgánico como amonio/nitratos aprovechables y evita picos de temperatura >1.200 °C que forman NOx en calderas.',
      ],
      result: '5,75 kWh reales de respaldo nocturno + criterio químico para evitar corrosión, CO y emisiones NOx.',
    },
    commonPitfall: 'Usar 100% de capacidad nominal de batería plomo-ácido (destruye las placas en meses; su DoD útil es ≤ 50% frente a 80–90% en LiFePO₄).',
    regionalNote: 'La dureza cálcica del agua de pozo y red en San Juan exige intercambiadores de doble circuito con glicol o ánodos de sacrificio.',
    unitTakeaways: [
      'Relacioná enlaces y valencias con la estabilidad química de materiales expuestos al sol.',
      'Balanceá reacciones para calcular aire necesario y evitar combustión incompleta (CO).',
      'Controlá relación aire/combustible y temperatura para minimizar CO y óxidos de nitrógeno (NOx).',
      'Diferenciá química LiFePO₄ (más ciclos y seguridad térmica) frente a NMC y plomo-ácido.',
      'Prevení corrosión galvánica aislando perfilería de aluminio respecto a acero galvanizado.',
      'Medí dureza total (ppm CaCO₃) antes de recomendar colectores térmicos directos.',
    ],
    additionalResources: [
      {
        label: 'Battery University — Química de Litio y Plomo-Ácido',
        detail: 'Referencia técnica exhaustiva sobre ciclos, DoD, temperatura y BMS en baterías.',
        url: 'https://batteryuniversity.com',
      },
    ],
  },
  'energia-solar-termica': {
    visualId: 'thermosiphon',
    visualTitle: 'Circuito Termosifón y Curva de Eficiencia del Colector',
    visualCaption: 'El agua caliente asciende por menor densidad hacia el tanque superior; η cae al aumentar (Tm − Ta)/G.',
    workedExample: {
      title: 'Termotanque solar para familia tipo (4 personas) en San Juan',
      scenario: 'Consumo = 50 L/persona/día a 50 °C (200 L/día totales); agua de red promedio anual 16 °C.',
      steps: [
        'Demanda térmica diaria: Q = 200 kg × 4,186 kJ/(kg·°C) × (50 − 16) / 3.600 = 7,91 kWh/día.',
        'Con irradiación invernal en plano inclinado ~4,2 kWh/m²·día y rendimiento promedio η = 0,62:',
        'Área requerida en invierno: A = 7,91 / (4,2 × 0,62) ≈ 3,04 m² (o equipo de 20–24 tubos de vacío con tanque 200–240 L).',
      ],
      result: 'Equipo de 200–240 L con ~3 m² de captación orientado al Norte a 40° (favoreciendo invierno) cubre >80% anual.',
    },
    commonPitfall: 'Instalar el equipo a 15° para verano o sin válvula mezcladora termostática (en enero el agua supera 85 °C y puede quemar).',
    regionalNote: 'El polvo de viento Zonda exige limpieza trimestral de tubos/vidrio y protección contra granizo con malla antigranizo calibrada.',
    unitTakeaways: [
      'Inclinación = latitud + 10° (~41° en San Juan) prioriza la demanda crítica invernal.',
      'Tubos de vacío reducen pérdidas por convección frente a placa plana en días fríos ventosos.',
      'El termosifón requiere que la base del tanque quede ≥ 30 cm por encima del colector.',
      'Revisá ánodo de magnesio cada 12 meses para evitar corrosión del tanque interno.',
      'Dimensioná 45–60 L/persona/día y nunca subdimensiones cañerías de purga/aireación.',
      'Integrá resistencia eléctrica con termostato horario o caldera modulante de respaldo.',
      'Cumplí requisitos IRAM 210002 y normas de seguridad hidráulica (válvula P&T).',
    ],
    additionalResources: [
      {
        label: 'IDAE — Guía Técnica de Energía Solar Térmica',
        detail: 'Manual oficial gratuito de dimensionado de ACS, pérdidas y circuitos hidráulicos.',
        url: 'https://www.idae.es',
      },
    ],
  },
  'informatica-aplicada': {
    visualId: 'pvsyst-losses',
    visualTitle: 'Diagrama de Pérdidas Simuladas (STC 100% → PR Real)',
    visualCaption: 'Cómo las planillas y PVsyst descuentan sombreado, temperatura, suciedad, cableado e inversor.',
    workedExample: {
      title: 'Cascada de pérdidas en planilla para sistema de 5 kWp en San Juan',
      scenario: 'Irradiación anual en plano inclinado = 2.080 kWh/m²; energía bruta ideal = 10.400 kWh/año.',
      steps: [
        'Descontar suciedad/polvo cuyano (−3%) y sombreado cercano (−2%): quedan 9.885 kWh.',
        'Descontar pérdidas térmicas por calor estival (−9,5%) y desajuste/cableado CC (−2,5%): quedan 8.722 kWh.',
        'Descontar eficiencia media de inversor y cableado CA (−3,5%): energía neta inyectada = 8.417 kWh/año.',
      ],
      result: 'Performance Ratio resultante PR = 8.417 / 10.400 = 80,9% (1.683 kWh/kWp·año realistas).',
    },
    commonPitfall: 'Aceptar el cálculo por defecto de un software sin ajustar el albedo desértico, la suciedad local o la temperatura real de techo.',
    regionalNote: 'Usar archivos meteorológicos TMY de San Juan (NASA POWER / PVGIS) mejora la precisión frente a promedios nacionales genéricos.',
    unitTakeaways: [
      'Estructurá hojas de cálculo con celdas de entrada separadas de fórmulas y validaciones.',
      'Leé balances de pérdidas de PVsyst para detectar cuellos de botella antes de comprar.',
      'Exportá presupuestos versionados en PDF con gráficos claros de generación mes a mes.',
      'Analizá curvas horarias (8.760 horas) para dimensionar autoconsumo sin excedentes excesivos.',
    ],
    additionalResources: [
      {
        label: 'EU PVGIS — Calculadora y Series Horarias Gratuitas',
        detail: 'Base satelital gratuita para descargar radiación mensual y horaria de San Juan.',
        url: 'https://re.jrc.ec.europa.eu/pvg_tools/en/',
      },
    ],
  },
  'instalaciones-electricas': {
    visualId: 'aea-unifilar',
    visualTitle: 'Esquema Unifilar Normativo AEA 90364 con Inyección FV',
    visualCaption: 'Cadena de protecciones CC (fusible + SPD + seccionador) y CA (termomagnética + diferencial + PAT).',
    workedExample: {
      title: 'Selección de cable y protección térmica para circuito de inversor 5 kW',
      scenario: 'Inversor monofásico 5 kW a 220 V CA ubicado a 25 m del tablero principal; corriente máxima nominal = 22,7 A.',
      steps: [
        'Aplicar factor de seguridad continuo 1,25 × 22,7 A = 28,4 A → seleccionar llave termomagnética curva C de 32 A.',
        'Elegir cable unipolar/subterráneo IRAM capaz de soportar ≥ 32 A (6 mm² soporta ~36–41 A según tendido).',
        'Verificar caída de tensión: ΔV = (2 × 0,0175 × 25 × 22,7) / 6 = 3,31 V → 1,50% (< 3% máximo permitido).',
      ],
      result: 'Cable 6 mm² Cu + PIA bipolar 32 A + Disyuntor Diferencial 40 A / 30 mA + descarga a tierra < 10 Ω.',
    },
    commonPitfall: 'Colocar el seccionador o la termomagnética solo sobre la fase dejando el neutro conectado, o usar llaves CA en el lado de corriente continua.',
    regionalNote: 'Energía San Juan y el EPRE exigen punto de seccionamiento visible o accesible y protección anti-isla certificada IEC 62116.',
    unitTakeaways: [
      'Aplicá AEA 90364 Parte 7 Sección 771 (viviendas) y Sección 712 (sistemas FV).',
      'Dimensioná el cable siempre por 3 criterios: corriente admisible, caída de tensión y cortocircuito.',
      'Respetá selectividad para que dispare primero la protección del ramal fallado y no todo el edificio.',
      'Medí la resistencia de jabalina con telurímetro; nunca uses caños de agua o gas como tierra.',
      'Identificá cartel de "Atención: Doble Alimentación (Red + Solar FV)" en el tablero principal.',
      'Implementá las 5 reglas de oro de seguridad eléctrica antes de intervenir tableros.',
    ],
    additionalResources: [
      {
        label: 'AEA — Asociación Electrotécnica Argentina',
        detail: 'Referencias oficiales sobre el Reglamento AEA 90364 y sección 712 para FV.',
        url: 'https://www.aea.org.ar',
      },
    ],
  },
  'practica-profesionalizante-1': {
    visualId: 'cat3-safety',
    visualTitle: 'Conexión Segura de Multímetro CAT III y Pinza Amperométrica',
    visualCaption: 'Tensión en paralelo sobre bornes; corriente sin abrir circuito abrazando un único conductor activo.',
    workedExample: {
      title: 'Diagnóstico seguro de falla en tablero de prueba CC/CA',
      scenario: 'Un string de prueba no entrega potencia al regulador MPPT.',
      steps: [
        'Colocar guantes dieléctricos/gafas y verificar multímetro en categoría ≥ CAT III 600 V (o 1000 V CC).',
        'Medir Voc en circuito abierto en bornes positivo/negativo: lectura 0 V indica fusible abierto o ficha MC4 floja.',
        'Medir corriente bajo carga abrazando con la pinza amperométrica CC un solo cable (nunca ambos juntos, pues se anulan).',
      ],
      result: 'Falla localizada en ficha MC4 mal crimpada sin exponerse a arco eléctrico ni cortocircuito.',
    },
    commonPitfall: 'Dejar las puntas conectadas en el borne "10 A" y medir tensión en paralelo sobre un tomacorriente (provoca cortocircuito instantáneo).',
    regionalNote: 'Las prácticas de taller en C.E.N.T. 18 entrenan lecturas reales en tableros didácticos antes de salir a obras en año 2 y 3.',
    unitTakeaways: [
      'Comprobá siempre el rango y borne del multímetro antes de apoyar puntas sobre tensión.',
      'Documentá polaridad (+ rojo / − negro) y torque de apriete en borneras para evitar puntos calientes.',
      'Registrá observaciones de visitas técnicas en bitácora estandarizada (equipamiento, protecciones, hallazgos).',
    ],
    additionalResources: [
      {
        label: 'Fluke — Guías de Seguridad Eléctrica y Multímetros',
        detail: 'Manuales gratuitos en español sobre categorías CAT II/III/IV y uso de pinza amperométrica.',
        url: 'https://www.fluke.com/es-ar/informacion/blog/seguridad',
      },
    ],
  },
  'representacion-grafica': {
    visualId: 'cad-orthographic',
    visualTitle: 'Lámina Normalizada IRAM 4504/4508, Vistas ISO(E) y Esquema Unifilar IEC',
    visualCaption: 'Del formato A3 con márgenes 25/10 mm y rótulo 175×51 mm al plano constructivo y unifilar aprobado.',
    workedExample: {
      title: 'Cálculo de formato, escala 4505 y plegado A4 para plano de cubierta FV (24 × 14 m)',
      scenario: 'Un galpón pyme mide 24.000 × 14.000 mm y debe representarse en lámina A3 (área útil 375 × 267 mm tras márgenes 25/10 mm + grilla 5 mm).',
      steps: [
        'Probar escala 1:50 → 24.000/50 = 480 mm (excede el ancho útil de 375 mm del formato A3).',
        'Seleccionar escala normalizada IRAM 4505 1:100 → 240 × 140 mm (cabe holgado dejando libre el rótulo 175×51 mm en ángulo inferior derecho).',
        'Subrayar con línea gruesa (01.2) cualquier longitud de esquema unifilar dibujada fuera de escala (§4.4) y plegar en 25+185 = 210 mm.',
      ],
      result: 'Lámina A3 apaisada escala 1:100 + detalle de anclaje 1:10 + esquema unifilar IEC 60617 con rótulo IRAM 4508.',
    },
    commonPitfall: 'Omitir la letra excluida I/O en grillas, olvidar el margen izquierdo de 25 mm o rayar bulones/nervios en corte (violando la Regla de Oro IRAM 4502-44 §4).',
    regionalNote: 'Los municipios y EPRE San Juan requieren planos en PDF vectorial con rótulo IRAM 4508, símbolo ISO(E), Norte geográfico y capas separadas (Estructura / CC / CA).',
    unitTakeaways: [
      'Aplicá IRAM 4504:2006 (márgenes 25/10 mm, grilla 50×5 mm sin CH/I/LL/Ñ/O, plegado 185+25 mm), rótulo 4508 (175×51) y escalas 4505.',
      'Diferenciá ISO(E)/ISO(A), Flechas (§5.3) y Reflejada (§5.4); aplicá Regla de Oro (4502-44) y rayado moderno 4502-50.',
      'Documentá esquemas unifilares y multifilares IEC 60617 / AEA 90364 con calibre, SPD, seccionadores y protecciones.',
      'Dominá axonometrías 4540-1 (Isométrica 0,82 / Caballera) para isométricos ACS y planos de tuberías P&ID.',
      'Controlá trazos CAD normalizados (4502-21: 12d/24d/3d), caligrafía Tipo B (4503-0) y acotación funcional/GD&T Ⓜ (4513/4515).',
      'Integrá planos de estructuras metálicas 4518/4534, soldadura 4536, roscas 4520 y memoria descriptiva en legajos renovables.',
    ],
    additionalResources: [
      {
        label: 'FreeCAD — Documentación y Tutoriales CAD Open Source',
        detail: 'Guías oficiales gratuitas en español para dibujo técnico 2D/3D y planos de arquitectura.',
        url: 'https://wiki.freecad.org/Main_Page/es',
      },
      {
        label: 'Manual IRAM Dibujo Tecnológico — Edición XXXI (2009, 373 pp.)',
        detail: 'Referencia normativa IRAM-ISO completa (4501 a 4576) citada en Lab 7.',
      },
      {
        label: 'Normas IRAM Dibujo Técnico — Edición XXVII (146 pp.)',
        detail: 'Referencia clásica histórica (4502 A–H, 4507, 4509, 4534–4536).',
      },
      {
        label: 'Manual Solar FV Edita (§1.4–1.5 Simbología y Documentación de Proyectos)',
        detail: 'Referencia bibliográfica de simbología eléctrica FV, diagramas de flujo y planos de proyecto.',
      },
    ],
  },
  'energia-solar-fotovoltaica': {
    visualId: 'iv-temp-curve',
    visualTitle: 'Curva I-V y P-V: Efecto de Temperatura en San Juan (25 °C vs 65 °C)',
    visualCaption: 'El calor del verano cuyano reduce Voc y desplaza hacia la izquierda el Punto de Máxima Potencia (MPP).',
    workedExample: {
      title: 'Pérdida real de potencia de un panel de 550 Wp a 65 °C de celda en enero',
      scenario: 'Panel con γ_Pmp = −0,35 %/°C bajo irradiancia 1.000 W/m² y temperatura ambiente 40 °C (celda 65 °C).',
      steps: [
        'Calcular salto térmico respecto a STC (25 °C): ΔT = 65 − 25 = +40 °C.',
        'Calcular reducción porcentual: ΔP% = −0,35 %/°C × 40 °C = −14,0%.',
        'Potencia instantánea real en bornes del módulo: P_real = 550 W × (1 − 0,14) = 473 W.',
      ],
      result: 'Un panel de 550 W entrega ~473 W en plena siesta sanjuanina; mantener 3 cm entre placas atenúa la caída térmica.',
    },
    commonPitfall: 'Elegir el inversor igualando potencia STC sin considerar el clima cálido, conectar inversores >500 W al regulador en vez de directo a batería, o ignorar juntas de dilatación térmica ΔL.',
    regionalNote: 'San Juan entrega 1.600–1.700 kWh/kWp·año; la inclinación anual óptima hacia el Norte ronda φ + 10° (≈41,5°) y exige lavado frecuente solo con agua.',
    unitTakeaways: [
      'Diferenciá silicio mono/poli, a-Si, GaAs, CdTe y CIS; evaluá según STC vs TONC/NOCT (EN 61215).',
      'Los diodos bypass dividen el módulo contra puntos calientes y los de bloqueo frenan retorno nocturno.',
      'El algoritmo MPPT ajusta impedancia para mantenerse en el codo máximo de la curva I-V (ΔP_Joule < 5%).',
      'Inversores autónomos >500 W van directos a batería (1,2× carga / 200% pico); en red usá relación W/Wp ≈ 0,8.',
      'Verificá resistencia mínima a viento de 150 km/h (atención succión trasera), 3 cm entre placas y juntas ΔL = α·L₀·ΔT.',
      'Tramitá Reserva de Capacidad y Medidor Bidireccional bajo Ley 27.424 verificando 0,85–1,1 Vac y FP > 0,95.',
      'En aislados, calculá Cn = (W·F)/(Un·Pd), regulador máx(I_G, I_C) y cargador 10–20% Cn; evitá ramas paralelas.',
      'Seguí la secuencia estricta: Demanda (mes peor) → Pérdidas 30% → Generación → Banco → Regulador/Inversor → Protecciones.',
      'Cumplí inspecciones cada 6 meses (>750 W aislada / >5 kW red / eólica) o 12 meses; lavá solo con agua.',
      'Usá EPP completo, diferencial ≤30 mA, aislamiento galvánico CC y descargadores SPD antes de operar.',
    ],
    additionalResources: [
      {
        label: 'Manual Solar FV Edita (154 pp. · Referencia bibliográfica Lab 2)',
        detail: 'Referencia de radiación, dimensionado, estructuras, O&M, averías y calidad ISO 9000.',
      },
      {
        label: 'Argentina.gob.ar — Generación Distribuida (Ley 27.424)',
        detail: 'Guías oficiales de cálculo, instaladores calificados y trámites de usuario-generador.',
        url: 'https://www.argentina.gob.ar/economia/energia/generacion-distribuida',
      },
    ],
  },
  'habilidades-socioemocionales': {
    visualId: 'client-pitch',
    visualTitle: 'Estructura de Argumentación Técnica ante Clientes y Equipos',
    visualCaption: 'Traducir kWh, payback y seguridad normativa en confianza comercial sin tecnicismos confusos.',
    workedExample: {
      title: 'Respuesta técnica frente a objeción de precio ("me pasaron un presupuesto 25% más barato")',
      scenario: 'Un competidor ofrece el mismo kit FV sin protecciones SPD, con cable 2,5 mm² y sin trámite Ley 27.424.',
      steps: [
        'Validar la preocupación del cliente sin descalificar personalmente al competidor.',
        'Mostrar en tabla comparativa qué falta: descargador atmosférico CC/CA, jabalina y habilitación bidireccional.',
        'Cuantificar riesgo: una descarga sin SPD quema un inversor de USD 1.200; el ahorro inicial de USD 300 sale 4× más caro.',
      ],
      result: 'El cliente comprende que compara dos alcances técnicos distintos y valora la garantía normativa.',
    },
    commonPitfall: 'Hablarle al cliente residencial en "Voc, Isc y cos φ" en lugar de pesos/dólares ahorrados, garantías y seguridad.',
    regionalNote: 'En proyectos comunitarios y cooperativos de San Juan, la escucha activa de necesidades barriales define la aceptación de la tecnología.',
    unitTakeaways: [
      'Adaptá el registro técnico según hables con un dueño de pyme, un operario o un inspector.',
      'Asigná roles claros antes de subir a cubierta (armado mecánico, tendido CC, verificación tablero).',
      'Negociá sobre valor y vida útil (25 años), nunca recortando seguridad eléctrica.',
      'Usá checklists previas a puestas en marcha para reducir estrés y errores en obra.',
      'Documentá cada obra terminada con fotos limpias y métricas reales para tu portafolio.',
    ],
    additionalResources: [
      {
        label: 'INTA / ProHuerta & Desarrollo Territorial — Comunicación Participativa',
        detail: 'Guías gratuitas argentinas de articulación técnica con actores locales y pymes.',
        url: 'https://www.argentina.gob.ar/inta',
      },
    ],
  },
  'gestion-de-proyectos': {
    visualId: 'gantt-cashflow',
    visualTitle: 'Cronograma Gantt de Obra FV y Flujo de Caja Acumulado',
    visualCaption: 'Las 8 fases ordenadas desde relevamiento hasta acta de entrega y punto de equilibrio (payback).',
    workedExample: {
      title: 'Evaluación financiera (Payback y VAN simple) de proyecto FV 5 kWp',
      scenario: 'Inversión llave en mano = USD 5.200; ahorro eléctrico anual neto en pyme = USD 1.040/año.',
      steps: [
        'Payback simple = 5.200 / 1.040 = 5,0 años.',
        'A lo largo de 25 años de vida útil, el flujo bruto acumulado (descontando USD 120/año de O&M) es: (1.040 − 120) × 25 − 5.200 = +USD 17.800.',
        'Incluso descontando inflación/tasa real 6% anual, el VAN positivo valida financieramente la obra.',
      ],
      result: 'Proyecto bancable con retorno en 5 años y 20 años posteriores de generación casi gratuita.',
    },
    commonPitfall: 'Olvidar costos indirectos (fletes, andamios, trámites municipales, tasas y contingencia 5–10%) y perder margen.',
    regionalNote: 'Considerar demoras de importación de inversores y plazos administrativos de medidor bidireccional en el Gantt real.',
    unitTakeaways: [
      'No pases a compras antes de cerrar acta de factibilidad técnica y alcance firmado.',
      'La EDT (WBS) divide el proyecto en entregables medibles (estructura, DC, AC, trámite).',
      'Identificá la ruta crítica: la demora en entrega del inversor frena toda la puesta en marcha.',
      'Separar CAPEX inicial de OPEX anual transparenta el flujo de caja al inversor.',
      'Planificá respuestas previas para los 3 riesgos clásicos: rotura de teja, demora aduanera, lluvia/viento.',
      'Mantené informados a municipio, distribuidora y cliente en cada hito clave.',
      'Contrastá siempre Payback, VAN y TIR para comparar contra otras inversiones del cliente.',
    ],
    additionalResources: [
      {
        label: 'PMI — Recursos Introductorios de Gestión de Proyectos (Español)',
        detail: 'Conceptos base de WBS, ruta crítica y gestión de riesgos.',
        url: 'https://www.pmi.org',
      },
      {
        label: 'Manual Solar FV Edita (§1.5 y §4.1 Proyectos, Presupuestos y Pliegos ISO 9000)',
        detail: 'Referencia bibliográfica de Memoria, Planos, Pliego de Condiciones, Presupuesto O&M (1–3%) y Estudio de Seguridad.',
      },
    ],
  },
  'energia-biomasa': {
    visualId: 'biodigester-cn',
    visualTitle: 'Biodigestor Anaeróbico: Balance C/N, Biogás (CH₄) y Digestato con Nitratos',
    visualCaption: 'Transformación de residuos orgánicos en biogás despachable (~60% CH₄) más biofertilizante nitrogenado.',
    workedExample: {
      title: 'Biodigestor rural para tambo / granja con 200 kg/día de residuo orgánico',
      scenario: 'Mezcla 1:1 con agua (Q = 400 L/día = 0,40 m³/día); clima templado con TRH = 35 días.',
      steps: [
        'Volumen líquido útil del reactor: V_líq = 0,40 m³/día × 35 días = 14,0 m³ (más ~25% cúpula de gas → 18 m³ totales).',
        'Producción específica estimada ~0,04 m³ biogás/kg estiércol fresco: 200 × 0,04 = 8,0 m³ biogás/día.',
        'Poder calorífico biogás (60% CH₄) ≈ 6 kWh/m³ → 8,0 × 6 = 48 kWh térmicos/día + 400 L/día de digestato estabilizado rico en amonio/nitratos para riego agrícola.',
      ],
      result: 'Reactor de 18 m³ entrega 48 kWh/día despachables y biofertilizante orgánico libre de patógenos.',
    },
    commonPitfall: 'Sobrecargar el biodigestor con residuos muy ácidos o sin cuidar la relación Carbono/Nitrógeno (óptimo C/N ≈ 20:1 a 30:1), inhibiendo las bacterias metanogénicas.',
    regionalNote: 'San Juan genera miles de toneladas anuales de orujo vitivinícola, alperujo olivícola y poda agrícola aprovechables en calderas y biodigestión.',
    unitTakeaways: [
      'Clasificá biomasa seca (pellets, poda <15% humedad) para combustión y húmeda para biodigestión.',
      'La humedad >30% consume calor latente evaporando agua y desploma la eficiencia de calderas.',
      'Controlá exceso de aire y temperatura para lograr combustión limpia sin hollín ni CO.',
      'Separación de fases: hidrólisis → acidogénesis → acetogénesis → metanogénesis (~60% CH₄).',
      'A mayor temperatura (mesofílica ~35 °C), menor Tiempo de Retención Hidráulica (TRH).',
      'Evaluá balances energéticos reales de cultivos vs aprovechamiento de residuos sin competir con alimentos.',
      'Aprovechá el digestato estabilizado (nitrógeno amoniacal, nitratos y fósforo) en agricultura regional.',
    ],
    additionalResources: [
      {
        label: 'FAO — Manual de Biogás (PDF Oficial en Español)',
        detail: 'Referencia técnica completa de diseño, relación C/N, TRH y uso del digestato.',
        url: 'https://www.fao.org/3/as400s/as400s.pdf',
      },
      {
        label: 'PROBIOMASA Argentina — Ministerio de Agricultura y Energía',
        detail: 'Relevamientos nacionales y casos reales de bioenergía agroindustrial en Cuyo.',
        url: 'https://www.probiomasa.gob.ar',
      },
    ],
  },
  'energia-eolica': {
    visualId: 'wind-cubic',
    visualTitle: 'Curva de Potencia Eólica (Ley Cúbica v³, Plegado Furling y Estela 2H×20H)',
    visualCaption: 'Cuatro regímenes operativos + burbuja turbulenta de obstáculos y curva Rayleigh de energía anual (INTI / BUN-CA).',
    workedExample: {
      title: 'Impacto de pasar de 5 m/s a 8 m/s en rotor D = 7 m (altura Cuyo ρ = 1,09 kg/m³)',
      scenario: 'Comparar sitio marginal frente a un sitio viable INTI (>5 m/s) y verificar despeje detrás de una arboleda de H = 10 m.',
      steps: [
        'Área barrida por el rotor (escala 10 kW BUN-CA): A = π × (3,5 m)² = 38,48 m².',
        'A 5 m/s (η_global 35%): P = 0,5 × 1,09 × 38,48 × 5³ × 0,35 = 917 W.',
        'A 8 m/s: P = 0,5 × 1,09 × 38,48 × 8³ × 0,35 = 3.757 W (4,1× más potencia); ubicando la torre > 22 m (2H) para superar la estela de Ehrlich.',
      ],
      result: 'Un aumento de +3 m/s cuadruplica la entrega eléctrica y despejar 2H evita caídas de −30% por turbulencia.',
    },
    commonPitfall: 'Instalar un pequeño aerogenerador dentro de la estela 2H×20H detrás de árboles/galpones, olvidar la resistencia dump load o ignorar picos inductivos (heladera/lavarropas >5,2 kW).',
    regionalNote: 'En Cuyo (Aguas Amargas y Volcán Peteroa en Malargüe, Calingasta/Iglesia), brisas nocturnas andinas complementan PV con equipos nacionales certificados por INTI Cutral Có.',
    unitTakeaways: [
      'Aplicá la jerarquía INTI: mástil ≥ 1 año → Mapa Eólico SIG → vegetación UFLO (03 = 5–6 m/s) y regla 2H×20H.',
      'Duplicar el diámetro del rotor cuadruplica el área (A ∝ D²); corregir siempre densidad ρ por altitud andina.',
      'Identificá palas PRFV, anillos rozantes anti-torsión, furling (15–20 m/s) y resistencia de disipación dump load.',
      'Evaluá el sitio combinando la curva medida INTI (con incertidumbre) y distribución Rayleigh (>2.000 kWh/año).',
      'Dimensioná hogar 220V/50Hz contemplando picos inductivos de arranque y umbral BUN-CA (>10 kWh/d centralizado).',
      'Comprendé la curva de aprendizaje LCOE (30 → 4 c/kWh), huella hídrica (0,004 L/kWh) y uso compartido de suelo (95–99%).',
      'Combiná eólica nocturna con solar FV diurna como en Aguas Amargas (Malargüe) para achicar bancos de baterías.',
    ],
    additionalResources: [
      {
        label: 'Manual Eólica BUN-CA / PNUD (48 pp. · Referencia bibliográfica Lab 4)',
        detail: 'Física cúbica, bombeo mecánico/eléctrico, LCOE, huella hídrica y conceptos de factor de capacidad.',
      },
      {
        label: 'Guía de Generadores Eólicos INTI Argentina (28 pp. · Referencia bibliográfica Lab 4)',
        detail: 'Subsistemas, inventario 5.020 Wh/d, Rayleigh Cutral Có, índice arbóreo 00–07 y 15 fabricantes.',
      },
      {
        label: 'SIG Eólico Argentino — Secretaría de Energía',
        detail: 'Atlas eólico nacional interactivo con velocidades medias a distintas alturas.',
        url: 'https://www.argentina.gob.ar/economia/energia/energias-renovables',
      },
    ],
  },
  'energia-minihidraulica': {
    visualId: 'hydro-head',
    visualTitle: 'Perfil de Minicentral de Pasada y Selección Pelton / Francis / Kaplan',
    visualCaption: 'Conversión de energía potencial (H) y caudal (Q) en potencia firme 24 h sin grandes embalses.',
    workedExample: {
      title: 'Aprovechamiento de salto de 20 m con 500 L/s en canal de riego cuyano',
      scenario: 'Caudal constante Q = 500 L/s = 0,50 m³/s; salto neto H = 20 m; rendimiento conjunto turbina-generador η = 0,80.',
      steps: [
        'Calcular potencia hidráulica bruta: P_hid = 1.000 × 9,81 × 0,50 × 20 = 98.100 W (98,1 kW).',
        'Aplicar rendimiento electromecánico (0,80): P_eléc = 98,1 × 0,80 = 78,5 kW continuos.',
        'Energía generada en 1 mes de turno hídrico continuo (720 h): 78,5 × 720 = 56.520 kWh/mes.',
      ],
      result: 'Con H = 20 m y Q = 0,5 m³/s corresponde turbina Francis o Turgo, entregando ~78,5 kW firmes 24 h.',
    },
    commonPitfall: 'Calcular con el salto bruto topográfico olvidando descontar las pérdidas de carga por fricción en tubería forzada.',
    regionalNote: 'El Departamento de Hidráulica de San Juan administra turnos y compuertas; toda microcentral en canal exige concesión de uso no consuntivo.',
    unitTakeaways: [
      'Distinguí caudal ecológico mínimo que debe permanecer en el cauce por normativa ambiental.',
      'Usá P [kW] ≈ 8 · Q [m³/s] · H [m] como regla mental rápida de estimación en campo (η ≈ 81%).',
      'Pelton para saltos >50 m y bajo caudal; Kaplan para <15 m y alto caudal; Francis cubre la zona media.',
      'El desarenador evita que partículas en suspensión erosionen álabes en meses.',
      'Las centrales de pasada no inundan territorios ni alteran la disponibilidad final de agua de riego.',
      'Mapeá saltos existentes en partidores y canales matrices sanjuaninos.',
    ],
    additionalResources: [
      {
        label: 'IDAE — Manuales de Minicentrales Hidroeléctricas',
        detail: 'Guía técnica gratuita de obra civil, tubería forzada y ábacos de selección de turbinas.',
        url: 'https://www.idae.es',
      },
    ],
  },
  'instalaciones-termicas-eficientes': {
    visualId: 'heatpump-cop',
    visualTitle: 'Bomba de Calor (COP 3,5) vs Calefón Eléctrico (COP 1,0)',
    visualCaption: 'Por cada 1 kWh eléctrico consumido, la bomba de calor extrae 2,5 kWh del aire exterior y entrega 3,5 kWh útiles.',
    workedExample: {
      title: 'Ahorro anual cambiando termotanque eléctrico resistivo por bomba de calor ACS',
      scenario: 'Demanda térmica doméstica = 2.900 kWh/año; resistencia directa tiene COP = 1,0 y bomba de calor COP = 3,4.',
      steps: [
        'Consumo eléctrico actual con resistencia: 2.900 / 1,0 = 2.900 kWh/año.',
        'Consumo con bomba de calor COP 3,4: 2.900 / 3,4 = 853 kWh/año.',
        'Ahorro neto = 2.047 kWh/año (70,6% menos energía eléctrica facturada).',
      ],
      result: 'La bomba de calor reduce la factura eléctrica de agua caliente a menos de un tercio y requiere menos paneles FV.',
    },
    commonPitfall: 'Sobredimensionar equipos HVAC sin corregir antes puentes térmicos, burletes e infiltraciones de aire en aberturas.',
    regionalNote: 'La norma IRAM 11900 permite certificar el Índice de Prestaciones Energéticas (IPE) de viviendas en clima seco cuyano.',
    unitTakeaways: [
      'Diferenciá humedad relativa vs absoluta para confort invernal y estival en zonas áridas.',
      'El COP cae cuando el aire exterior baja de 5 °C; verificá la curva de rendimiento invernal.',
      'Corregí puentes térmicos en vigas y marcos metálicos donde se pierde calor y condensa humedad.',
      'Combiná piso radiante a baja temperatura (35–40 °C) con bomba de calor para alcanzar COP > 4.',
      'Interpretá etiquetas de eficiencia energética A+++ y normativa IRAM 11605.',
      'Priorizá rehabilitación pasiva antes de cotizar generación eléctrica.',
    ],
    additionalResources: [
      {
        label: 'Secretaría de Energía — Etiquetado Energético de Viviendas',
        detail: 'Manual oficial argentino basado en norma IRAM 11900 para evaluación térmica edilicia.',
        url: 'https://www.argentina.gob.ar/economia/energia/eficiencia-energetica/etiquetado-de-viviendas',
      },
    ],
  },
  'practica-profesionalizante-2': {
    visualId: 'commissioning-dossier',
    visualTitle: 'Protocolo de Comisionado y Legajo Técnico Entregable',
    visualCaption: 'Las 4 etapas de validación en obra antes de habilitar la puesta en marcha ante cliente e institución.',
    workedExample: {
      title: 'Checklist de comisionado previo a encender un sistema FV de 3 kWp',
      scenario: 'Finalizó el montaje mecánico y eléctrico en una escuela rural de Pocito; debés firmar el acta de habilitación.',
      steps: [
        'Ensayo 1: Medir continuidad de puesta a tierra de estructuras y marcos (< 1 Ω entre estructura y barra PAT).',
        'Ensayo 2: Medir Voc e Isc de cada string y comparar contra tabla teórica corregida por irradiancia y temperatura (±5%).',
        'Ensayo 3: Verificar polaridad en bornes del seccionador CC, torque de borneras y disparo de disyuntor diferencial de 30 mA.',
      ],
      result: 'Acta firmada con valores medidos reales, garantizando seguridad eléctrica y respaldo documental.',
    },
    commonPitfall: 'Cerrar el tablero y energizar el inversor confiando en que "todo se ve bien" sin registrar Voc ni continuidad de tierra.',
    regionalNote: 'La articulación de C.E.N.T. 18 con escuelas técnicas, pymes y cooperativas sanjuaninas convierte la PP II en carta de presentación laboral.',
    unitTakeaways: [
      'Relevá factura anual, estructura de techo, sombras y tablero antes de prometer alcance.',
      'Entregá legajo ordenado: carátula, unifilar, memoria de cálculo, datasheets y presupuesto.',
      'Documentá acta de recepción con mediciones iniciales como línea base para futuras garantías.',
    ],
    additionalResources: [
      {
        label: 'IEC 62446 — Guía de Ensayos y Comisionado de Sistemas FV',
        detail: 'Estándar internacional de pruebas en frío/caliente, documentación y mantenimiento FV.',
        url: 'https://webstore.iec.ch',
      },
    ],
  },
  'gestion-centrales-renovables': {
    visualId: 'scada-pr',
    visualTitle: 'Monitoreo SCADA Mensual y Umbral de Performance Ratio (PR)',
    visualCaption: 'Seguimiento de salud de un parque de 45 MW: un PR debajo de 75% dispara orden de intervención O&M.',
    workedExample: {
      title: 'Diagnóstico de alerta SCADA en Parque Solar de 45 MW (Caucete)',
      scenario: 'En un mes con 180 HSP medidas, la energía teórica ideal es 8.100 MWh, pero el medidor fiscal registra 5.994 MWh.',
      steps: [
        'Calcular energía de referencia: E_ref = 45 MW × 180 h = 8.100 MWh.',
        'Calcular Performance Ratio: PR = 5.994 / 8.100 = 0,74 → 74%.',
        'Comparar contra umbral operativo (PR esperado ≥ 80%, alerta crítica < 75%): déficit de 6 puntos ≈ 486 MWh perdidos.',
      ],
      result: 'PR = 74% exige inspección inmediata: lavado por polvo post-Zonda, termografía de inversores/strings o revisión de trackers.',
    },
    commonPitfall: 'Mirar solo MWh generados (que caen naturalmente en invierno por menor sol) en lugar de monitorear el PR normalizado por irradiancia.',
    regionalNote: 'Los parques de Ullum y Caucete + bancos BESS demandan técnicos locales capaces de leer alarmas SCADA y coordinar cuadrillas O&M.',
    unitTakeaways: [
      'Diferenciá plantas acopladas en CC vs CA y arquitecturas híbridas FV + BESS.',
      'Seguí hitos críticos desde permisos CAMMESA hasta operación comercial (COD).',
      'Calculá disponibilidad técnica (%) y PR (%) mensualmente para detectar pérdidas ocultas.',
      'Combiná limpieza programada (preventivo) con termografía con dron (predictivo).',
      'Usá baterías BESS para desplazar vertimientos (curtailment) del mediodía hacia el pico nocturno.',
      'Cumplí procedimientos técnicos CAMMESA (PT 4 / PT 15) en puntos de interconexión.',
      'Aplicá protocolos estrictos LOTO de media/alta tensión y rescate en altura.',
      'Aislá fallas comparando corrientes entre strings hermanos sobre un mismo inversor.',
    ],
    additionalResources: [
      {
        label: 'CAMMESA — Operación y Energías Renovables en SADI',
        detail: 'Series diarias, curvas de despacho y publicaciones de generación renovable nacional.',
        url: 'https://cammesaweb.cammesa.com',
      },
      {
        label: 'Manual Solar FV Edita (§2–3 Mantenimiento Preventivo, Averías e Instrumentos)',
        detail: 'Referencia bibliográfica: checklists cada 6/12 meses, piranómetros OMM, densimetría de baterías y diagnóstico secuencial.',
      },
      {
        label: 'Manual Eólica BUN-CA (Factor de Capacidad, Despacho y LCOE Utility)',
        detail: 'Referencia bibliográfica: disponibilidad >98%, curva LCOE 30 → 4 c/kWh, potencia firme y evaluación ambiental de parques.',
      },
    ],
  },
  'uso-racional-energia': {
    visualId: 'ure-pareto',
    visualTitle: 'Cadena Fósil (23% Útil), Pareto Industrial (50–75% Motores) y Uso Hogar AR',
    visualCaption: 'Primero reducir hábitos/fugas (piloto 24% · standby 8%), luego eficientizar (LED/VFD/FP) y recién al final generar FV.',
    workedExample: {
      title: 'Paquete hogar MINEM (1.147 kWh/a) + corrección FP industrial ABB (108 kVAr)',
      scenario: 'Combinar URE domiciliario IRAM con una medida pyme de repago rápido en bodega o agroindustria.',
      steps: [
        'Hogar argentino (MINEM p. 60): 10 halógenas 60 W → LED 18 W (−767 kWh/a) + heladera D→A (−290) + A.A. D→A 24 °C (−90) = 1.147 kWh/año y 610 kg CO₂/año menos (a 0,532 kg CO₂/kWh).',
        'Planta industrial 300 kW @ 480 V (ANDI p. 55): elevar cos φ de 0,80 a 0,93 exige Qc = 108 kVAr y reduce la corriente de 451 A a 388 A (−26% pérdidas I²R).',
        'Prioridad AVIARIA: FP (1,6 a) y VFD ventilación (2,2 a) liberan flujo para amortizar luego generación renovable.',
      ],
      result: 'Menor costo operativo inmediato y reducción real de kWp solares necesarios a posteriori.',
    },
    commonPitfall: 'Cambiar un transformador sano a mitad de vida útil ("Banco Ahorro": VAN negativo en <10 años) o cotizar FV para cubrir cargas con fugas, standby (8%) y bajo cos φ.',
    regionalNote: 'En Cuyo, bajar consigna estival de 24 °C añade +7%/°C (+10% por filtro sucio tras Zonda) y apagar pilotos de gas en calefones/calefactores recorta ~24% del consumo estival (UNSAM).',
    unitTakeaways: [
      'Recordá la cascada ANDI Fig. 2: solo ~23% de la energía primaria fósil llega a trabajo útil en enchufe.',
      'Levantá curvas de 7 días con analizador VNA (FP real/THD), termografía FLIR y luxómetro Ley 19.587.',
      'Priorizá iluminación LED en áreas 24 h (<6 meses repago) y guía IRAM clase A en artefactos continuos.',
      'En motores (95% del costo a 10 años es electricidad), aplicá variadores VFD cúbicos y evitá sobredimensionar >25%.',
      'Fijá 24 °C en verano (+7%/°C menor), limpiá filtros (+10%) y eliminá standby (8%) y piloto de gas (24% verano).',
      'Aplicá siempre la jerarquía URE: hábito a costo cero → tecnología eficiente → generación renovable in situ.',
      'Usá factor argentino 0,532 kg CO₂/kWh, etiqueta IRAM y líneas verdes (PAEyEE / BCIE) al financiar obras.',
      'Validá cada medida en tabla financiera ordenada por VAN, TIR exacta y Payback descontado.',
    ],
    additionalResources: [
      {
        label: 'Manual Auditorías Energéticas y Evaluación Financiera — ANDI / BCIE / GIZ (80 pp.)',
        detail: 'Referencia bibliográfica Lab 6: casos reales "Luz y Energía", "Esperanza VFD", "Banco Ahorro" y auditoría industrial "AVIARIA".',
      },
      {
        label: 'Uso Racional y Eficiente de la Energía — MINEM / Vida Silvestre / IAPG (75 pp.)',
        detail: 'Referencia bibliográfica Lab 6: matriz energética argentina 55% gas, curvas SADI, piloto UNSAM y cálculo hogar IRAM.',
      },
      {
        label: 'IDAE — Guías de Auditoría y Ahorro Energético en Pymes',
        detail: 'Protocolos gratuitos de diagnóstico para motores, iluminación, climatización y aire comprimido.',
        url: 'https://www.idae.es',
      },
    ],
  },
  'arquitectura-bioclimatica': {
    visualId: 'bioclimatic-section',
    visualTitle: 'Corte Bioclimático San Juan: Alero Norte (35° Invierno vs 82° Verano)',
    visualCaption: 'Geometría solar pasiva: el alero bloquea el sol vertical estival y deja ingresar radiación invernal a la masa térmica.',
    workedExample: {
      title: 'Cálculo de alero Norte para ventana de 1,50 m de alto en San Juan',
      scenario: 'Latitud 31,5° S: altura solar mediodía verano (21 dic) ≈ 82°; mediodía invierno (21 jun) ≈ 35°.',
      steps: [
        'Proyección mínima de alero para sombra total en verano: L = H / tan(82°) = 1,50 / 7,115 = 0,21 m.',
        'Considerando sombreado desde noviembre a febrero (altura solar ~65°): L_práctico = 1,50 / tan(65°) = 0,70 m.',
        'Verificar entrada invernal (35°): sombra proyectada = 0,70 × tan(35°) = 0,49 m en parte superior; 67% del vidrio recibe sol directo.',
      ],
      result: 'Un alero Norte de 0,70 m (galería cuyana) bloquea radiación crítica de verano y admite calefacción solar gratuita en invierno.',
    },
    commonPitfall: 'Poner grandes ventanales hacia el Oeste sin protección solar: reciben sol bajo a las 17–19 h de verano, convirtiendo el ambiente en un horno.',
    regionalNote: 'La arquitectura tradicional cuyana (galerías, muros de alta inercia y patios arbolados) coincide punto por punto con la ingeniería bioclimática moderna.',
    unitTakeaways: [
      'Mapeá el diagrama psicrométrico local (en verano seco funciona muy bien el enfriamiento evaporativo).',
      'Orientá dormitorios y estar al Norte; ubicá servicios/baños al Sur como tapón térmico.',
      'Aprovechá la amplitud térmica de San Juan abriendo ventanas de noche para enfriar muros masivos.',
      'Combiná aislación exterior (SATE) para que el muro actúe como acumulador térmico interno.',
      'Usá Climate Consultant con archivo climático EPW de San Juan para validar estrategias.',
      'Reducí la demanda base hasta lograr edificios nZEB cubiertos con pocos paneles FV.',
      'Trasladá aleros económicos, burletes y pintura reflectiva en techos a viviendas sociales.',
    ],
    additionalResources: [
      {
        label: 'Climate Consultant (UCLA / Energy Design Tools)',
        detail: 'Software gratuito para análisis bioclimático, cartas solares y diagramas psicrométricos.',
        url: 'https://www.sbse.org/resources/climate-consultant',
      },
    ],
  },
  'marco-juridico': {
    visualId: 'ley-27424-flow',
    visualTitle: 'Flujo Legal y Operativo: Ley 27.424 vs Ley 27.191 / MATER',
    visualCaption: 'Dos carriles normativos: Usuario-Generador en distribución (27.424) y Grandes Usuarios en mercado mayorista (27.191).',
    workedExample: {
      title: 'Balance económico bajo medición bidireccional (Ley 27.424)',
      scenario: 'Pyme consume 1.200 kWh/mes (USD 0,14/kWh); instala FV que autoconsume 700 kWh directo e inyecta 350 kWh a tarifa mayorista (USD 0,07/kWh).',
      steps: [
        'Ahorro por energía no comprada a la red (autoconsumo directo): 700 × 0,14 = USD 98,00.',
        'Crédito por energía inyectada a la red: 350 × 0,07 = USD 24,50.',
        'Factura reducida de USD 168,00 a USD 45,50 (−73% mensual).',
      ],
      result: 'La Ley 27.424 premia dimensionar para maximizar autoconsumo diurno (vale el doble que el excedente inyectado).',
    },
    commonPitfall: 'Creer que la distribuidora paga el kWh inyectado al mismo precio minorista final (con impuestos y peaje) que el kWh consumido.',
    regionalNote: 'San Juan cuenta con adhesión provincial, registro ante EPRE y fuerte impulso a parques y proyectos industriales vía EPSE.',
    unitTakeaways: [
      'Ley 27.191 fija metas renovables obligatorias para demandas ≥ 300 kW (mercado MATER).',
      'Seguí resoluciones de Secretaría de Energía sobre certificados de crédito fiscal.',
      'Identificá competencias de EPRE (regulación y tarifas) frente a EPSE (desarrollo provincial).',
      'Evaluá restricciones ambientales y servidumbres de líneas antes de proyectar.',
      'En minihidráulica, tramitá permiso de uso energético en Departamento de Hidráulica.',
      'Reuní firma de instalador matriculado, certificado de producto y planos para habilitar.',
      'Redactá cláusulas claras de disponibilidad garantizada (≥ 97%) en contratos PPA y O&M.',
    ],
    additionalResources: [
      {
        label: 'EPRE San Juan — Ente Provincial Regulador de la Electricidad',
        detail: 'Normativa eléctrica provincial vigente, cuadros tarifarios y generación distribuida.',
        url: 'https://epresanjuan.gob.ar',
      },
    ],
  },
  'etica-deontologia': {
    visualId: 'ethics-tree',
    visualTitle: 'Árbol de Decisión Ética en Presupuestos y Seguridad de Obra',
    visualCaption: 'Separación infranqueable entre optimización comercial válida y recortes peligrosos que violan normas.',
    workedExample: {
      title: 'Resolución documentada ante pedido de omitir puesta a tierra y descargador SPD',
      scenario: 'El propietario pide reducir USD 250 eliminando jabalina PAT y descargadores para cerrar hoy el contrato.',
      steps: [
        'Evaluar riesgo vital: sin PAT ni diferencial funcional, una falla de aislación deja el marco metálico del panel energizado.',
        'Evaluar responsabilidad legal: la firma habilitante asume responsabilidad civil y penal ante electrocución o incendio.',
        'Emitir alternativa ética: mantener 100% de protecciones y ofrecer iniciar con menos módulos (ampliable luego).',
      ],
      result: 'Rechazo formal del recorte inseguro y propuesta escalable segura que protege vidas y matrícula.',
    },
    commonPitfall: 'Aceptar instalar materiales subestándar "a pedido del dueño" pensando que un papel firmado exime de responsabilidad legal ante un accidente.',
    regionalNote: 'El prestigio técnico en mercados provinciales como San Juan se construye obra a obra: una falla grave cierra puertas en todo el ecosistema.',
    unitTakeaways: [
      'La vida humana y la prevención de incendios priman sobre cualquier presupuesto.',
      'Reportá rendimientos conservadores reales (PR 76–82%), jamás cifras infladas de catálogo.',
      'Gestioná baterías usadas y embalajes según trazabilidad ambiental.',
      'En programas sociales o viviendas vulnerables, duplicá el cuidado de protecciones automáticas.',
      'Declará transparentemente marcas, garantías y comisiones antes de firmar.',
    ],
    additionalResources: [
      {
        label: 'COPIME — Código de Ética Profesional de Ingeniería y Técnicos',
        detail: 'Marco deontológico de referencia sobre seguridad pública, honorarios y responsabilidad.',
        url: 'https://www.copime.org.ar',
      },
    ],
  },
  'ingles-tecnico': {
    visualId: 'datasheet-english',
    visualTitle: 'Mapa Anotado de una Datasheet FV en Inglés (STC vs NMOT)',
    visualCaption: 'Los 6 parámetros críticos que debés ubicar en segundos sin depender de traductores.',
    workedExample: {
      title: 'Extracción rápida de datasheet real: módulo 550 W bifacial',
      scenario: 'Leés una ficha en inglés: "Voc 49.8V | Isc 13.98A | Temp. Coeff. Voc -0.26%/°C | Temp. Coeff. Pmax -0.34%/°C | Max System Voltage 1500V DC".',
      steps: [
        'Calcular Voc frío a −5 °C (ΔT = −30 °C respecto a 25 °C): variación = −0,26% × (−30) = +7,8%.',
        'Voc_frío por módulo = 49,8 V × 1,078 = 53,68 V.',
        'Verificar máximo de paneles en serie para inversor de 1.000 V CC: 1.000 / 53,68 = 18,6 → máximo 18 módulos por string.',
      ],
      result: 'Lectura directa en inglés evita superar los 1.000 V en mañanas heladas cuyanas.',
    },
    commonPitfall: 'Traducir literalmente "derating" o confundir "efficiency" del inversor (98%) con "yield" específico de planta (kWh/kWp).',
    regionalNote: 'Las grandes firmas operadoras en San Juan trabajan con manuales Huawei, Sungrow, SMA, Canadian Solar y PVsyst nativos en inglés.',
    unitTakeaways: [
      'Armá un glosario personal de 50 términos: yield, derating, curtailment, string, surge arrester.',
      'Distinguí siempre valores STC (1000 W/m², 25 °C celda) frente a NMOT/NOCT (800 W/m², 20 °C amb).',
      'Leé códigos de falla en logs SCADA ("Grid Overvoltage", "Insulation Fault") para actuar rápido.',
      'Redactá tickets técnicos RMA breves con número de serie, medición Voc/Isc y foto.',
      'Accedé directo a documentos técnicos IEC, NREL e IRENA sin esperar traducciones.',
    ],
    additionalResources: [
      {
        label: 'NREL — Glosario Fotovoltaico y Recursos Técnicos (Inglés)',
        detail: 'Referencia oficial del Laboratorio Nacional de Energías Renovables de EE. UU.',
        url: 'https://www.nrel.gov/research/re-solar.html',
      },
    ],
  },
  'seguridad-salud-ambiente': {
    visualId: 'iper-loto',
    visualTitle: 'Matriz IPER (Probabilidad × Severidad) y Secuencia LOTO en 5 Pasos',
    visualCaption: 'Control sistemático del arco eléctrico CC y prevención de caídas antes de subir a cubierta.',
    workedExample: {
      title: 'Evaluación IPER y bloqueo LOTO para reemplazo de conector MC4',
      scenario: 'Se detecta punto caliente por termografía en un string de 600 V CC a 4 m de altura.',
      steps: [
        'En Matriz IPER: trabajo en altura + arco CC tiene Severidad Alta × Probabilidad Media → Riesgo Crítico (prohibido operar sin control).',
        'Controles obligatorios: arnés con doble cabo a línea de vida certificada + guantes aislantes clase 0 + horario de baja irradiancia o manta opaca.',
        'Secuencia LOTO: 1) Apagar disyuntor CA inversor → 2) Abrir seccionador CC (nunca desconectar MC4 bajo carga) → 3) Bloquear y etiquetar → 4) Verificar ausencia de corriente con pinza → 5) Recién abrir MC4.',
      ],
      result: 'Intervención segura con 0% riesgo de arco eléctrico sostenido ni caída en cubierta.',
    },
    commonPitfall: 'Desenchufar una ficha MC4 a pleno sol sin abrir antes el seccionador CC del inversor: genera un arco eléctrico continuo capaz de causar quemaduras graves e incendios.',
    regionalNote: 'El ingreso a parques solares en San Juan exige exámenes psicofísicos en altura, ART vigente y capacitación certificada en riesgo eléctrico.',
    unitTakeaways: [
      'Ley 19.587 y Dec. 351/79 definen obligaciones legales de higiene y seguridad en toda obra.',
      'Un arco CC en 600–1.500 V no se extingue solo porque no pasa por cero como la CA.',
      'Verificá factor de caída y espacio libre de frenado antes de fijar líneas de vida.',
      'Priorizá eliminar o sustituir el peligro antes de depender únicamente del EPP.',
      'Integrá auditorías internas ISO 45001 (seguridad) e ISO 14001 (ambiente) en la rutina.',
      'Separar vidrio, aluminio, silicio y celdas de litio al cierre de vida útil.',
      'Tener protocolo de rescate en altura y números de emergencia visibles en obra.',
    ],
    additionalResources: [
      {
        label: 'SRT — Superintendencia de Riesgos del Trabajo (Guías Oficiales)',
        detail: 'Manuales gratuitos de trabajo en altura, riesgo eléctrico y matrices de prevención.',
        url: 'https://www.argentina.gob.ar/srt',
      },
    ],
  },
  'inmotica-domotica': {
    visualId: 'domotics-modbus',
    visualTitle: 'Arquitectura Domótica Solar: Modbus + Home Assistant + Cargas Diferibles',
    visualCaption: 'Lectura en tiempo real del inversor y derivación automática de excedentes hacia termotanque o cargador VE.',
    workedExample: {
      title: 'Regla de automatización para elevar autoconsumo del 38% al 72%',
      scenario: 'Vivienda con FV 4 kWp inyecta 2.100 W excedentes al mediodía mientras el termotanque eléctrico (1.500 W) suele encender de noche.',
      steps: [
        'Leer potencia exportada cada 10 s vía Modbus TCP desde el inversor o medidor inteligente en Home Assistant.',
        'Condición de disparo: SI `excedente_red > 1.700 W` durante 3 minutos seguidos → activar relé inteligente (ESP32/Shelly) del termotanque.',
        'Condición de corte: SI `importacion_red > 250 W` (nube densa) por > 2 min → apagar relé para evitar comprar energía cara.',
      ],
      result: 'Se aprovechan ~6 kWh/día solares en agua caliente sin gastar en baterías adicionales.',
    },
    commonPitfall: 'Conmutar cargas sin histéresis temporal (3 minutos): ante nubes rápidas el relé entra y sale decenas de veces dañando el equipo.',
    regionalNote: 'El estándar abierto Modbus RTU/TCP y Home Assistant permiten integrar inversores Fronius, Huawei, Growatt y Victron muy presentes en Cuyo.',
    unitTakeaways: [
      'Cada lazo combina sensor (pinza/temperatura), controlador lógico y actuador (relé/dimmer).',
      'Modbus lee registros del inversor; KNX domina edificios terciarios; Matter unifica hogar.',
      'Medir por circuito revela consumos ocultos de bombas, aires y standby.',
      'En edificios BMS, escalonar arranques de motores evita multas por pico de demanda.',
      'Derivá excedentes hacia cargas térmicas o vehículos eléctricos antes de vender barato a la red.',
      'Probá automatizaciones localmente con ESP32 + ESPHome antes de llevarlas a tableros.',
      'Documentá topología de red local y backup manual por si cae el Wi-Fi.',
    ],
    additionalResources: [
      {
        label: 'ESPHome + Home Assistant Energy Management',
        detail: 'Guías gratuitas para integrar medidores eléctricos y control de excedentes solares.',
        url: 'https://www.home-assistant.io/docs/energy/',
      },
    ],
  },
  'emprendedorismo': {
    visualId: 'esco-canvas',
    visualTitle: 'Escalamiento de Servicios ESCO: Instalación + Auditoría + Abono O&M',
    visualCaption: 'Combinar proyectos puntuales con ingresos recurrentes de mantenimiento y eficiencia estabiliza la pyme.',
    workedExample: {
      title: 'Estructura real de precios de un servicio llave en mano (kit 3,3 kWp)',
      scenario: 'Equipos y materiales = USD 2.250; mano de obra cuadrilla (2 días) + movilidad = USD 450; imprevistos/trámites = USD 200.',
      steps: [
        'Costo directo total = 2.250 + 450 + 200 = USD 2.900.',
        'Agregar margen bruto técnico del 22% (cubre garantía postventa, monotributo/IIBB, seguros ART y utilidad): 2.900 / (1 − 0,22) ≈ USD 3.718.',
        'Ofrecer además abono anual opcional de limpieza + inspección termográfica por USD 140/año (flujo recurrente).',
      ],
      result: 'Precio rentable y transparente de USD 3.720 + cartera creciente de abonos O&M anuales.',
    },
    commonPitfall: 'Cotizar solo sobre el valor del equipo sin cargar impuestos, seguros de obra ni días de garantía postventa, quebrando al tercer proyecto.',
    regionalNote: 'En San Juan, combinar servicios técnicos a pymes vitivinícolas/comerciales con líneas de crédito provinciales multiplica el cierre comercial.',
    unitTakeaways: [
      'Empezá validando un nicho concreto (auditorías pymes, bombeo solar rural o ACS comercial).',
      'Diseñá el Canvas verificando primero qué problema real paga el cliente hoy.',
      'Registrá costos de facturación, IIBB, ART y seguros desde el primer presupuesto.',
      'Cobrá por valor económico ahorrado al cliente, no compitas solo por mano de obra barata.',
      'Mapeá líneas de crédito verde provinciales y nacionales para financiarle al cliente la compra.',
      'Construí prueba social con casos medidos (kWh ahorrados antes vs después).',
      'Formá alianzas o cooperativas entre egresados para licitar obras de mayor porte.',
    ],
    additionalResources: [
      {
        label: 'Argentina.gob.ar — Herramientas para Emprendedores y PyMEs',
        detail: 'Modelos Canvas, guías de formalización, monotributo y programas de financiamiento.',
        url: 'https://www.argentina.gob.ar/produccion/capacitar',
      },
    ],
  },
  'practica-profesionalizante-3': {
    visualId: 'capstone-trilogy',
    visualTitle: 'Integración de los 3 Años en el Proyecto Final de Cierre',
    visualCaption: 'Base cuantitativa (1°) + Ingeniería de tecnologías (2°) + Gestión, ley y negocio (3°) ante tribunal.',
    workedExample: {
      title: 'Esqueleto de Proyecto Final: Centro Comunitario / Escuela Rural con Microrred Eficiente',
      scenario: 'Institución con factura alta de climatización eléctrica y cortes de red frecuentes.',
      steps: [
        'Año 1 aplicado: Relevamiento eléctrico AEA, curvas de consumo y recambio LED + burletes (baja carga un 28%).',
        'Año 2 aplicado: Dimensionado 5 kWp FV + respaldo LiFePO₄ 10 kWh + planos unifilares CAD y cronograma Gantt.',
        'Año 3 aplicado: Encuadre Ley 27.424, matriz IPER/LOTO de obra, automatización de cargas críticas y análisis VAN/Payback.',
      ],
      result: 'Carpeta ejecutiva completa lista para presentar ante organismos financiadores y defender ante mesa evaluadora.',
    },
    commonPitfall: 'Elegir un tema faraónico sin acceso a datos reales, cerrando el año con supuestos inventados en lugar de mediciones propias.',
    regionalNote: 'Los egresados de C.E.N.T. 18 que vinculan su PP III con una pyme, parque solar o institución comunitaria real suelen insertarse de inmediato.',
    unitTakeaways: [
      'Elegí un caso real acotado donde puedas medir facturas, techos y tableros personalmente.',
      'Integrá auditoría URE + diseño renovable + seguridad + factibilidad legal y financiera.',
      'Prepará una defensa visual en 12 diapositivas enfocada en métricas verificadas y soluciones reales.',
    ],
    additionalResources: [
      {
        label: 'EPSE San Juan — Proyectos Provinciales de Energía',
        detail: 'Referencia de escala e iniciativas solares, hidráulicas y de fabricación en San Juan.',
        url: 'https://epse.com.ar',
      },
    ],
  },
};
