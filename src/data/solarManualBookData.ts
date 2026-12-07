// Structured Technical Knowledge Extracted from:
// "Energías Renovables (Solar Fotovoltaica)" — Manual Completo Edita / Cámara de Comercio de España (154 pp.)

export const SOLAR_MANUAL_REFERENCE =
  'Edita / Cámara de Comercio de España — Manual Completo de Energía Solar Fotovoltaica (154 pp.)';

export interface SolarFormulaItem {
  symbol: string;
  formula: string;
  meaning: string;
}

export interface SolarManualChapter {
  id: string;
  code: string;
  pages: string;
  title: string;
  focusSummary: string;
  coreIntuition: string;
  formulas: SolarFormulaItem[];
  renewableLink: string;
  safetyOrDesignTrap: string;
  checklistTopics: string[];
}

export const SOLAR_MANUAL_CHAPTERS: SolarManualChapter[] = [
  {
    id: 'edita-1-1',
    code: 'Bloque 1.1',
    pages: 'pp. 4–18',
    title: 'Funcionamiento General, Radiación Solar y Tipologías FV',
    focusSummary:
      'Astronomía solar (5.600 K, ±23,45° declinación), efecto fotoeléctrico, radiación global G = B + D + R, inclinación óptima y topologías aisladas, a red e híbridas.',
    coreIntuition:
      'La radiación solar que alcanza un módulo depende del ángulo solar y de la geometría del plano receptor. Al inclinar β grados hacia el Ecuador (Norte en San Juan, latitud 31,5° S), maximizamos la componente directa mientras mantenemos al menos 15° para escurrimiento de lluvia y >45° si hay riesgo nival.',
    formulas: [
      {
        symbol: 'Radiación Global',
        formula: 'G = B + D + R',
        meaning: 'Suma de radiación Directa (B), Difusa atmosférica (D) y Albedo reflejado por el suelo (R).',
      },
      {
        symbol: 'Plano Inclinado',
        formula: 'S_módulo = S_horizontal · sen(α + β) / sen(α)',
        meaning: 'Conversión geométrica de energía horizontal según elevación solar α e inclinación β.',
      },
      {
        symbol: 'Inclinación Óptima',
        formula: 'β_inv = φ + 10°  |  β_ver = φ  |  β_anual = φ + 10°',
        meaning: 'Regla según latitud φ; penalización ~0,2% por cada grado de desvío acimutal y caída óptica >60° (cono 120°).',
      },
      {
        symbol: 'HSP',
        formula: 'HSP [h] = Energía diaria [Wh/m²] / 1.000 W/m²',
        meaning: 'Horas equivalentes a irradiancia estándar de 1.000 W/m².',
      },
    ],
    renewableLink:
      'En San Juan (latitud 31,5° S, hemisferio sur), los módulos fijos se orientan al Norte verdadero con inclinación anual óptima entre 32° y 42° según prioridad estacional.',
    safetyOrDesignTrap:
      'Omitir aislamiento galvánico o diferencial de 30 mA en instalaciones FV: los conductores activos de CC deben mantenerse aislados de tierra mientras la estructura metálica va puesta a tierra.',
    checklistTopics: [
      'Distinguir energía primaria vs secundaria y fotovoltaica vs solar térmica (ACS 40–50 °C / selectiva 80 °C).',
      'Aplicar propiedades ópticas: absorbancia (0,03–0,97), emitancia, transmitancia e índice de refracción n = c/c₁.',
      'Evaluar sombras entre hileras y de obstáculos urbanos/topográficos con series climatológicas (OMM 30 años).',
      'Diferenciar esquemas aislados (CC, CA, CC/CA, bombeo directo), inyección a red (sincronismo + anti-isla) e híbridos.',
      'Exigir EPP básico de montaje: casco, guantes aislantes, arnés de seguridad, gafas y prohibición de carga manual de baterías pesadas.',
    ],
  },
  {
    id: 'edita-1-2',
    code: 'Bloque 1.2',
    pages: 'pp. 19–52',
    title: 'Componentes: Módulos, Estructuras, Baterías, Reguladores e Inversores',
    focusSummary:
      'Tecnologías de celda, ensayo EN 61215 (STC vs TONC), viento ≥150 km/h, acumuladores (Pb-Ácido, Ni-Cd, Litio), reguladores, electrónica de potencia PWM y sensores.',
    coreIntuition:
      'El campo fotovoltaico es una fuente de corriente limitada que cambia tensión con la temperatura (~30 °C por encima del ambiente a 1.000 W/m²). Cada componente aguas abajo (estructura, diodos bypass/bloqueo, regulador, acumulador e inversor) protege la energía útil frente al clima, las armónicas y las fallas.',
    formulas: [
      {
        symbol: 'Condiciones EN 61215',
        formula: 'STC: 1.000 W/m², 25 °C celda, AM 1,5  vs  TONC: 800 W/m², 20 °C amb, 1 m/s',
        meaning: 'STC define ficha nominal; TONC/NOCT refleja comportamiento térmico real al sol.',
      },
      {
        symbol: 'Empuje de Viento',
        formula: 'F = p · S · sen(α)   (diseño ≥ 150 km/h)',
        meaning: 'El viento trasero (tracción/arranque hacia arriba) suele ser más crítico que la compresión frontal.',
      },
      {
        symbol: 'Pérdidas Joule CC/CA',
        formula: 'ΔP_Joule < 5% de P_instalada',
        meaning: 'Tope admisible en cableado; inversores autónomos >500 W se conectan directo a bornes de batería.',
      },
      {
        symbol: 'Inversor Autónomo / Red',
        formula: 'P_inv_aislado ≥ 1,2 · P_carga (pico 200%)  |  Red: FP > 0,95, 0,85–1,1 Vac',
        meaning: 'Reserva frente a arranques inductivos en aisladas y calidad de onda/MPPT en red (>5 kW trifásico).',
      },
    ],
    renewableLink:
      'Las baterías LiFePO₄ soportan 2C–1C, recarga en 2 h y >6.000 ciclos al 80% DoD (~3% pérdida), superando al Pb-Sb/Pb-Ca cuando hay ciclos diarios profundos en Cuyo.',
    safetyOrDesignTrap:
      'Perforar estructuras de acero DESPUÉS del galvanizado en caliente (abre focos de corrosión), o instalar baterías abiertas sin ventilación para evacuar H₂/O₂ en sala de 20–25 °C.',
    checklistTopics: [
      'Comparar silicio mono/poli (10–15% clásico), amorfo a-Si, GaAs, CdTe, CIS y multiunión/tándem.',
      'Mantener separación de 3 cm entre módulos para ventilación y evitar perforar impermeabilización sin sellado.',
      'Diferenciar reguladores serie lineales, shunt/paralelo (obsoletos) y conmutados PWM/MPPT.',
      'Analizar topologías de inversores: medio puente (±V/2), puente completo (±V), push-pull (<10 kW) y trifásicos 3/6 ramas.',
      'Especificar instrumentos de campo: piranómetro OMM (±1% temp/linealidad/ángulo, ±2% espectral), albedómetro, pirheliómetro y Campbell-Stokes.',
    ],
  },
  {
    id: 'edita-1-3',
    code: 'Bloque 1.3',
    pages: 'pp. 53–65',
    title: 'Emplazamientos y Dimensionado Aislado, a Red e Híbrido',
    focusSummary:
      'Integración arquitectónica, método de los 6 pasos en aislada (mes peor), ecuación de batería Cn y regulador max(IG, IC), relación W/Wp = 0,8 en red y grupos híbridos.',
    coreIntuition:
      'Un sistema aislado se dimensiona para sobrevivir al mes más desfavorable (máxima diferencia Demanda − Irradiación) y a varios días sin sol (F = 5–10 días), descontando ~30% de pérdidas globales del sistema (+10% adicional si el campo no ajusta al voltaje de batería).',
    formulas: [
      {
        symbol: 'Energía FV Mensual',
        formula: 'E = P_FV · Z₂ · Z₃   |   EFV = P_inst · HSP · F_pérd / 1.000',
        meaning: 'Z₂ radiación horizontal diaria y Z₃ factor de inclinación/orientación; regla en red ~150 W/m² y ratio W/Wp ≈ 0,8.',
      },
      {
        symbol: 'Capacidad de Batería',
        formula: 'C_n [Ah] = (W · F) / (U_n · P_d)',
        meaning: 'W demanda diaria [Wh/d], F días de autonomía, U_n tensión CC (12/24/48 V), P_d profundidad de descarga.',
      },
      {
        symbol: 'Corriente de Regulador',
        formula: 'I_reg = máx(I_G, I_C)  donde I_G = I_R·N_R y I_C = P_DC/V_bat + P_AC/230',
        meaning: 'El regulador debe soportar la mayor corriente entre generación (cortocircuito ramas) y consumo simultáneo.',
      },
      {
        symbol: 'Cargador e Híbrido',
        formula: 'I_carg = 10%–20% C_n  |  P_grupo = P_sim · 1,4 (o 1,6 si >3 h / >28 °C)',
        meaning: 'Ventana CC de entrada de inversor ±15% y trifásico P [kW] = U · I · 1,732 · cosφ / 1.000.',
      },
    ],
    renewableLink:
      'En puestos rurales alejados de San Juan (Iglesia, Valle Fértil, Jáchal), evitar ramas de baterías en paralelo eligiendo celdas de mayor capacidad unitaria y 48 V mejora drásticamente la vida útil.',
    safetyOrDesignTrap:
      'Conectar cargas resistivas de calefacción eléctrica sobre sistemas FV aislados con baterías: dispara el tamaño del banco y agota la autonomía en horas.',
    checklistTopics: [
      'Ejecutar el protocolo de 6 pasos en sistemas aislados evitando ramas paralelas de baterías.',
      'Seleccionar entre acoplamiento FV+eólico en CC (mayor economía, batería común) o en CA (red local compartida).',
      'Aplicar tolerancia de entrada CC ±15% alrededor de Un al especificar inversores autónomos.',
      'Calcular potencia trifásica de grupo electrógeno de respaldo considerando factor de carga pesada 1,6×.',
    ],
  },
  {
    id: 'edita-1-4-5',
    code: 'Bloques 1.4–1.5',
    pages: 'pp. 66–106',
    title: 'Representación Simbólica, Proyectos, Replanteo, Dilatación y Presupuestos',
    focusSummary:
      'Vistas diédricas, simbología eléctrica explicativa/unifilar/multifilar, 5 documentos de proyecto, replanteo ≥30 cm, dilatación térmica ΔL y presupuestos/O&M.',
    coreIntuition:
      'Todo proyecto instalable exige coherencia estricta entre planos (diédrico + unifilar), replanteo en campo (>30 cm sobre suelo/azotea plana), holgura mecánica por dilatación térmica y desglose presupuestario completo con partida de mantenimiento anual (1–3% del CAPEX).',
    formulas: [
      {
        symbol: 'Dilatación Térmica Lineal',
        formula: 'ΔL = α · L₀ · ΔT   |   L = L₀ · (1 + α · ΔT)',
        meaning: 'α_Al = 23×10⁻⁶ °C⁻¹, α_Acero = 12×10⁻⁶, α_Cu = 17×10⁻⁶, α_Vidrio = 9×10⁻⁶, α_Pyrex = 3,3×10⁻⁶.',
      },
      {
        symbol: 'Esfuerzos Estructurales',
        formula: 'Compresión · Tracción · Flexión · Torsión · Cizalladura',
        meaning: 'Las 5 solicitaciones mecánicas que debe resistir la perfilería y anclajes ante viento y peso propio.',
      },
      {
        symbol: 'Presupuesto O&M',
        formula: 'OPEX_anual = 1% a 3% del CAPEX  |  Vida útil ≈ 25 años',
        meaning: 'Cubrir inspecciones preventivas y limpieza con agua para evitar hasta 5% de pérdida por suciedad.',
      },
    ],
    renewableLink:
      'Con amplitudes térmicas sanjuaninas superiores a 35–45 °C entre madrugada invernal y techo en enero, una fila continua de aluminio de 12 m dilata ~12,4 mm: exige juntas de dilatación para no tensionar marcos.',
    safetyOrDesignTrap:
      'Omitir Estudio de Seguridad y Salud cuando la obra supera los umbrales reglamentarios (duración >30 días con >20 operarios, >500 jornadas acumuladas o presupuesto ≥450.000 € de referencia).',
    checklistTopics: [
      'Diferenciar croquis a mano alzada, vistas diédricas (Alzado, Planta, LT) y perspectivas axonométricas/isométricas.',
      'Clasificar esquemas explicativos (funcionales, emplazamiento, circuitos) vs esquemas de conexiones (unifilar vs multifilar).',
      'Redactar los 5 tomos del proyecto: Memoria, Planos (plegado UNE A-4 con cajetín), Pliego, Presupuesto y Estudio de Seguridad.',
      'Ejecutar el replanteo respetando altura libre ≥30 cm y ordenanzas municipales de impacto visual en azoteas.',
    ],
  },
  {
    id: 'edita-2',
    code: 'Bloque 2',
    pages: 'pp. 107–135',
    title: 'Mantenimiento Preventivo, Instrumentación y Herramientas',
    focusSummary:
      'Periodicidades obligatorias (6 vs 12 meses según potencia y respaldo eólico), checklists por subsistema, densímetro en baterías, limpieza solo con agua y herramental.',
    coreIntuition:
      'El mantenimiento preventivo convierte un activo eléctrico en una inversión predecible de 25 años. La frecuencia mínima depende de la potencia y complejidad (6 meses si aislada >750 W, híbrida eólica o red >5 kW; 12 meses en equipos menores), con protocolos rígidos en densimetría de baterías y lavado sin detergentes.',
    formulas: [
      {
        symbol: 'Umbrales Preventivos',
        formula: 'Aislada ≤750 W o Red ≤5 kW → 12 m  |  Mayores o c/ Eólica → 6 m',
        meaning: 'Inspecciones generales mínimas establecidas en el §2.1.1 del manual.',
      },
      {
        symbol: 'Protocolo Densímetro',
        formula: 'Agitar suave → Esperar 1 h → Medir densidad → Recién reponer H₂O destilada',
        meaning: 'Reponer agua antes de medir falsea la lectura del electrolito ácido por estratificación.',
      },
      {
        symbol: 'Regla de Medición',
        formula: 'Voltímetro (Z alta) en paralelo  |  Amperímetro (Z baja) en serie / pinza',
        meaning: 'Errores de conexión generan cortocircuitos directos en baterías o strings CC.',
      },
    ],
    renewableLink:
      'El polvo fino en suspensión y el viento Zonda en San Juan hacen crítica la inspección visual/lavado semestral (solo agua limpia, nunca abrasivos ni jabones) para recuperar el ~5% perdido por suciedad.',
    safetyOrDesignTrap:
      'Limpiar paneles en seco raspando polvo (raya el vidrio antirreflejante), usar detergentes químicos o rellenar vasos de batería con agua corriente de red en lugar de agua destilada.',
    checklistTopics: [
      'Aplicar matriz de tareas cada 6 meses (captadores visuales, monitorización, densidad baterías, engrase eólico), 12 meses (torque, corrosión, diodos, protecciones, bornes) y 24 meses (nivel cubas).',
      'Operar multímetro, pinza amperométrica, vatímetro, óhmetro/puente de Wheatstone, frecuencímetro y radiómetros.',
      'Usar llave dinamométrica para pares de apriete y herramientas aisladas ergonómicas en borneras activas.',
      'Mantener bornes de acumuladores limpios con cepillo de alambre fino y grasa protectora anticorrosiva.',
    ],
  },
  {
    id: 'edita-3',
    code: 'Bloque 3',
    pages: 'pp. 136–146',
    title: 'Mantenimiento Correctivo y Diagnóstico Sistemático de Averías',
    focusSummary:
      'Los 5 síntomas típicos de usuario, priorización (parada total vs bajo rendimiento), metodología secuencial por puenteo/tensión y catálogo de fallas reales.',
    coreIntuition:
      'Un técnico experimentado nunca cambia placas o inversores al azar: primero clasifica si la planta está caída o subproduciendo, y luego aplica descarte secuencial midiendo tensión, continuidad y corriente rama por rama hasta aislar el componente o empalme fallado.',
    formulas: [
      {
        symbol: 'Triage de Urgencia',
        formula: 'Nivel 1: Parada total / Riesgo eléctrico  >  Nivel 2: Merma de rendimiento',
        meaning: 'Prioriza restablecer suministro crítico en aisladas y seguridad en red antes de optimizar pérdidas parciales.',
      },
      {
        symbol: 'Regla de Oro de Diagnóstico',
        formula: 'Inspección visual → Medir Voc / continuidad → Aislar rama → Recién sustituir',
        meaning: 'La mayoría de las fallas tras tormenta o verano se deben a bornes oxidados, fisuras UV o diodos/fusibles quemados.',
      },
    ],
    renewableLink:
      'En parques y techos comerciales de San Juan, las diferencias abruptas de corriente entre strings hermanos permiten detectar conectores MC4 recalentados o sombras de equipos HVAC sin desmontar módulos.',
    safetyOrDesignTrap:
      'Conectar un regulador o inversor en polaridad invertida o sin descargadores (varistores SPD) en zonas con descargas atmosféricas: destruye la etapa de potencia al instante.',
    checklistTopics: [
      'Diagnosticar los 5 síntomas del usuario: caída en día soleado, corte en aislada, fallo híbrido, factura elevada en red y ruidos anómalos.',
      'Resolver sombreados parciales (puntos calientes) reubicando módulos, podando obstáculos o revisando diodos bypass.',
      'Detectar vidrio roto / pérdida de estanqueidad por humedad interna y cableado degradado por rayos UV.',
      'Recuperar o reemplazar acumuladores sulfatados por subdimensionamiento o falta prolongada de ecualización.',
    ],
  },
  {
    id: 'edita-4',
    code: 'Bloque 4',
    pages: 'pp. 147–152',
    title: 'Gestión de Calidad ISO 9000 y Pliegos Técnicos',
    focusSummary:
      'Marcas de producto (CE, AENOR N, TÜV GS) vs sistemas de gestión (ISO 9001, 14001, OHSAS), familia ISO 9000 y estructura del Pliego de Prescripciones Técnicas.',
    coreIntuition:
      'La calidad fotovoltaica separa la certificación obligatoria del producto (marcado CE, normas IEC/TÜV sobre el panel o inversor) de la certificación de cómo trabaja la empresa instaladora (ISO 9001 calidad, ISO 14001 ambiente, OHSAS/ISO 45001 seguridad), cristalizadas ambas en el Pliego de Prescripciones Técnicas.',
    formulas: [
      {
        symbol: 'Tríada ISO 9000',
        formula: 'ISO 9000 (Vocabulario) · ISO 9001 (Certificable) · ISO 9004 (Mejora continua)',
        meaning: 'Evolución 1987 → 1994 → 2000 → 2008/2009 centrada en procesos y satisfacción documentada del cliente.',
      },
      {
        symbol: 'Pliego Técnico',
        formula: 'Especificaciones de Materiales/Equipos + Especificaciones de Ejecución/Montaje',
        meaning: 'Documento contractual que exige características mínimas medibles y pruebas de recepción en obra.',
      },
    ],
    renewableLink:
      'Licitar obras solares para pymes, parques o reparticiones públicas en San Juan exige distinguir marcas de seguridad de equipo (CE/IEC) frente a auditoría de procesos de obra y trazabilidad.',
    safetyOrDesignTrap:
      'Confundir el marcado CE o certificado de un módulo con una garantía de instalación: un excelente panel mal montado sin torque ni protecciones viola el pliego de ejecución.',
    checklistTopics: [
      'Diferenciar sellos de producto (CE, AENOR N, TÜV GS) de certificaciones de sistema de gestión.',
      'Comprender la función de ISO 9000, ISO 9001 e ISO 9004 en empresas de ingeniería e instalación solar.',
      'Redactar cláusulas de recepción de materiales y ensayos de ejecución en el Pliego de Prescripciones Técnicas Particulares.',
    ],
  },
];

