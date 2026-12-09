// Exhaustive Curriculum Content & Worked Problems from:
// Dr. Ing. Hernán Emilio Tacca (2020), "Conceptos Básicos de Electrotecnia", LABCATYP - FIUBA - UBA.

export const TACCA_BOOK_PDF_URL =
  'https://campusgrado.fi.uba.ar/pluginfile.php/134516/mod_folder/content/0/Conceptos%20B%C3%A1sicos%20de%20Electrotecnia_Tacca.pdf';

export interface TaccaFormulaItem {
  symbol: string;
  formula: string;
  meaning: string;
}

export interface TaccaChapterRecord {
  id: string;
  code: string;
  title: string;
  pages: string;
  focusSummary: string;
  coreIntuition: string;
  renewableLink: string;
  safetyOrDesignTrap: string;
  formulas: TaccaFormulaItem[];
  checklistTopics: string[];
}

export interface TaccaWorkedProblem {
  id: string;
  bookRef: string;
  title: string;
  statement: string;
  givenData: string[];
  solutionSteps: string[];
  finalResult: string;
  engineeringLesson: string;
}

export interface ElectrotecniaQuizQuestion {
  id: string;
  chapterRef: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const TACCA_CHAPTERS: TaccaChapterRecord[] = [
  {
    id: 'cap1',
    code: 'Capítulo 1',
    title: 'Nociones Generales, Fasores y Ventaja Polifásica',
    pages: 'pp. 1–12',
    focusSummary:
      'Guerra de las corrientes (CC vs CA), valores medio/eficaz/pico, factores de cresta y forma, condiciones estrictas del fasor y teorema del 1/4 de cobre polifásico.',
    coreIntuition:
      'La CA triunfó históricamente por el transformador, la línea de transmisión y el motor de inducción trifásico de Tesla cuyo par es constante en el tiempo, mientras en monofásica la potencia pulsa al doble de frecuencia (2ω). Además, para igual potencia, distancia y pérdida Joule, una línea polifásica ahorra exactamente el 75% de cobre respecto a la monofásica.',
    renewableLink:
      'Base directa para dimensionar secciones de conductores desde strings FV hasta líneas trifásicas 380/220 V y entender por qué los inversores de >5 kW pasan a ser trifásicos.',
    safetyOrDesignTrap:
      'Error clásico: aplicar fasores a ondas triangulares o pulsantes. Solo las ondas perfectamente senoidales de igual frecuencia cumplen la condición de cierre bajo suma lineal requerida por los fasores.',
    formulas: [
      {
        symbol: 'V_ef (RMS)',
        formula: 'V_ef = √( (1/T) ∫₀ᵀ v²(t) dt )  |  Senoidal: V_m / √2',
        meaning: 'Tensión continua equivalente que produce idéntica disipación térmica en una resistencia.',
      },
      {
        symbol: 'F_CR / F_f',
        formula: 'F_CR3 = V_m / V_ef  |  F_f2 = V_ef / |V_med|',
        meaning: 'Factor de cresta (√2 en seno) y Factor de forma (π/(2√2) ≈ 1,11 en seno).',
      },
      {
        symbol: 'Ahorro Cobre',
        formula: 'V_C(polifásica) = (1 / 4) · V_C(monofásica)',
        meaning: 'La transmisión trifásica usa solo el 25% de volumen de cobre para idéntica pérdida Joule y tensión de fase.',
      },
    ],
    checklistTopics: [
      'Distinguir valor medio signado V_med vs rectificado |V_med| vs valor eficaz verdadero True-RMS.',
      'Verificar ortogonalidad: X_ef = √(X1² + X2²) vale cuando ∫ x1·x2 dt = 0 (armónicas distintas).',
      'Comprobar las 2 condiciones para representar una magnitud periódica mediante fasores.',
      'Explicar por qué p(t) trifásica equilibrada es constante (= 3·P_F) y evita vibración en motores.',
    ],
  },
  {
    id: 'cap2',
    code: 'Capítulo 2',
    title: 'Sistemas de Potencia con Ondas Sinusoidales',
    pages: 'pp. 13–27',
    focusSummary:
      'Potencia compleja S̄ = P + jQ, convención inductiva en 4 cuadrantes, teorema de conservación, transformación Kennelly Y↔Δ, mallas desequilibradas, secuencímetro y potencia equivalente de Buchholtz / DIN 40110 / IEEE 1459.',
    coreIntuition:
      'En sistemas desequilibrados sin neutro el punto estrella se desplaza (V_ON ≠ 0). Por eso el secuencímetro de 2 lámparas + 1 capacitor hace brillar la fase T e inhibe R en secuencia R-S-T. Y en sistemas desequilibrados, la potencia aparente vectorial S_V = √(P²+Q²) puede marcar FP=1 aun con corrientes circulando y calentando cables, razón por la cual Buchholtz, DIN 40110 e IEEE 1459 definen S_eq = 3·V_eq·I_eq.',
    renewableLink:
      'Imprescindible para conectar inversores trifásicos o cargas monofásicas distribuidas sin disparar desplazamientos de neutro ni errores de facturación en tarifas industriales.',
    safetyOrDesignTrap:
      'Error de diseño: creer que si Q_R + Q_S + Q_T = 0 (una fase inductiva compensa otra capacitiva), la línea no tiene pérdidas reactivas. Cada fase mantiene pérdidas Joule proporcionales a (Q_i / V_i)² · R_S.',
    formulas: [
      {
        symbol: 'Potencia Compleja',
        formula: 'S̄ = V̄ · Ī* = P + jQ  |  S = √(P² + Q²)',
        meaning: 'Convención estándar: Q > 0 en carga inductiva (corriente atrasa respecto a tensión).',
      },
      {
        symbol: 'Kennelly Δ→Y',
        formula: 'Z_RY = (Z_RSΔ · Z_RTΔ) / (Z_RSΔ + Z_STΔ + Z_TRΔ)',
        meaning: 'Permite reducir redes trifásicas en triángulo desbalanceadas a estrella equivalente.',
      },
      {
        symbol: 'Buchholtz S_eq',
        formula: 'S_eq = 3 · V_eq · I_eq  con  I_eq = √((I_R² + I_S² + I_T² + I_N²)/3)',
        meaning: 'Cota física real de potencia máxima transmisible ante desequilibrios.',
      },
    ],
    checklistTopics: [
      'Interpretar los 4 cuadrantes (carga R-L, carga R-C, generador/inversor bidireccional en red).',
      'Aplicar Kennelly Y↔Δ y resolver redes desequilibradas con desplazamiento de neutro.',
      'Armar e interpretar el secuencímetro analógico de Tacca (regla mnemotécnica A-B-C-D-E).',
      'Contrastar S_V (vectorial), S_A (aritmética) y S_eq (Buchholtz / IEEE 1459-2010).',
    ],
  },
  {
    id: 'cap3',
    code: 'Capítulo 3',
    title: 'Ondas No Sinusoidales, Armónicos y Calidad de Energía',
    pages: 'pp. 29–74',
    focusSummary:
      'Potencia de distorsión D, potencia no activa de Fryze P_NA, definiciones Q (Budeanu, Depenbrock, Czarnecki, Sharon), tasas THD, Factor K, simetrías de Fourier, armónicas triples homopolares (3k), cargas variantes D_R y CC pulsante.',
    coreIntuition:
      'Los rectificadores de diodos, variadores de velocidad (VFD) e inversores introducen armónicos. Un puente rectificador 1φ sin reactancia puede tener cos φ1 = 1 y aun así FP = 0,900 por pura distorsión D. Las armónicas triples (3, 9, 15…) quedan en fase entre sí (secuencia cero/homopolar) y se suman en el neutro hasta 3× veces, sobrecargando transformadores y cables neutros.',
    renewableLink:
      'Clave para leer espectro de armónicos de inversores fotovoltaicos, dimensionar transformadores con Factor K, evitar resonancia de bancos capacitivos con 3ª/5ª armónica y comprender microrredes CC (LVDC).',
    safetyOrDesignTrap:
      'Peligro normativo: nunca conectar el centro estrella de un motor trifásico o carga no lineal al neutro si el neutro ya transporta armónicas 3k, y nunca dimensionar un banco de capacitores ignorando la 3ª armónica de tensión (Ejemplo 3.1.3-d).',
    formulas: [
      {
        symbol: 'Triángulo 3D',
        formula: 'S² = P² + P_NA² = P² + Q² + D²  |  FP = F_V1 · F_I1 · cos φ1 (si V sinusoidal: F_I1 · cos φ1)',
        meaning: 'Descomposición ortogonal de potencia con Factor de Desplazamiento FPD = cos φ1.',
      },
      {
        symbol: 'Factor K',
        formula: 'K = Σ(k² · I_k²) / Σ(I_k²)',
        meaning: 'Estima el incremento de pérdidas por corrientes parásitas en devanados de transformador.',
      },
      {
        symbol: 'Regulador Ciclos',
        formula: 'FP = √(n_C / N) = √D_U',
        meaning: 'Factor de potencia exacto de hornos/resistencias por ráfagas de ciclos enteros (potencia D_R).',
      },
    ],
    checklistTopics: [
      'Distinguir FPD = cos φ1 (solo desplazamiento fundamental) del FP real = P / S.',
      'Predecir armónicas nulas usando simetría par, impar y de media onda f(t + T/2) = -f(t).',
      'Calcular THD_V, THD_I, F_I1 = 1/√(1+THD_I²) y Factor K para transformadores.',
      'Explicar por qué la corriente homopolar 3k sobrecarga el neutro en edificios con computadoras o LEDs.',
    ],
  },
  {
    id: 'cap4',
    code: 'Capítulo 4',
    title: 'Medición de Potencias en Regímenes Polifásicos y No Lineales',
    pages: 'pp. 75–105',
    focusSummary:
      'Vatímetros electrodinámicos y DSP digitales, bornes homólogos (*), conexión (a) vs (b), TI/TP de medición, Teorema de Blondel, método de los 2 vatímetros (Aaron), método de Boucherot para Q desbalanceada y 5 problemas integradores.',
    coreIntuition:
      'El Teorema de Blondel demuestra en el dominio del tiempo (sin requerir ondas senoidales!) que n−1 vatímetros miden exactamente la potencia activa de cualquier sistema de n hilos. De allí nace Aaron (2 vatímetros). Pero para potencia reactiva Q, la fórmula Q = √3(W_A − W_B) de Aaron solo es válida con red simétrica y carga equilibrada; en cargas desequilibradas se requiere el método de Boucherot.',
    renewableLink:
      'Directamente aplicado en medidores bidireccionales de parques solares, analizadores de calidad de red (PQ) y tableros con transformadores de intensidad (TI).',
    safetyOrDesignTrap:
      'SEGURIDAD LETAL: JAMÁS abrir el circuito secundario de un Transformador de Corriente (TI) bajo carga primaria. Sin carga secundaria, toda la f.m.m. magnetiza el núcleo provocando sobretensiones destructivas y riesgo mortal de arco. Siempre cortocircuitar bornes secundarios antes de retirar el instrumento.',
    formulas: [
      {
        symbol: 'Aaron (3 hilos)',
        formula: 'P = W_A + W_B  (universal)  |  Q = √3 · (W_A − W_B)  (solo carga equilibrada)',
        meaning: 'Si W_B < 0 cuando φ > 60° (cos φ < 0,5), debe invertirse la bobina voltimétrica y restar la lectura.',
      },
      {
        symbol: 'Boucherot Q',
        formula: 'Q = (W_R + W_S + W_T) / √3',
        meaning: 'Usa bobinas de tensión en triángulo (U_ST, U_TR, U_RS) midiendo Q exacta aun con cargas desequilibradas.',
      },
      {
        symbol: 'Blondel (N hilos)',
        formula: 'N_vatímetros mínimos = n − 1',
        meaning: '3 hilos → 2 vatímetros; 4 hilos con neutro → 3 vatímetros.',
      },
    ],
    checklistTopics: [
      'Seleccionar conexión voltimétrica corta (a) vs larga (b) según carga de alta o baja impedancia.',
      'Aplicar protocolo seguro de cortocircuito en secundarios de TI antes de desconectar pinzas o medidores.',
      'Diagnosticar cos φ < 0,5 en campo cuando uno de los dos vatímetros de Aaron deflexiona en sentido inverso.',
      'Resolver problemas completos de banco de capacitores + mediciones Aaron/Boucherot.',
    ],
  },
  {
    id: 'cap5',
    code: 'Capítulo 5',
    title: 'Transformaciones Espaciales: Fortescue, Clarke, Park y Akagi',
    pages: 'pp. 107–128',
    focusSummary:
      'Vectores espaciales, Teorema de Galileo Ferraris, componentes simétricas de Fortescue (+/−/0), Clarke-Concordia (α−β−0), Park (d−q−0), transformada Ku y teoría p−q de Akagi para filtros activos.',
    coreIntuition:
      'Todo inversor solar trifásico moderno (on-grid o BESS) y todo variador vectorial de motor opera transformando corrientes alternas R-S-T en dos ejes continuos (d−q) mediante Clarke + Park. Si una carga desequilibra o distorsiona la red, Akagi p−q separa instantáneamente la potencia activa media de la potencia oscilante e imaginaria para inyectar corrientes compensadoras con un filtro activo.',
    renewableLink:
      'Es la matemática interna del firmware DSP de inversores fotovoltaicos inteligentes, sistemas BESS Grid-Forming y turbinas eólicas DFIG/PMSG.',
    safetyOrDesignTrap:
      'Cuidado con las constantes de normalización: usar la versión unitaria (invariante en potencia, factor √(2/3)) evita errores por un factor de 3/2 al comparar potencias en ejes α-β frente a R-S-T.',
    formulas: [
      {
        symbol: 'Fortescue',
        formula: '[I_RST] = [F] · [I_0+-]  con  a = e^(j120°), 1 + a + a² = 0',
        meaning: 'Descompone cualquier terna desequilibrada en secuencias homopolar (0), directa (+) e inversa (−).',
      },
      {
        symbol: 'Clarke-Concordia',
        formula: 'i_α = √(2/3)(i_R − 0,5 i_S − 0,5 i_T)  |  i_β = √(1/2)(i_S − i_T)',
        meaning: 'Proyección ortogonal invariante en potencia al plano estacionario bifásico α−β.',
      },
      {
        symbol: 'Akagi p−q',
        formula: 'p = v_α i_α + v_β i_β  |  q = v_β i_α − v_α i_β',
        meaning: 'Permite calcular en tiempo real corrientes de compensación para filtro activo paralelo.',
      },
    ],
    checklistTopics: [
      'Calcular el factor de desequilibrio |I_(−)| / |I_(+)| en líneas trifásicas.',
      'Comprender el Teorema de Galileo Ferraris: campo magnético rotante constante creado por 3 devanados a 120°.',
      'Visualizar la rotación síncrona de Park que convierte senoides de 50 Hz en valores CC (i_d, i_q).',
    ],
  },
  {
    id: 'cap6',
    code: 'Capítulo 6',
    title: 'Circuitos Magnéticos y Transformadores',
    pages: 'pp. 129–153',
    focusSummary:
      'Ley de Hopkinson, reluctancia y permeancia A_L, reflexión de impedancias y capacitancias, circuito T exacto vs L de Kapp, pantallas electrostáticas/magnéticas, autotransformadores y casos con rectificador y onda cuadrada.',
    coreIntuition:
      'Un transformador acopla energía mediante variación de flujo magnético (dΦ/dt). No transforma CC pura —de hecho, una componente continua como la de un rectificador media onda satura el núcleo y dispara la corriente magnetizante—. El autotransformador ahorra cobre y núcleo porque gran parte de la potencia fluye conductivamente sin pasar por el acoplamiento magnético.',
    renewableLink:
      'Fundamento para transformadores elevadores BT/MT (0,4/13,2 kV o 33 kV) de parques fotovoltaicos, transformadores de aislamiento de inversores y reactores de filtrado.',
    safetyOrDesignTrap:
      'Error mortal en construcción de transformadores: al instalar una pantalla electrostática de lámina de cobre entre primario y secundario, NUNCA cerrar eléctricamente ambos extremos de la lámina alrededor del núcleo (crearía una espira en cortocircuito directo).',
    formulas: [
      {
        symbol: 'Hopkinson',
        formula: 'Φ = N · I / ℜ  |  ℜ = l_Fe / (μ_0 · μ_r · S_Fe)  |  A_L = 1 / ℜ',
        meaning: 'Ley de Ohm magnética: la reluctancia es proporcional a la longitud e inversamente proporcional a μ·S.',
      },
      {
        symbol: 'Reflexión',
        formula: 'Z_P = (n_P / n_S)² · Z_S  |  C_P = (n_S / n_P)² · C_S',
        meaning: 'La frecuencia de resonancia LC permanece invariante al reflejar parámetros de un lado al otro.',
      },
      {
        symbol: 'Autotransformador',
        formula: 'S_TR / S_A = |V_P − V_S| / V_mayor',
        meaning: 'Solo una fracción de la potencia total dimensiona el núcleo magnético del autotransformador.',
      },
    ],
    checklistTopics: [
      'Reflejar cargas, pérdidas y capacitancias entre primario y secundario respetando n².',
      'Justificar cuándo es válida la simplificación L de Kapp frente al modelo T completo.',
      'Calcular el sobredimensionamiento (π/(2√2) = 1,11×) del producto n·S_Fe con onda cuadrada vs sinusoidal.',
    ],
  },
  {
    id: 'cap7',
    code: 'Capítulo 7',
    title: 'Ensayos Experimentales de Transformadores',
    pages: 'pp. 155–173',
    focusSummary:
      'Ensayo de vacío (R_Fe, L_mP), ensayo de cortocircuito (R_Cu_eq, L_feq, u_cc%), ensayo bajo carga y constante térmica τ_θ, método de oposición (back-to-back), calorimetría de flujo, lazo B-H en osciloscopio y capacitancias parásitas.',
    coreIntuition:
      'Con solo dos ensayos seguros de baja potencia (vacío a tensión nominal con secundario abierto, y cortocircuito a baja tensión ajustada hasta alcanzar corriente nominal) determinamos todos los parámetros del modelo de Kapp y podemos predecir el rendimiento η(carga) y la regulación de tensión r% para cualquier factor de potencia sin necesidad de disipar la potencia plena en un laboratorio.',
    renewableLink:
      'Pruebas de aceptación en fábrica (FAT) y comisionado en sitio (SAT) para transformadores de centrales solares, subestaciones y filtros.',
    safetyOrDesignTrap:
      'Al medir pérdidas del núcleo con osciloscopio analógico X-Y (lazo B-H), la constante de tiempo RC del integrador pasivo debe verificar τ = R·C ≫ T para que la fase no distorsione el área del lazo y sobreestime las pérdidas por histéresis.',
    formulas: [
      {
        symbol: 'Vacío (P_Fe)',
        formula: 'R_Fe = V1² / W_0  |  I_m = √(I_0² − (V1/R_Fe)²)',
        meaning: 'A corriente de vacío despreciable en R_Cu, W_0 mide directamente las pérdidas en el hierro.',
      },
      {
        symbol: 'Cortocircuito',
        formula: 'R_Cu_eq = W_CC / I_nom²  |  Z_eq = V_CC / I_nom  |  u_cc% = (V_CC / V_nom) · 100',
        meaning: 'V_CC suele rondar 3–6% de V_nom; W_CC mide directamente las pérdidas en el cobre a plena carga.',
      },
      {
        symbol: 'Rendimiento η',
        formula: 'η(c) = (c · S_nom · cos φ) / (c · S_nom · cos φ + W_0 + c² · W_CC)',
        meaning: 'El rendimiento máximo ocurre cuando pérdidas fijas W_0 igualan a pérdidas variables c²·W_CC.',
      },
    ],
    checklistTopics: [
      'Determinar el modelo completo L de Kapp a partir de datos de placa + vacío + cortocircuito.',
      'Trazar la curva de eficiencia η en función del índice de carga c y hallar el máximo.',
      'Medir el lazo de histéresis B-H y comprender el efecto de un entrehierro sobre I_0 y cos φ_0.',
    ],
  },
  {
    id: 'apendices',
    code: 'Apéndices A–D',
    title: 'Maxwell, Teorema Potencia Máxima, Shunts y Pérdidas Steinmetz',
    pages: 'pp. 175–206',
    focusSummary:
      'Ecuaciones de Maxwell integrales (Ap. A), demostración por multiplicadores de Lagrange del Teorema de Potencia Activa Máxima P_max = 3·V_eq·I_eq (Ap. B), dualidad reluctancia/permeancia en shunts magnéticos (Ap. C) y física de materiales magnéticos, Eddy 1,23× y sesgo CC (Ap. D).',
    coreIntuition:
      'El Apéndice B demuestra rigurosamente por qué la potencia equivalente S_eq de Buchholtz/IEEE 1459 no es un capricho matemático sino el límite físico estricto obtenible con igual calentamiento de línea. Y el Apéndice D revela cómo la onda senoidal sufre un 23,4% más pérdidas por corrientes parásitas (π²/8 = 1,2337) que una onda cuadrada de igual amplitud y frecuencia, y cómo una pequeña componente CC multiplica exponencialmente las pérdidas del hierro.',
    renewableLink:
      'Explica pérdidas en núcleos de ferrita/nanocristalinos de inversores PWM de carburo de silicio (SiC/GaN) y selección de chapas silicio-hierro de bajas pérdidas.',
    safetyOrDesignTrap:
      'En convertidores PWM y rectificadores conectados a red, ignorar el factor multiplicador M(B_DC/B_sat) lleva al sobrecalentamiento inesperado de reactores y transformadores por asimetría de conmutación.',
    formulas: [
      {
        symbol: 'Teorema Ap. B',
        formula: 'P_max = 3 · V_eq · I_eq = S_eq',
        meaning: 'Demostración variacional válida para 4 hilos con formas de onda arbitrarias y desequilibrio.',
      },
      {
        symbol: 'Eddy Seno/Cuad',
        formula: 'δP_sin / δP_cuad = π² / 8 ≈ 1,2337',
        meaning: 'La onda senoidal exige un pico π/2 mayor para igual flujo neto, aumentando dB/dt medio cuadrático.',
      },
      {
        symbol: 'Steinmetz + CC',
        formula: 'P_Fe = k · f^α · B^β · M(B_DC)  con  M = 1 + k_DC (|B_DC|/B_sat)^ν e^(−ξ ΔB / 2B_sat)',
        meaning: 'Extensión con sesgo continuo que cuantifica el salto térmico bajo magnetización asimétrica.',
      },
    ],
    checklistTopics: [
      'Relacionar la Ley de Faraday-Lenz con la fem inducida e = −N dΦ/dt en transformadores.',
      'Interpretar el significado físico de S_eq a través del Apéndice B.',
      'Comparar chapas Si-Fe, ferritas MnZn, núcleos de polvo y nanocristalinos según frecuencia y B_sat.',
    ],
  },
];

export const TACCA_WORKED_PROBLEMS: TaccaWorkedProblem[] = [
  {
    id: 'prob-secuencimetro',
    bookRef: 'Ejemplo 2.4.1 (p. 21)',
    title: 'Secuencímetro Analógico con Dos Lámparas y Capacitor',
    statement:
      'Dos lámparas incandescentes idénticas de 220 V / 40 W (R ≈ 1210 Ω) se conectan en las fases R y T junto con un capacitor C = 1,5 µF en la fase S, formando una estrella flotante sin neutro en red de 380/220 V · 50 Hz.',
    givenData: ['V_fase = 220 V · 50 Hz', 'R_R = R_T = 1210 Ω', 'C_S = 1,5 µF → X_C = 2120 Ω'],
    solutionSteps: [
      'Calcular admitancias nodales: Y_R = Y_T = 1/1210 = 0,826 mS; Y_S = +j/2120 = +j 0,472 mS.',
      'En secuencia directa R-S-T (V_R = 220∠0°, V_S = 220∠−120°, V_T = 220∠+120°), hallar la tensión del punto neutro flotante V_ON.',
      'Obtener corrientes de fase: |I_R| = 38 mA (lámpara prácticamente apagada) y |I_T| = 142 mA (lámpara brillando con intensidad).',
    ],
    finalResult: 'Secuencia R-S-T confirmada cuando brilla T y se apaga R (regla mnemotécnica A-B-C-D-E).',
    engineeringLesson:
      'Invertir dos fases cualquiera permuta el brillo entre R y T; indispensable antes de conectar motores trifásicos o inversores síncronos para evitar giro inverso.',
  },
  {
    id: 'prob-cap-armonica',
    bookRef: 'Ejemplo 3.1.3-d (p. 35)',
    title: 'Banco de Capacitores bajo Tensión con 3ª Armónica',
    statement:
      'Una tensión distorsionada v(θ) = Vm1·(sen θ + 0,6·sen 3θ) alimenta un capacitor puro para inyectar potencia reactiva capacitiva.',
    givenData: ['THD_V = 60%', 'v(θ) = sen θ + 0,6 sen 3θ [p.u.]', 'Reactancia del capacitor: X_C(k) = X_C1 / k'],
    solutionSteps: [
      'A frecuencia fundamental (k=1), el capacitor entrega Q1 = V1² / X_C1 = 0,294 p.u.',
      'Para la 3ª armónica, su reactancia cae a un tercio (X_C3 = X_C1/3), amplificando la corriente 3×: I3 = 3 · 0,6 · I1 = 1,8 · I1.',
      'La potencia reactiva de 3ª armónica resulta Q3 = 3 · 0,6² · Q1 = 1,08 · Q1 (mayor que la propia Q1!).',
    ],
    finalResult: 'Q_Budeanu = Q1 + Q3 = 2,08·Q1 frente a Q_Czarnecki = 1,47·Q1: la corriente eficaz crece al 206% de la nominal.',
    engineeringLesson:
      'Los capacitores actúan como sumideros de armónicos de alta frecuencia; en presencia de THD_V deben emplearse reactancias antiresonancia (desintonizadas).',
  },
  {
    id: 'prob-sv-vs-seq',
    bookRef: 'Ejemplo 3.2.3 (pp. 51–52)',
    title: 'Potencia Vectorial S_V vs Equivalente S_eq en Red Desequilibrada',
    statement:
      'Una carga trifásica desequilibrada y no lineal presenta componentes de potencia activa y armónica desiguales por fase sobre una fuente simétrica.',
    givenData: ['Fuente simétrica 220 V por fase', 'P_total = 5473 W', 'Corrientes eficaces asimétricas en R, S, T'],
    solutionSteps: [
      'Sumar potencias activas y reactivas por fase para calcular S_V = √(P² + Q²) = 8592 VA.',
      'Calcular la corriente equivalente de Buchholtz I_eq = √((I_R² + I_S² + I_T²)/3) y S_eq = 3 · V_eq · I_eq.',
      'Evaluar el factor de potencia real en cables y transformador de cabecera.',
    ],
    finalResult: 'S_V = 8592 VA (FP_V = 0,637) pero S_eq = 10516 VA (FP_eq = 0,520) — S_V subestima las pérdidas reales en +22%.',
    engineeringLesson:
      'La norma IEEE Std. 1459-2010 adopta S_eq (Buchholtz/DIN) porque refleja la capacidad térmica física real de conductores y transformadores.',
  },
  {
    id: 'prob-tiristores',
    bookRef: 'Ejemplo 3.3-a (p. 67)',
    title: 'Regulador CA por Ciclos Enteros (Tiristores en Ráfaga)',
    statement:
      'Un horno industrial resistivo de potencia nominal P_nom se controla dejando pasar n_C ciclos completos dentro de un período repetitivo de N ciclos.',
    givenData: ['Ciclo útil de conducción D_U = n_C / N', 'Carga puramente resistiva (cos φ = 1 en conducción)'],
    solutionSteps: [
      'Potencia activa media entregada al horno: P = D_U · P_nom.',
      'Valor eficaz de la corriente sobre el período completo de control: I = √(D_U) · I_nom.',
      'Potencia aparente en la red de alimentación: S = V · I = √(D_U) · P_nom.',
    ],
    finalResult: 'Factor de potencia resultante FP = P / S = D_U / √D_U = √D_U (con D_U = 0,25 → FP = 0,50 aunque no hay reactiva Q!).',
    engineeringLesson:
      'La potencia no activa que penaliza al sistema es potencia aleatoria/subarmónica D_R; no puede corregirse con bancos de capacitores estáticos.',
  },
  {
    id: 'prob-bomba-aaron',
    bookRef: 'Problema 4.5.1 (p. 96)',
    title: 'Motor de Bomba Trifásica Medido por Aaron y Boucherot',
    statement:
      'Una bomba hidráulica accionada por un motor trifásico equilibrado sin neutro se mide alternando conmutadores en configuración Aaron/Boucherot.',
    givenData: ['Lectura directa W1 = 5 kW', 'Lectura conmutada W2 = 4 kW (equivalente a Q/√3)', 'Tanque V = 10 m³, H = 30 m'],
    solutionSteps: [
      'Determinar potencia activa total: P = 6,0 kW mediante balance directo del esquema de ensayo.',
      'Determinar potencia reactiva por Boucherot/Aaron: Q = √3 · 4 = 6,93 kVAr.',
      'Calcular potencia aparente S = √(6² + 6,93²) = 9,16 kVA → cos φ = 6 / 9,16 = 0,655.',
    ],
    finalResult: 'P = 6,0 kW, Q = 6,93 kVAr, FP = 0,655; tiempo de bombeo de 10 m³ a 30 m calculado con η_bomba ≈ 54 minutos.',
    engineeringLesson:
      'Un cos φ = 0,655 implica fuertes recargos tarifarios y corriente excesiva en cables; exige compensación capacitiva en bornes del motor.',
  },
  {
    id: 'prob-grua-cap',
    bookRef: 'Problema 4.5.3 (p. 100)',
    title: 'Motor de Puente Grúa y Compensación Capacitiva en Triángulo',
    statement:
      'Un motor trifásico de 730 rpm eleva 13 kg en tambor de d = 0,5 m con potencia mecánica útil W = 2 kW en 380 V · 50 Hz; se desea llevar el FP a 0,95.',
    givenData: ['U_línea = 380 V · 50 Hz', 'P_mec = 2 kW, n = 730 rpm', 'Objetivo cos φ_final = 0,95'],
    solutionSteps: [
      'A partir de la velocidad y par en el tambor obtener potencia eléctrica absorbida P y Q_inicial.',
      'Calcular potencia reactiva a compensar ΔQ = P · (tan φ_inicial − tan φ_final).',
      'Conectar capacitores en Δ (sometidos a 380 V): C_Δ = ΔQ / (3 · ω · U_L²).',
    ],
    finalResult: 'Se requieren 3 capacitores en triángulo de C_C ≈ 12 µF cada uno (la conexión Δ reduce la capacidad necesaria a 1/3 respecto a Y).',
    engineeringLesson:
      'Conectar bancos trifásicos en triángulo exige 3 veces menos microfaradios por rama que en estrella, aprovechando la tensión √3 veces mayor (380 V).',
  },
  {
    id: 'prob-rectificador-3f',
    bookRef: 'Problema 4.5.4 (p. 101)',
    title: 'Rectificador Trifásico Hexapulso Alimentando Motor CC',
    statement:
      'Un puente trifásico de 6 diodos alimentado en 380 V de línea entrega una corriente continua filtrada constante I_M = 100 A a un motor de tracción CC.',
    givenData: ['U_L = 380 V · 50 Hz', 'Conducción rectangular de 120° por semiciclo', 'I_M = 100 A constante'],
    solutionSteps: [
      'Calcular corriente eficaz de línea por conducción de 120° (2/3 del semiciclo): I_rms = √(2/3) · I_M = 81,65 A.',
      'Calcular potencia aparente en entrada CA: S = √3 · 380 · 81,65 = 53,74 kVA.',
      'Hallar tensión media rectificada V_d0 = (3√2/π) · 380 = 513,2 V → P_CC = 513,2 · 100 = 51,32 kW.',
    ],
    finalResult: 'I = 81,65 A, P = 51,32 kW, S = 53,74 kVA, FP = 0,955 (teórico 3/π) y potencia de distorsión D = √(S² − P²) = 16,2 kVAD.',
    engineeringLesson:
      'El rectificador hexapulso trifásico mejora drásticamente el factor de potencia frente al puente monofásico (0,955 vs 0,900) y anula la 3ª armónica en la línea.',
  },
  {
    id: 'prob-trafo-cuadrada',
    bookRef: 'Sección 6.11 (p. 152)',
    title: 'Dimensionado de Transformador de 400 Hz en Onda Cuadrada',
    statement:
      'Se compara un transformador alimentado con tensión senoidal eficaz V frente a otro excitado con onda cuadrada simétrica de igual tensión eficaz V y frecuencia f, evitando superar B_max.',
    givenData: ['Igual tensión eficaz V y frecuencia f', 'Igual inducción pico máxima B_max permitida en núcleo'],
    solutionSteps: [
      'En onda senoidal: V = 4,44 · f · n_P · S_Fe · B_max (factor 2π / √2 ≈ 4,44).',
      'En onda cuadrada: dΦ/dt es constante igual a 4 · f · Φ_max → V = 4 · f · n_P · S_Fe · B_max.',
      'Comparar producto área-espiras necesario para soportar la misma V_ef sin saturar el hierro.',
    ],
    finalResult: '(n_P · S_Fe)_cuad / (n_P · S_Fe)_sin = π / (2√2) ≈ 1,111 (+11,1% más sección o espiras para onda cuadrada).',
    engineeringLesson:
      'Fundamental al reutilizar transformadores de red de 50 Hz detrás de inversores de onda cuadrada o cuasi-senoidal: sin margen de flujo, el núcleo se satura.',
  },
];

export const ELECTROTECNIA_QUIZ: ElectrotecniaQuizQuestion[] = [
  {
    id: 'q1',
    chapterRef: 'Cap. 1 (§1.7)',
    question:
      'Al comparar una línea trifásica sin neutro contra una línea monofásica transmitiendo idéntica potencia, a igual distancia, tensión de fase y pérdidas Joule totales, ¿qué fracción de cobre necesita la trifásica?',
    options: [
      'Exactamente 1/4 (25% del volumen de cobre)',
      'Exactamente 1/3 (33,3% del volumen de cobre)',
      'Aproximadamente 1/√3 (57,7% del volumen)',
      'El doble de cobre por usar tres conductores activos',
    ],
    correctIndex: 0,
    explanation:
      'Tacca demuestra en §1.7 que V_Cp / V_C1 = 1/4 independientemente del número de fases p ≥ 2 (ahorro del 75% de cobre).',
  },
  {
    id: 'q2',
    chapterRef: 'Cap. 2 (§2.4)',
    question:
      'En el secuencímetro analógico de Tacca (lámparas en fases R y T, capacitor en fase S en estrella sin neutro), si la secuencia de red es R-S-T, ¿qué lámpara brilla más?',
    options: [
      'Brilla la lámpara en fase R y queda tenue la T',
      'Brilla la lámpara en fase T (~142 mA) y queda casi apagada la R (~38 mA)',
      'Ambas brillan idéntico porque la red está equilibrada',
      'El capacitor bloquea toda corriente y ambas quedan apagadas',
    ],
    correctIndex: 1,
    explanation:
      'El desplazamiento capacitivo de neutro V_ON acerca la tensión hacia R y la aleja de T, dando 142 mA en T y 38 mA en R (regla mnemotécnica A-B-C-D-E).',
  },
  {
    id: 'q3',
    chapterRef: 'Cap. 3 (§3.1.1)',
    question:
      'Un puente rectificador monofásico alimenta una carga CC de corriente perfectamente filtrada constante desde la red senoidal de 220 V. ¿Cuál es su factor de potencia real?',
    options: [
      'FP = 1,000 porque la corriente está en fase con la tensión',
      'FP = 0,707 (1/√2)',
      'FP = 2√2 / π ≈ 0,900 con Q1 = 0 y pura potencia de distorsión D',
      'FP = 0,500 por rectificación de media onda',
    ],
    correctIndex: 2,
    explanation:
      'Aunque cos φ1 = 1, la corriente cuadrada contiene todas las armónicas impares (I1/I = 2√2/π ≈ 0,900), generando potencia de distorsión D.',
  },
  {
    id: 'q4',
    chapterRef: 'Cap. 3 (§3.2.7)',
    question:
      '¿Por qué los armónicos de orden múltiplo de 3 (3°, 9°, 15°…) son críticos en sistemas trifásicos de 4 hilos con neutro?',
    options: [
      'Porque giran en secuencia inversa frenando motores',
      'Porque tienen secuencia cero (homopolar): están en fase en las tres líneas y se suman aritméticamente en el neutro (I_N = 3 · I_3k)',
      'Porque se anulan entre sí en el conductor neutro',
      'Porque solo aparecen en bancos de baterías CC',
    ],
    correctIndex: 1,
    explanation:
      'Al multiplicar por 3 el desfasaje de 120° se obtiene 360° ≡ 0°; por ello las tres fases empujan corriente al unísono por el neutro.',
  },
  {
    id: 'q5',
    chapterRef: 'Cap. 4 (§4.2)',
    question:
      '¿Cuál es la regla de seguridad innegociable al trabajar con Transformadores de Intensidad (TI) de medición en un tablero bajo carga?',
    options: [
      'Dejar el secundario abierto antes de conectar la pinza',
      'Cortocircuitar previamente los bornes secundarios del TI antes de abrir o cambiar el amperímetro/vatímetro',
      'Conectar el secundario en serie con un fusible rápido de 0,1 A',
      'Aterrar ambos polos primarios simultáneamente',
    ],
    correctIndex: 1,
    explanation:
      'Un TI con secundario abierto satura fuertemente el núcleo por falta de f.m.m. desmagnetizante, induciendo sobretensiones mortales y arco eléctrico.',
  },
  {
    id: 'q6',
    chapterRef: 'Cap. 4 (§4.3)',
    question:
      'El método de los dos vatímetros (Aaron) en un sistema trifásico de 3 hilos SIN neutro:',
    options: [
      'Mide P = W_A + W_B siempre (incluso desequilibrado y con armónicos), pero Q = √3(W_A − W_B) solo vale si red y carga son equilibradas senoidales',
      'Solo sirve si la carga está equilibrada tanto para P como para Q',
      'Requiere obligatoriamente 3 vatímetros por el Teorema de Blondel',
      'Se reemplaza por Boucherot cuando se quiere medir P',
    ],
    correctIndex: 0,
    explanation:
      'Por Blondel (n−1 = 2 vatímetros), P = W_A + W_B es universal en 3 hilos; en cambio, para Q desbalanceada se debe usar Boucherot.',
  },
  {
    id: 'q7',
    chapterRef: 'Cap. 5 (§5.4–5.8)',
    question:
      '¿Qué par de transformaciones permite a un DSP controlar un inversor o motor CA como si manejara corrientes continuas de flujo y par independientes?',
    options: [
      'Transformada de Laplace seguida de Kennelly',
      'Clarke-Concordia (α−β) seguida de Park rotante (d−q)',
      'Fortescue seguida de Budeanu',
      'Hopkinson seguida de Boucherot',
    ],
    correctIndex: 1,
    explanation:
      'Clarke proyecta las 3 fases al plano estacionario α−β y Park gira ese marco a velocidad síncrona ω, transformando senoides de 50 Hz en CC (i_d, i_q).',
  },
  {
    id: 'q8',
    chapterRef: 'Cap. 6 (§6.10)',
    question:
      'Si diseñás un autotransformador reductor de 220 V a 110 V para 2000 VA de carga, ¿para qué potencia electromagnética equivalente se dimensiona su núcleo y arrollamiento?',
    options: [
      '2000 VA completos',
      '4000 VA por acoplamiento doble',
      '1000 VA (solo el 50%, porque |220−110|/220 = 0,5 fluye inductivamente)',
      '220 VA',
    ],
    correctIndex: 2,
    explanation:
      'La relación S_TR / S_A = |V_P − V_S| / V_mayor = 110/220 = 0,5: la mitad de la potencia pasa por conducción directa.',
  },
  {
    id: 'q9',
    chapterRef: 'Cap. 7 (§7.1–7.2)',
    question:
      'En los ensayos normalizados de transformadores, ¿qué parámetro se obtiene directamente del ensayo de vacío y cuál del ensayo de cortocircuito?',
    options: [
      'Vacío da pérdidas en el hierro (R_Fe, L_mP); Cortocircuito da pérdidas en el cobre e impedancia serie (R_Cu_eq, L_feq)',
      'Vacío da R_Cu_eq; Cortocircuito da R_Fe',
      'Ambos ensayos requieren carga resistiva nominal en el secundario',
      'El ensayo de vacío siempre se hace a corriente nominal',
    ],
    correctIndex: 0,
    explanation:
      'A vacío V=V_nom y I≈I_0 pequeña (pérdida Cu despreciable → W_0 ≈ P_Fe). En cortocircuito V_cc es ~4% de V_nom (pérdida Fe despreciable → W_cc ≈ P_Cu).',
  },
  {
    id: 'q10',
    chapterRef: 'Apéndice D (§D.2–D.5)',
    question:
      'Al comparar pérdidas por corrientes parásitas (Eddy) en un núcleo excitado con onda senoidal frente a una onda cuadrada simétrica de igual amplitud B_max y frecuencia:',
    options: [
      'La onda cuadrada pierde 50% más',
      'Son idénticas si B_max no cambia',
      'La onda senoidal pierde π²/8 ≈ 1,234 veces (+23,4%) más que la onda cuadrada de igual frecuencia y ΔB',
      'La onda senoidal pierde menos por no tener discontinuidades',
    ],
    correctIndex: 2,
    explanation:
      'Tacca demuestra analíticamente en el Apéndice D que el valor eficaz de dB/dt en una senoide de igual área/flujo máximo supera en π²/8 al de una rampa lineal triangular (tensión cuadrada).',
  },
];