export interface SolarWorkedCase {
  id: string;
  manualRef: string;
  title: string;
  statement: string;
  givenData: string[];
  solutionSteps: string[];
  finalResult: string;
  engineeringLesson: string;
}

export const SOLAR_WORKED_CASES: SolarWorkedCase[] = [
  {
    id: 'case-tilt-rad',
    manualRef: '§1.1.2 (pp. 9–11)',
    title: 'Conversión de Irradiación Horizontal a Plano Inclinado y Regla de Latitud',
    statement:
      'En un día despejado de invierno con elevación solar α = 35° al mediodía y radiación sobre plano horizontal S_hor = 3,8 kWh/m², se instala un campo FV en San Juan (φ = 31,5° S) con inclinación invernal recomendada β = φ + 10° ≈ 41,5° mirando al Norte (desvío acimutal 15°).',
    givenData: ['S_hor = 3,8 kWh/m²', 'α = 35° · β = 41,5°', 'Desvío acimut = 15° (0,2%/°)'],
    solutionSteps: [
      'Aplicar la ecuación geométrica del manual: S_módulo = S_hor · sen(α + β) / sen(α).',
      'sen(35° + 41,5°) = sen(76,5°) = 0,9724; sen(35°) = 0,5736 → Factor geométrico = 1,695.',
      'S_módulo ideal = 3,8 × 1,695 = 6,44 kWh/m².',
      'Aplicar penalización acimutal del manual (~0,2% por grado): 15° × 0,2% = 3,0% → S_efectiva = 6,44 × 0,97 = 6,25 kWh/m².',
    ],
    finalResult: 'S_efectiva = 6,25 kWh/m²·día (+64% de captación invernal frente a un panel plano horizontal).',
    engineeringLesson:
      'En latitud de San Juan, inclinar a φ + 10° hacia el Norte recupera el rendimiento invernal crítico cuando los días son más cortos.',
  },
  {
    id: 'case-offgrid-bank',
    manualRef: '§1.3.2 (pp. 56–59)',
    title: 'Dimensionado Completo de Banco de Baterías, Cargador y Regulador Aislado',
    statement:
      'Una vivienda rural aislada consume W = 4.200 Wh/día en 24 V CC nominales, con cargas simultáneas de 1.500 W CA (230 V) y 120 W CC. Se exigen F = 5 días de autonomía con baterías estacionarias de plomo-ácido (Pd = 0,55) y campo de 4 ramas paralelas de Isc = 9,5 A.',
    givenData: ['W = 4.200 Wh/d · F = 5 d', 'Un = 24 V · Pd = 0,55', 'Campo: 4 ramas × 9,5 A'],
    solutionSteps: [
      'Calcular capacidad nominal del banco: Cn = (W · F) / (Un · Pd) = (4.200 × 5) / (24 × 0,55) = 21.000 / 13,2 = 1.590,9 Ah (en 24 V → 38,2 kWh brutos).',
      'Calcular corriente de cargador auxiliar recomendada (10%–20% de Cn): 159 A a 318 A.',
      'Calcular corriente máxima en el regulador: I_G = 9,5 × 4 = 38,0 A; I_C = 120/24 + 1.500/230 = 5,0 + 6,52 = 11,52 A → I_reg = máx(38,0; 11,52) = 38,0 A (adoptar ≥ 45–50 A comercial).',
      'Dimensionar inversor autónomo: P_cont ≥ 1,2 × (1.500 + 120) = 1.944 W (pico arranque ≥ 3.240 W), conectado directo a bornes de batería por superar 500 W, con ventana CC 24 V ± 15% (20,4–27,6 V).',
    ],
    finalResult: 'Banco 24 V / 1.600 Ah · Regulador ≥ 45 A · Inversor 2.000 W continuo (conexión directa a batería).',
    engineeringLesson:
      'Nunca colocar un inversor de más de 500 W a la salida de carga del regulador: el manual exige cableado directo a baterías con su propia protección.',
  },
  {
    id: 'case-hybrid-genset',
    manualRef: '§1.3.6 (p. 64)',
    title: 'Dimensionado de Grupo Electrógeno de Apoyo en Régimen Pesado Híbrido',
    statement:
      'Un establecimiento agropecuario híbrido FV-diésel tiene una carga simultánea total de 8.500 W y operará en verano sanjuanino con temperatura ambiente superior a 28 °C durante turnos continuos de 5 horas.',
    givenData: ['P_cargas = 8.500 W', 'T_amb > 28 °C y t > 3 h', 'Factor servicio pesado = 1,6×'],
    solutionSteps: [
      'Por superar 3 horas continuas y 28 °C de ambiente, el §1.3.6 exige aplicar factor 1,6× en lugar de 1,4×.',
      'Potencia mínima requerida del generador: P_grupo = 8.500 W × 1,6 = 13.600 W (13,6 kW activos).',
      'Si el grupo es trifásico de 380 V y cos φ = 0,8, la corriente por fase a 13,6 kW será: I = 13.600 / (380 × 1,732 × 0,8) = 25,8 A.',
    ],
    finalResult: 'Especificar grupo electrógeno de al menos 13,6 kW útiles (~17 kVA a cos φ 0,8).',
    engineeringLesson:
      'El aire caliente reduce la densidad de admisión del motor térmico; ignorar el factor 1,6× provoca caídas de frecuencia y disparo por sobretemperatura.',
  },
  {
    id: 'case-wind-thermal',
    manualRef: '§1.2.2 (p. 25) y §1.5.13 (p. 97)',
    title: 'Empuje de Viento de Diseño (150 km/h) y Dilatación Térmica de Perfilería',
    statement:
      'Un arreglo coplanar/inclinado de 18 m² a β = 30° en estructura de aluminio anodizado de L₀ = 12 m enfrenta una racha de viento Zonda de 150 km/h y un salto térmico anual ΔT = 55 °C (−5 °C a +50 °C en perfil).',
    givenData: ['S = 18 m² · β = 30°', 'v = 150 km/h (41,7 m/s)', 'Aluminio: L₀ = 12 m, ΔT = 55 °C'],
    solutionSteps: [
      'Presión dinámica del viento a 41,67 m/s: p = 0,5 × 1,225 × 41,67² = 1.063 Pa.',
      'Fuerza normal sobre el arreglo (§1.2.2): F = p · S · sen(30°) = 1.063 × 18 × 0,5 = 9.570 N (~975 kgf).',
      'Dilatación térmica lineal del aluminio (α = 23×10⁻⁶ °C⁻¹): ΔL = 23×10⁻⁶ × 12 m × 55 °C = 0,01518 m = 15,2 mm.',
      'En acero galvanizado (α = 12×10⁻⁶ °C⁻¹), el mismo tramo dilataría solo 7,9 mm.',
    ],
    finalResult: 'Anclajes para ~975 kgf (tracción trasera crítica) y junta de dilatación obligatoria > 15 mm cada 12 m de aluminio.',
    engineeringLesson:
      'Si no se deja junta térmica en perfiles continuos de aluminio, la dilatación pandea los rieles o quiebra las grapas terminales de los módulos.',
  },
  {
    id: 'case-om-hydrometer',
    manualRef: '§1.5.14, §2.1.1 y §2.9',
    title: 'Planificación Preventiva, Protocolo de Densímetro y Presupuesto Anual O&M',
    statement:
      'Se entrega una planta conectada a red de 12 kWp con CAPEX total de USD 14.000 más un banco auxiliar aislado de respaldo en plomo-ácido abierto de 1.200 W.',
    givenData: ['Red > 5 kW (12 kWp)', 'Aislada > 750 W (1,2 kW)', 'CAPEX = USD 14.000'],
    solutionSteps: [
      'Por superar ambos umbrales (>5 kW en red y >750 W en aislada), la inspección preventiva mínima es cada 6 meses.',
      'Presupuesto anual de O&M según §1.5.14 (1%–3% del valor instalado): USD 140 a USD 420 por año.',
      'Protocolo correcto de vasos abiertos cada 6 meses: agitar suave → esperar 1 hora → medir con densímetro → recién entonces agregar agua destilada si falta nivel.',
      'Limpieza semestral de vidrio solo con agua (sin detergentes ni raspar en seco) para evitar pérdidas del ~5% por suciedad.',
    ],
    finalResult: 'Frecuencia semestral (6 meses) · Presupuesto O&M USD 140–420/año · Cero químicos sobre paneles.',
    engineeringLesson:
      'El orden estricto en baterías (medir densidad ANTES de reponer agua destilada) evita diagnósticos falsos de descarga o sulfatación.',
  },
  {
    id: 'case-fault-diagnosis',
    manualRef: '§3.2–3.5 (pp. 137–146)',
    title: 'Diagnóstico Secuencial de Caída de Generación en Día Despejado',
    statement:
      'El propietario reporta que en un día completamente soleado la generación diaria cayó 35% respecto al historial del mes anterior, sin corte total ni alarmas en el tablero CA.',
    givenData: ['Síntoma: caída parcial en día solar', 'Prioridad: Nivel 2 (merma)', 'Método: descarte secuencial'],
    solutionSteps: [
      'Paso 1 (Visual y sombreado): comprobar polvo acumulado, nidos, vegetación crecida y estado de vidrios/juntas (descartar puntos calientes).',
      'Paso 2 (Medición en paralelo): con pinza amperométrica CC medir corriente de cada rama/string por separado para localizar cuál aporta 0 A o corriente baja.',
      'Paso 3 (Tensión y continuidad): aislar la rama sospechosa y verificar Voc, estado de diodos bypass, fusible de rama y apriete/oxidación en borneras e intemperie UV.',
      'Paso 4 (Sustitución selectiva): una vez hallado un conector recalentado o diodo en corto, reparar la falla puntual antes de sospechar del inversor.',
    ],
    finalResult: 'Falla localizada en rama 2 por conector oxidado/diodo abierto sin sustituciones ciegas de equipos.',
    engineeringLesson:
      'El §3.3 insiste en descartar fallas externas y medir continuidad/tensión paso a paso antes de reemplazar electrónica.',
  },
];

export interface SolarFaultScenario {
  id: string;
  symptom: string;
  priority: 'Crítica (Parada Total / Riesgo)' | 'Media (Merma de Rendimiento)';
  primaryInstrument: string;
  probableCauses: string[];
  diagnosticSteps: string[];
  correctiveAction: string;
}

export const SOLAR_FAULT_SCENARIOS: SolarFaultScenario[] = [
  {
    id: 'fault-sunny-drop',
    symptom: '1. La instalación produce menos energía de la esperada en un día soleado',
    priority: 'Media (Merma de Rendimiento)',
    primaryInstrument: 'Pinza amperométrica CC + Piranómetro / Termómetro IR',
    probableCauses: [
      'Suciedad acumulada o polvo Zonda (merma típica hasta 5%)',
      'Sombreado parcial nuevo (ramas, antenas, depósitos) generando puntos calientes',
      'Diodo bypass dañado, rama desconectada o cableado UV oxidado',
    ],
    diagnosticSteps: [
      'Comparar potencia real contra irradiancia incidente y temperatura de módulo.',
      'Medir corriente CC de cada string individual para identificar la rama rezagada.',
      'Inspeccionar cajas de conexión buscando humedad, terminales sulfatados o falsos contactos.',
    ],
    correctiveAction:
      'Lavar módulos solo con agua, podar/reubicar sombras, reemplazar diodos bypass o cables dañados y reapretar bornes con par nominal.',
  },
  {
    id: 'fault-offgrid-blackout',
    symptom: '2. El sistema aislado deja de suministrar energía eléctrica',
    priority: 'Crítica (Parada Total / Riesgo)',
    primaryInstrument: 'Multímetro CAT III (CC/CA) + Densímetro de electrolito',
    probableCauses: [
      'Descarga profunda de baterías por exceso de consumo o autonomía insuficiente',
      'Corte por baja tensión del regulador/inversor (fuera de ventana ±15% Un)',
      'Fusible CC principal fundido o batería sulfatada irreversiblemente',
    ],
    diagnosticSteps: [
      'Medir tensión en bornes de batería (en vacío y con carga mínima) y densidad por vaso tras 1 h de reposo.',
      'Comprobar continuidad de fusibles CC, magnetotérmicos e interruptor diferencial.',
      'Verificar tensión Voc del campo FV en entrada del regulador para asegurar que recarga.',
    ],
    correctiveAction:
      'Desconectar cargas no esenciales, recargar banco (cargador al 10–20% Cn o grupo de apoyo), sustituir fusible tras hallar causa o reemplazar celdas sulfatadas.',
  },
  {
    id: 'fault-hybrid-backup',
    symptom: '3. En sistema híbrido falla el equipo de respaldo (eólico o grupo electrógeno)',
    priority: 'Crítica (Parada Total / Riesgo)',
    primaryInstrument: 'Frecuencímetro + Multímetro / Analizador CA',
    probableCauses: [
      'Grupo electrógeno subdimensionado (<1,4× o <1,6× en clima cálido >28 °C)',
      'Fallo en conmutación automática / relé o regulador eólico bloqueado',
      'Frecuencia o tensión fuera de rango rechazada por el inversor cargador',
    ],
    diagnosticSteps: [
      'Verificar nivel de combustible, batería de arranque del grupo y tensión/frecuencia en vacío.',
      'Revisar engrase mecánico y frenado de seguridad en apoyo eólico.',
      'Comprobar contactor de transferencia y relé de mando automático.',
    ],
    correctiveAction:
      'Calibrar tensión/frecuencia del generador, repartir cargas pesadas y reparar relé de transferencia o regulador eólico.',
  },
  {
    id: 'fault-grid-bill',
    symptom: '4. Instalación conectada a red sin reducción esperada en factura eléctrica',
    priority: 'Media (Merma de Rendimiento)',
    primaryInstrument: 'Vatímetro / Analizador de Energía + Medidor Bidireccional',
    probableCauses: [
      'Inversor desconectado por protección de red (tensión fuera de 0,85–1,1 Vac) o disparo de diferencial',
      'Fallo de registro o lectura de medidor bidireccional / monitorización',
      'Aumento no advertido del consumo diurno o nocturno del usuario',
    ],
    diagnosticSteps: [
      'Verificar estado de led/alarmas del inversor y registrar logs históricos del datalogger.',
      'Medir tensión de red en tablero CA para detectar sobretensiones de línea que provocan corte anti-isla.',
      'Contrastar energía inyectada en inversor vs lectura del medidor fiscal.',
    ],
    correctiveAction:
      'Reponer protecciones tras validar aislación, ajustar o reclamar banda de tensión ante distribuidora y reprogramar consumos al horario solar.',
  },
  {
    id: 'fault-noise-arc',
    symptom: '5. Ruidos anómalos, chasquidos o calentamiento en tablero / inversor / estructura',
    priority: 'Crítica (Parada Total / Riesgo)',
    primaryInstrument: 'Termómetro IR + Llave Dinamométrica + Telurímetro',
    probableCauses: [
      'Ventilador de inversor obstruido por polvo o rodamiento dañado',
      'Falso contacto en bornera provocando microarcos CC o calentamiento Joule',
      'Flama/vibración en estructura suelta por ráfagas de viento o dilatación sin junta',
    ],
    diagnosticSteps: [
      'Cortar carga en secuencia segura (CA luego seccionador CC) antes de abrir tableros.',
      'Medir temperatura superficial en borneras, fusibles y conectores MC4.',
      'Comprobar apriete mecánico de perfilería y limpieza de filtros del inversor.',
    ],
    correctiveAction:
      'Saneamiento de bornes recalentados, limpieza de ventilación forzada, reposición de fusibles/varistores SPD y reapriete estructural.',
  },
];

export interface SolarInstrumentSpec {
  id: string;
  name: string;
  sectionRef: string;
  measures: string;
  connectionRule: string;
  precisionOrLimit: string;
}

export const SOLAR_INSTRUMENT_GUIDE: SolarInstrumentSpec[] = [
  {
    id: 'pyranometer',
    name: 'Piranómetro (Termopila / Fotocélula)',
    sectionRef: '§1.2.8 y §2.2.1',
    measures: 'Radiación solar global en plano horizontal o inclinado (W/m²).',
    connectionRule: 'Montar nivelado en el mismo plano de los captadores libre de sombras.',
    precisionOrLimit: 'OMM: temp ±1%, espectral ±2%, linealidad ±1%, ángulo ±1% (doble cúpula vidrio).',
  },
  {
    id: 'albedometer',
    name: 'Albedómetro',
    sectionRef: '§1.2.8 y §2.2.1',
    measures: 'Radiación neta = incidente superior − reflejada inferior (albedo R).',
    connectionRule: 'Dos piranómetros opuestos (uno mirando al cenit y otro al suelo).',
    precisionOrLimit: 'Clave para validar ganancia trasera en plantas bifaciales sobre ripio claro.',
  },
  {
    id: 'pyrheliometer',
    name: 'Pirheliómetro + Heliógrafo Campbell-Stokes',
    sectionRef: '§1.2.8',
    measures: 'Radiación directa normal (DNI) y horas de insolación real diaria.',
    connectionRule: 'Pirheliómetro sobre seguidor solar de 2 ejes; esfera de vidrio quema banda calibrada.',
    precisionOrLimit: 'Referencia climatológica para series OMM de largo plazo (30 años).',
  },
  {
    id: 'hydrometer',
    name: 'Densímetro de Flotador',
    sectionRef: '§2.2.1 y §2.9',
    measures: 'Densidad específica del electrolito (estado de carga y salud en Pb-Ácido abierto).',
    connectionRule: 'Agitar suavemente y reposar 1 h antes de aspirar; agregar agua destilada DESPUÉS.',
    precisionOrLimit: 'Obligatorio cada 6 meses para detectar estratificación o sulfatación temprana.',
  },
  {
    id: 'multimeter',
    name: 'Voltímetro / Multímetro CAT III',
    sectionRef: '§2.2.1',
    measures: 'Tensión CC/CA (Voc, V_bat, U_red) y continuidad sin carga.',
    connectionRule: 'Alta impedancia de entrada conectado siempre EN PARALELO sobre los bornes.',
    precisionOrLimit: 'Categoría mínima CAT III 600–1.000 V en circuitos fotovoltaicos.',
  },
  {
    id: 'clamp-meter',
    name: 'Amperímetro / Pinza Amperométrica',
    sectionRef: '§2.2.1',
    measures: 'Corriente por string CC o fase CA sin abrir el circuito bajo carga.',
    connectionRule: 'Baja impedancia si es serie; en pinza abrazar SOLO UN conductor (si abrazás 2 se anulan).',
    precisionOrLimit: 'Indispensable para comparar corrientes de ramas paralelas bajo sol estable.',
  },
  {
    id: 'wheatstone',
    name: 'Óhmetro y Puente de Wheatstone',
    sectionRef: '§2.2.1',
    measures: 'Resistencias de aislamiento, continuidad de puesta a tierra y empalmes.',
    connectionRule: 'Medir SIEMPRE con el circuito completamente desenergizado y aislado.',
    precisionOrLimit: 'Detecta resistencia anómala en bornes oxidados o puestas a tierra deficientes.',
  },
  {
    id: 'wattmeter-freq',
    name: 'Vatímetro y Frecuencímetro',
    sectionRef: '§2.2.1',
    measures: 'Potencia activa entregada (W), factor de potencia y frecuencia CA (50 Hz).',
    connectionRule: 'Bobina voltimétrica en paralelo y amperométrica en serie / transformador de corriente.',
    precisionOrLimit: 'Valida cumplimiento de inversor en red (FP > 0,95) y estabilidad de grupo electrógeno.',
  },
];

export interface SolarQuizQuestion {
  id: string;
  sectionRef: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const SOLAR_MANUAL_QUIZ: SolarQuizQuestion[] = [
  {
    id: 'sq1',
    sectionRef: '§1.1.2 (p. 11)',
    question:
      'Para una instalación en el Hemisferio Sur (ej. San Juan 31,5° S o Johannesburgo 25° S) priorizando invierno o captación anual uniforme, ¿cuál es la orientación e inclinación recomendada por el manual?',
    options: [
      'Orientación Sur con inclinación igual a la latitud − 10°',
      'Orientación Norte con inclinación β = Latitud + 10° (nunca menor a 15° para drenaje)',
      'Completamente horizontal (0°) para captar igual todo el año',
      'Orientación Oeste con inclinación fija de 65°',
    ],
    correctIndex: 1,
    explanation:
      'En el hemisferio sur los captadores miran al Norte verdadero; el manual fija β = φ + 10° para invierno/anual y exige >15° mínimos para escurrimiento de agua (≥45° con nieve).',
  },
  {
    id: 'sq2',
    sectionRef: '§1.2.1 (p. 22)',
    question:
      '¿Qué condiciones definen el ensayo normalizado EN 61215 en condiciones estándar (STC) frente a TONC/NOCT?',
    options: [
      'STC usa 800 W/m² y 20 °C ambiente; TONC usa 1.000 W/m² y 25 °C de celda',
      'STC usa 1.000 W/m², AM 1,5 y 25 °C de célula; TONC usa 800 W/m², 20 °C ambiente y viento 1 m/s',
      'Ambos ensayos se realizan únicamente en oscuridad con fuente CC controlada',
      'STC mide solo tensión en vacío sin incidencia normal',
    ],
    correctIndex: 1,
    explanation:
      'EN 61215 define STC (1.000 W/m², AM 1,5, 25 °C de célula) para potencia nominal y TONC/NOCT (800 W/m², 20 °C ambiente, 1 m/s viento) para estimar el calentamiento real.',
  },
  {
    id: 'sq3',
    sectionRef: '§1.2.2 (pp. 25–26)',
    question:
      'En el diseño mecánico de estructuras FV, ¿cuál es la velocidad mínima de viento de diseño y la dirección de carga más crítica?',
    options: [
      '80 km/h frontal en compresión únicamente',
      '150 km/h mínimo; el viento posterior (tracción/arranque hacia arriba) es más peligroso que la compresión',
      '100 km/h con módulos pegados sin separación entre sí',
      '200 km/h únicamente en estructuras de seguimiento pasivo',
    ],
    correctIndex: 1,
    explanation:
      'El §1.2.2 exige soportar como mínimo 150 km/h, señalando que la succión trasera (tracción) arranca anclajes con mayor facilidad que el empuje frontal, y pide 3 cm entre placas para ventilación.',
  },
  {
    id: 'sq4',
    sectionRef: '§1.2.6 (p. 41)',
    question:
      'En una instalación FV autónoma con baterías, ¿qué regla de seguridad y potencia rige para inversores mayores a 500 W?',
    options: [
      'Deben conectarse a la salida de cargas CC del regulador para que este los corte',
      'Se conectan directamente a bornes de la batería, con potencia ≥ 1,2× la carga simultánea y 200% en pico',
      'Solo pueden funcionar sin baterías directamente desde los módulos',
      'Requieren obligatoriamente topología push-pull por encima de 10 kW',
    ],
    correctIndex: 1,
    explanation:
      'Inversores >500 W exceden la corriente admisible de la salida de consumo del regulador y deben cablearse directos a batería; su potencia continua supera en 20% las cargas y aguanta 200% de arranque.',
  },
  {
    id: 'sq5',
    sectionRef: '§1.3.2 (p. 57)',
    question:
      'Al dimensionar el regulador de carga en un sistema aislado, ¿cómo se determina su corriente nominal mínima?',
    options: [
      'Se toma la mitad de la corriente de cortocircuito de un solo módulo',
      'I_reg = máx(I_G, I_C), donde I_G = I_R · N_R (ramas) e I_C = P_DC/V_bat + P_AC/230',
      'Se calcula dividiendo los días de autonomía F por la profundidad de descarga Pd',
      'Se adopta siempre igual a 10 A independientemente de las ramas paralelas',
    ],
    correctIndex: 1,
    explanation:
      'El regulador debe soportar sin dañarse la mayor corriente posible entre el generador FV en paralelo (I_G) y el consumo simultáneo (I_C).',
  },
  {
    id: 'sq6',
    sectionRef: '§1.3.6 (p. 64)',
    question:
      'En un sistema híbrido con grupo electrógeno operando más de 3 horas continuas o con temperatura ambiente > 28 °C, ¿por qué factor mínimo se multiplica la carga simultánea?',
    options: ['1,05×', '1,2×', '1,4×', '1,6×'],
    correctIndex: 3,
    explanation:
      'El manual especifica 1,4× para operación intermitente normal y 1,6× en servicio pesado (>3 h continuas o T_amb > 28 °C).',
  },
  {
    id: 'sq7',
    sectionRef: '§1.5.13 (p. 97)',
    question:
      'Para un mismo largo L₀ y salto térmico ΔT, ¿cómo se compara la dilatación térmica lineal del aluminio anodizado frente al acero galvanizado?',
    options: [
      'El aluminio dilata casi el doble que el acero (α_Al = 23×10⁻⁶ vs α_Acero = 12×10⁻⁶ °C⁻¹)',
      'El acero dilata tres veces más que el aluminio',
      'Ambos poseen idéntico coeficiente de dilatación lineal',
      'El aluminio se contrae al calentarse bajo radiación solar',
    ],
    correctIndex: 0,
    explanation:
      'Con α_Al = 23×10⁻⁶ frente a α_Acero = 12×10⁻⁶ °C⁻¹, la perfilería de aluminio exige juntas de dilatación más frecuentes en hileras largas.',
  },
  {
    id: 'sq8',
    sectionRef: '§2.1.1 (p. 111)',
    question:
      'Según las frecuencias mínimas de mantenimiento preventivo del manual, ¿qué instalaciones exigen revisión general cada 6 meses en lugar de 12 meses?',
    options: [
      'Únicamente parques solares mayores a 10 MW',
      'Aisladas > 750 W, aisladas con apoyo eólico (cualquier potencia) y conectadas a red > 5 kW',
      'Solo instalaciones residenciales de 12 V con un panel',
      'Ninguna: todas se inspeccionan cada 24 meses',
    ],
    correctIndex: 1,
    explanation:
      'El §2.1.1 fija 12 meses para aisladas ≤750 W y red ≤5 kW, y 6 meses obligatorios para aisladas >750 W, híbridas con viento de cualquier potencia y red >5 kW.',
  },
  {
    id: 'sq9',
    sectionRef: '§2.9 y §2.11 (pp. 129–133)',
    question:
      '¿Cuál es la práctica correcta al limpiar módulos solares y medir densidad en baterías abiertas?',
    options: [
      'Lavar paneles con detergente desengrasante y agregar agua común antes de medir con densímetro',
      'Lavar paneles solo con agua (sin detergentes ni raspar en seco); en baterías, medir densidad tras 1 h de reposo y agregar agua destilada DESPUÉS',
      'Raspar escarcha con espátula metálica y cargar el acumulador a corriente taper sin control',
      'Limpiar módulos al mediodía con agua helada a presión directa sobre cajas de conexión',
    ],
    correctIndex: 1,
    explanation:
      'Los detergentes y raspados dañan el vidrio y juntas; añadir agua antes de medir densidad altera la lectura por dilución superficial.',
  },
  {
    id: 'sq10',
    sectionRef: '§4.1 (pp. 147–151)',
    question:
      '¿Qué diferencia existe entre el marcado CE / AENOR N y las normas ISO 9001 / ISO 14001 dentro de la gestión de calidad fotovoltaica?',
    options: [
      'CE e ISO 9001 son idénticos e intercambiables para paneles solares',
      'CE / TÜV / AENOR N certifican conformidad de producto; ISO 9001 e ISO 14001 certifican el sistema de gestión de calidad y ambiente de la organización',
      'ISO 9000 es la única norma certificable ante organismos externos y reemplaza los planos',
      'El Pliego de Condiciones Técnicas sustituye la obligación de seguridad eléctrica',
    ],
    correctIndex: 1,
    explanation:
      'El §4.1 distingue marcas de producto (CE, AENOR N, TÜV GS) de sistemas de gestión organizacional (ISO 9001 certificable, ISO 9000 vocabulario, ISO 9004 mejora).',
  },
];
