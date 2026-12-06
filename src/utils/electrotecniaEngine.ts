// Pure Electrotecnia Calculation & Simulation Engine
// Grounded strictly in: Hernán E. Tacca (2020), "Conceptos Básicos de Electrotecnia" (FIUBA / UBA)

export type WaveformPresetId =
  | 'sinusoidal-rl'
  | 'diode-bridge-1ph'
  | 'square-inverter-sin-i'
  | 'square-inverter-rl'
  | 'third-harmonic-cap'
  | 'thyristor-cycles'
  | 'custom';

export interface HarmonicComponent {
  order: number;
  vMag: number;
  vPhaseDeg: number;
  iMag: number;
  iPhaseDeg: number;
}

export interface WaveformAnalysisInput {
  preset: WaveformPresetId;
  vFundRms: number;       // V1 rms (e.g. 220 V)
  iFundRms: number;       // I1 rms (e.g. 10 A)
  phi1Deg: number;        // Fundamental displacement angle (current lags voltage if > 0)
  v3Pct?: number;         // 3rd harmonic voltage % of V1
  i3Pct?: number;         // 3rd harmonic current % of I1
  i5Pct?: number;         // 5th harmonic current % of I1
  i7Pct?: number;         // 7th harmonic current % of I1
  dcOffsetPct?: number;   // DC current component % of I1
  thyristorDuty?: number; // Duty D_U = n_C / N (0.1 to 1.0) for integer-cycle regulator
}

export interface WaveformSample {
  deg: number;
  v: number;
  i: number;
  p: number;
}

export interface WaveformAnalysisResult {
  presetLabel: string;
  vRms: number;
  iRms: number;
  vMeanSigned: number;
  vMeanRectified: number;
  vPeak: number;
  iPeak: number;
  crestFactorV: number;   // F_CR3 = Vm / Vef
  formFactorV: number;    // F_f2 = Vef / |Vmed|
  thdvPct: number;
  thdiPct: number;
  fv1: number;            // V1 / V
  fi1: number;            // I1 / I
  kFactor: number;        // Transformer K-factor = sum(k^2 * Ik^2) / sum(Ik^2)
  pActiveW: number;
  q1Var: number;          // Fundamental reactive power
  qBudeanuVar: number;    // Sum of Q_k
  qCzarneckiVar: number;  // sqrt(sum(Q_k^2))
  dDistortionVad: number; // Distortion power sqrt(S^2 - P^2 - Q_B^2) or sqrt(P_NA^2 - Q1^2)
  pNonActiveVar: number;  // Fryze P_NA = sqrt(S^2 - P^2)
  sApparentVa: number;
  powerFactor: number;    // FP = P / S
  displacementPf: number; // FPD = cos(phi1)
  symmetryNote: string;
  harmonics: HarmonicComponent[];
  samples: WaveformSample[];
}

export function analyzeWaveformAndPower(
  input: WaveformAnalysisInput
): WaveformAnalysisResult {
  const { preset, vFundRms, iFundRms, phi1Deg } = input;
  const degToRad = (d: number) => (d * Math.PI) / 180;
  const harmonics: HarmonicComponent[] = [];
  let presetLabel = 'Carga Senoidal R-L';
  let vDc = 0;
  let iDc = 0;

  if (preset === 'sinusoidal-rl') {
    presetLabel = 'Régimen Senoidal R-L (Cap. 2)';
    harmonics.push({ order: 1, vMag: vFundRms, vPhaseDeg: 0, iMag: iFundRms, iPhaseDeg: -phi1Deg });
  } else if (preset === 'diode-bridge-1ph') {
    // Cap. 3 §3.1.1(a): Sinusoidal V, square current I_d (odd harmonics 1/k in phase with V)
    presetLabel = 'Rectificador Puente 1φ c/ Carga Corriente Constante (Tacca §3.1.1-a)';
    for (const k of [1, 3, 5, 7, 9, 11]) {
      harmonics.push({
        order: k,
        vMag: k === 1 ? vFundRms : 0,
        vPhaseDeg: 0,
        iMag: iFundRms / k,
        iPhaseDeg: 0,
      });
    }
  } else if (preset === 'square-inverter-sin-i') {
    // Cap. 3 §3.1.1(b): Square-wave inverter V, sinusoidal inductive current
    presetLabel = 'Inversor Onda Cuadrada + Corriente Senoidal (Tacca §3.1.1-b)';
    for (const k of [1, 3, 5, 7, 9, 11]) {
      harmonics.push({
        order: k,
        vMag: vFundRms / k,
        vPhaseDeg: 0,
        iMag: k === 1 ? iFundRms : 0,
        iPhaseDeg: k === 1 ? -phi1Deg : 0,
      });
    }
  } else if (preset === 'square-inverter-rl') {
    // Cap. 3 §3.1.1(c): Square-wave inverter feeding R-L load
    presetLabel = 'Inversor Onda Cuadrada + Carga R-L (Tacca §3.1.1-c)';
    const tanPhi1 = Math.tan(degToRad(Math.max(0, Math.min(85, phi1Deg))));
    for (const k of [1, 3, 5, 7, 9]) {
      const zkScale = Math.sqrt(1 + Math.pow(k * tanPhi1, 2)) / Math.sqrt(1 + tanPhi1 * tanPhi1);
      const phik = (Math.atan(k * tanPhi1) * 180) / Math.PI;
      harmonics.push({
        order: k,
        vMag: vFundRms / k,
        vPhaseDeg: 0,
        iMag: iFundRms / (k * zkScale),
        iPhaseDeg: -phik,
      });
    }
  } else if (preset === 'third-harmonic-cap') {
    // Cap. 3 Ej. 3.1.3-d: v(θ) = Vm1*(sen θ + 0.6 sen 3θ) feeding pure R-C bank
    presetLabel = 'Tensión c/ 3ª Armónica y Banco Capacitivo (Tacca Ej. 3.1.3-d)';
    const v3Mag = vFundRms * 0.6;
    const i1Mag = iFundRms;
    // Current through capacitor scales as k * Vk (for C = 1 pu, Xc3 = Xc1/3 -> I3 = 3 * 0.6 * I1)
    const i3Mag = 3 * 0.6 * iFundRms;
    harmonics.push({ order: 1, vMag: vFundRms, vPhaseDeg: 0, iMag: i1Mag, iPhaseDeg: 90 });
    harmonics.push({ order: 3, vMag: v3Mag, vPhaseDeg: 0, iMag: i3Mag, iPhaseDeg: 90 });
  } else if (preset === 'thyristor-cycles') {
    // Cap. 3 §3.3-a: Integer-cycle regulator (burst firing) FP = sqrt(D_U)
    const dU = Math.max(0.1, Math.min(1, input.thyristorDuty ?? 0.5));
    presetLabel = `Regulador Tiristores por Ciclos Enteros D_U=${dU.toFixed(2)} (Tacca Ej. 3.3-a)`;
    // Model 10 cycles burst window over 360° visual sweep or steady RMS scaling
    const vNom = vFundRms;
    const iRmsEff = iFundRms * Math.sqrt(dU);
    const pActive = vNom * iFundRms * dU;
    const sApparent = vNom * iRmsEff;
    const pNonActive = Math.sqrt(Math.max(0, sApparent * sApparent - pActive * pActive));
    const samples: WaveformSample[] = [];
    const totalPts = 144;
    const cycles = 6;
    const activeCycles = Math.max(1, Math.round(cycles * dU));
    for (let n = 0; n <= totalPts; n++) {
      const frac = n / totalPts;
      const deg = frac * 360;
      const cycleIdx = Math.min(cycles - 1, Math.floor(frac * cycles));
      const theta = frac * cycles * 2 * Math.PI;
      const v = vNom * Math.SQRT2 * Math.sin(theta);
      const isConducting = cycleIdx < activeCycles;
      const i = isConducting ? iFundRms * Math.SQRT2 * Math.sin(theta) : 0;
      samples.push({ deg: Number(deg.toFixed(1)), v: Number(v.toFixed(2)), i: Number(i.toFixed(2)), p: Number((v * i).toFixed(1)) });
    }
    return {
      presetLabel,
      vRms: Number(vNom.toFixed(2)),
      iRms: Number(iRmsEff.toFixed(2)),
      vMeanSigned: 0,
      vMeanRectified: Number(((2 * Math.SQRT2 * vNom) / Math.PI).toFixed(2)),
      vPeak: Number((vNom * Math.SQRT2).toFixed(2)),
      iPeak: Number((iFundRms * Math.SQRT2).toFixed(2)),
      crestFactorV: Number(Math.SQRT2.toFixed(3)),
      formFactorV: Number((Math.PI / (2 * Math.SQRT2)).toFixed(3)),
      thdvPct: 0,
      thdiPct: 0,
      fv1: 1,
      fi1: Number(Math.sqrt(dU).toFixed(3)),
      kFactor: 1,
      pActiveW: Number(pActive.toFixed(1)),
      q1Var: 0,
      qBudeanuVar: 0,
      qCzarneckiVar: 0,
      dDistortionVad: Number(pNonActive.toFixed(1)),
      pNonActiveVar: Number(pNonActive.toFixed(1)),
      sApparentVa: Number(sApparent.toFixed(1)),
      powerFactor: Number(Math.sqrt(dU).toFixed(3)),
      displacementPf: 1,
      symmetryNote: 'Modulación en ráfaga (subarmónicos / potencia aleatoria D_R)',
      harmonics: [{ order: 1, vMag: vNom, vPhaseDeg: 0, iMag: iRmsEff, iPhaseDeg: 0 }],
      samples,
    };
  } else {
    presetLabel = 'Configuración Armónica Personalizada (IEEE 1459 / Budeanu)';
    const v3 = (vFundRms * Math.max(0, input.v3Pct ?? 0)) / 100;
    const i3 = (iFundRms * Math.max(0, input.i3Pct ?? 25)) / 100;
    const i5 = (iFundRms * Math.max(0, input.i5Pct ?? 18)) / 100;
    const i7 = (iFundRms * Math.max(0, input.i7Pct ?? 10)) / 100;
    iDc = (iFundRms * Math.max(0, input.dcOffsetPct ?? 0)) / 100;
    harmonics.push({ order: 1, vMag: vFundRms, vPhaseDeg: 0, iMag: iFundRms, iPhaseDeg: -phi1Deg });
    if (v3 > 0 || i3 > 0) harmonics.push({ order: 3, vMag: v3, vPhaseDeg: 0, iMag: i3, iPhaseDeg: -phi1Deg });
    if (i5 > 0) harmonics.push({ order: 5, vMag: 0, vPhaseDeg: 0, iMag: i5, iPhaseDeg: -phi1Deg });
    if (i7 > 0) harmonics.push({ order: 7, vMag: 0, vPhaseDeg: 0, iMag: i7, iPhaseDeg: -phi1Deg });
  }

  // Exact analytical sums over harmonics (Parseval + Budeanu/Czarnecki)
  let sumV2 = vDc * vDc;
  let sumI2 = iDc * iDc;
  let sumVh2 = 0;
  let sumIh2 = 0;
  let sumK2I2 = 0;
  let pActiveW = vDc * iDc;
  let qBudeanu = 0;
  let sumQ2 = 0;

  for (const h of harmonics) {
    sumV2 += h.vMag * h.vMag;
    sumI2 += h.iMag * h.iMag;
    if (h.order > 1) {
      sumVh2 += h.vMag * h.vMag;
      sumIh2 += h.iMag * h.iMag;
    }
    sumK2I2 += h.order * h.order * h.iMag * h.iMag;
    const phiRad = degToRad(h.vPhaseDeg - h.iPhaseDeg); // + if current lags voltage
    const pk = h.vMag * h.iMag * Math.cos(phiRad);
    const qk = h.vMag * h.iMag * Math.sin(phiRad);
    pActiveW += pk;
    qBudeanu += qk;
    sumQ2 += qk * qk;
  }

  // Exact analytical override for diode bridge 1ph & square-wave inverter with infinite series insight
  // When using truncated series vs exact, let's compute exact time-domain samples and check metrics cleanly:
  const totalSamples = 144;
  const samples: WaveformSample[] = [];
  let sumV = 0;
  let sumAbsV = 0;
  let vPeak = 0;
  let iPeak = 0;

  // For square wave presets, synthesize exact ideal square wave visually & numerically for time-domain purity
  const isIdealSquareV = preset === 'square-inverter-sin-i';
  const isIdealSquareI = preset === 'diode-bridge-1ph';

  for (let n = 0; n <= totalSamples; n++) {
    const deg = (n / totalSamples) * 360;
    const theta = degToRad(deg);
    let v = vDc;
    let i = iDc;

    if (isIdealSquareV) {
      // Square wave with RMS = V1 * pi / (2*sqrt(2)) -> V1 fundamental = vFundRms
      const vSquareMag = (vFundRms * Math.PI) / (2 * Math.SQRT2);
      v = Math.sin(theta) >= 0 ? vSquareMag : -vSquareMag;
      if (Math.abs(Math.sin(theta)) < 1e-6) v = 0;
      i = iFundRms * Math.SQRT2 * Math.sin(theta - degToRad(phi1Deg));
    } else if (isIdealSquareI) {
      v = vFundRms * Math.SQRT2 * Math.sin(theta);
      const iSquareMag = (iFundRms * Math.PI) / (2 * Math.SQRT2);
      i = Math.sin(theta) >= 0 ? iSquareMag : -iSquareMag;
      if (Math.abs(Math.sin(theta)) < 1e-6) i = 0;
    } else {
      for (const h of harmonics) {
        v += h.vMag * Math.SQRT2 * Math.sin(h.order * theta + degToRad(h.vPhaseDeg));
        i += h.iMag * Math.SQRT2 * Math.sin(h.order * theta + degToRad(h.iPhaseDeg));
      }
    }

    if (n < totalSamples) {
      sumV += v;
      sumAbsV += Math.abs(v);
    }
    if (Math.abs(v) > vPeak) vPeak = Math.abs(v);
    if (Math.abs(i) > iPeak) iPeak = Math.abs(i);

    samples.push({
      deg: Number(deg.toFixed(1)),
      v: Number(v.toFixed(2)),
      i: Number(i.toFixed(2)),
      p: Number((v * i).toFixed(1)),
    });
  }

  let vRms = Math.sqrt(sumV2);
  let iRms = Math.sqrt(sumI2);

  if (isIdealSquareV) {
    vRms = (vFundRms * Math.PI) / (2 * Math.SQRT2);
    iRms = iFundRms;
    pActiveW = vFundRms * iFundRms * Math.cos(degToRad(phi1Deg));
    qBudeanu = vFundRms * iFundRms * Math.sin(degToRad(phi1Deg));
    sumQ2 = qBudeanu * qBudeanu;
    sumVh2 = Math.max(0, vRms * vRms - vFundRms * vFundRms);
  } else if (isIdealSquareI) {
    vRms = vFundRms;
    iRms = (iFundRms * Math.PI) / (2 * Math.SQRT2);
    pActiveW = vFundRms * iFundRms;
    qBudeanu = 0;
    sumQ2 = 0;
    sumIh2 = Math.max(0, iRms * iRms - iFundRms * iFundRms);
  }

  const sApparentVa = vRms * iRms;
  const pNonActiveVar = Math.sqrt(Math.max(0, sApparentVa * sApparentVa - pActiveW * pActiveW));
  const q1Var = harmonics[0]
    ? harmonics[0].vMag *
      harmonics[0].iMag *
      Math.sin(degToRad(harmonics[0].vPhaseDeg - harmonics[0].iPhaseDeg))
    : 0;
  const dDistortionVad = Math.sqrt(
    Math.max(0, sApparentVa * sApparentVa - pActiveW * pActiveW - qBudeanu * qBudeanu)
  );

  const thdvPct = vFundRms > 0 ? (Math.sqrt(sumVh2) / vFundRms) * 100 : 0;
  const thdiPct = iFundRms > 0 ? (Math.sqrt(sumIh2) / iFundRms) * 100 : 0;
  const fv1 = vRms > 0 ? vFundRms / vRms : 1;
  const fi1 = iRms > 0 ? iFundRms / iRms : 1;
  const kFactor = sumI2 > 0 ? sumK2I2 / sumI2 : 1;

  const vMeanSigned = sumV / totalSamples;
  const vMeanRectified = sumAbsV / totalSamples;
  const crestFactorV = vRms > 0 ? vPeak / vRms : 0;
  const formFactorV = vMeanRectified > 0 ? vRms / vMeanRectified : 0;

  const powerFactor = sApparentVa > 0 ? pActiveW / sApparentVa : 0;
  const displacementPf = Math.cos(degToRad(phi1Deg));

  const symmetryNote =
    iDc > 0.01
      ? 'Asimétrica con componente CC (armónicas pares + impares)'
      : thdvPct === 0 && thdiPct === 0
      ? 'Simetría de cuarto de onda perfecta (sinusoidal pura)'
      : 'Simetría de media onda f(t+T/2)=-f(t) · Solo armónicas impares (k=1,3,5,7…)';

  return {
    presetLabel,
    vRms: Number(vRms.toFixed(2)),
    iRms: Number(iRms.toFixed(2)),
    vMeanSigned: Number(vMeanSigned.toFixed(2)),
    vMeanRectified: Number(vMeanRectified.toFixed(2)),
    vPeak: Number(vPeak.toFixed(2)),
    iPeak: Number(iPeak.toFixed(2)),
    crestFactorV: Number(crestFactorV.toFixed(3)),
    formFactorV: Number(formFactorV.toFixed(3)),
    thdvPct: Number(thdvPct.toFixed(1)),
    thdiPct: Number(thdiPct.toFixed(1)),
    fv1: Number(fv1.toFixed(3)),
    fi1: Number(fi1.toFixed(3)),
    kFactor: Number(kFactor.toFixed(2)),
    pActiveW: Number(pActiveW.toFixed(1)),
    q1Var: Number(q1Var.toFixed(1)),
    qBudeanuVar: Number(qBudeanu.toFixed(1)),
    qCzarneckiVar: Number(Math.sqrt(sumQ2).toFixed(1)),
    dDistortionVad: Number(dDistortionVad.toFixed(1)),
    pNonActiveVar: Number(pNonActiveVar.toFixed(1)),
    sApparentVa: Number(sApparentVa.toFixed(1)),
    powerFactor: Number(powerFactor.toFixed(3)),
    displacementPf: Number(displacementPf.toFixed(3)),
    symmetryNote,
    harmonics,
    samples,
  };
}

// Cap. 1 §1.7 — Copper volume ratio: Polyphase vs Single-Phase (Theorem: V_Cp / V_C1 = 1/4 = 0.25)
export interface CopperComparisonResult {
  singlePhaseCurrentA: number;
  polyPhaseCurrentA: number;
  singlePhaseConductorAreaMm2: number;
  polyPhaseConductorAreaMm2: number;
  singlePhaseCopperVolCm3: number;
  polyPhaseCopperVolCm3: number;
  volumeRatioPolyToSingle: number;
  savingsPct: number;
}

export function compareTransmissionCopper(
  powerKw: number,
  phaseVoltageV: number,
  distanceM: number,
  allowableLossPct = 2,
  phases = 3
): CopperComparisonResult {
  const rhoCu = 0.0175; // Ohm·mm2/m
  const pW = Math.max(100, powerKw * 1000);
  const v = Math.max(12, phaseVoltageV);
  const l = Math.max(1, distanceM);
  const lossW = (pW * Math.max(0.5, allowableLossPct)) / 100;

  // 1-phase: 2 conductors of length l -> R_total1 = 2 * rho * l / S1, P_loss = I1^2 * R_total1
  const i1 = pW / v;
  const s1Mm2 = (2 * rhoCu * l * i1 * i1) / lossW;
  const vol1Cm3 = (2 * l * s1Mm2); // l [m] * S [mm2] = cm3

  // Polyphase p phases (with p conductors, balanced neutral carries 0): I_p = P / (p * V)
  const ip = pW / (phases * v);
  // Total Joule loss = p * ip^2 * (rho * l / Sp) = lossW
  const spMm2 = (phases * rhoCu * l * ip * ip) / lossW;
  const volPCm3 = phases * l * spMm2;

  const volumeRatioPolyToSingle = volPCm3 / vol1Cm3; // Exactly 0.25!
  const savingsPct = (1 - volumeRatioPolyToSingle) * 100;

  return {
    singlePhaseCurrentA: Number(i1.toFixed(2)),
    polyPhaseCurrentA: Number(ip.toFixed(2)),
    singlePhaseConductorAreaMm2: Number(s1Mm2.toFixed(2)),
    polyPhaseConductorAreaMm2: Number(spMm2.toFixed(2)),
    singlePhaseCopperVolCm3: Number(vol1Cm3.toFixed(1)),
    polyPhaseCopperVolCm3: Number(volPCm3.toFixed(1)),
    volumeRatioPolyToSingle: Number(volumeRatioPolyToSingle.toFixed(4)),
    savingsPct: Number(savingsPct.toFixed(1)),
  };
}

// Cap. 2 §2.3 & §2.4 — Complex arithmetic, Kennelly Y<->Delta, Secuencimetro
export interface ComplexNum {
  re: number;
  im: number;
}

export function cAdd(a: ComplexNum, b: ComplexNum): ComplexNum {
  return { re: a.re + b.re, im: a.im + b.im };
}
export function cSub(a: ComplexNum, b: ComplexNum): ComplexNum {
  return { re: a.re - b.re, im: a.im - b.im };
}
export function cMul(a: ComplexNum, b: ComplexNum): ComplexNum {
  return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re };
}
export function cDiv(a: ComplexNum, b: ComplexNum): ComplexNum {
  const denom = b.re * b.re + b.im * b.im || 1e-12;
  return {
    re: (a.re * b.re + a.im * b.im) / denom,
    im: (a.im * b.re - a.re * b.im) / denom,
  };
}
export function cMag(a: ComplexNum): number {
  return Math.hypot(a.re, a.im);
}
export function cAngDeg(a: ComplexNum): number {
  return (Math.atan2(a.im, a.re) * 180) / Math.PI;
}
export function fromPolar(mag: number, deg: number): ComplexNum {
  const rad = (deg * Math.PI) / 180;
  return { re: mag * Math.cos(rad), im: mag * Math.sin(rad) };
}

export function solveKennellyDeltaToStar(
  zRS: ComplexNum,
  zST: ComplexNum,
  zTR: ComplexNum
): { zR: ComplexNum; zS: ComplexNum; zT: ComplexNum } {
  const sum = cAdd(cAdd(zRS, zST), zTR);
  return {
    zR: cDiv(cMul(zRS, zTR), sum),
    zS: cDiv(cMul(zRS, zST), sum),
    zT: cDiv(cMul(zST, zTR), sum),
  };
}

export interface SecuencimetroResult {
  iR_mA: number;
  iT_mA: number;
  iS_mA: number;
  xcOhm: number;
  brighterPhase: 'T' | 'R';
  lampRStatus: string;
  lampTStatus: string;
}

/**
 * Tacca Cap. 2 Ejemplo 2.4.1:
 * Two incandescent lamps (R and T) + capacitor in phase S connected in floating Y (no neutral).
 * Direct sequence RST -> V_R at 0°, V_S at -120°, V_T at +120° -> T lamp shines bright (~142 mA), R is dim (~38 mA).
 */
export function solveSecuencimetro(
  lampOhm = 1210,
  capUf = 1.5,
  freqHz = 50,
  sequence: 'RST' | 'RTS' = 'RST',
  vPhase = 220
): SecuencimetroResult {
  const xcOhm = 1e6 / (2 * Math.PI * freqHz * Math.max(0.1, capUf));
  const yR: ComplexNum = { re: 1 / Math.max(10, lampOhm), im: 0 };
  const yT: ComplexNum = { re: 1 / Math.max(10, lampOhm), im: 0 };
  const yS: ComplexNum = { re: 0, im: 1 / xcOhm }; // 1 / (-j Xc) = +j / Xc

  const vR = fromPolar(vPhase, 0);
  const vS = fromPolar(vPhase, sequence === 'RST' ? -120 : 120);
  const vT = fromPolar(vPhase, sequence === 'RST' ? 120 : -120);

  // Neutral-to-star displacement V_ON = (vR*yR + vS*yS + vT*yT) / (yR + yS + yT)
  const num = cAdd(cAdd(cMul(vR, yR), cMul(vS, yS)), cMul(vT, yT));
  const den = cAdd(cAdd(yR, yS), yT);
  const vN = cDiv(num, den);

  const iR = cMul(cSub(vR, vN), yR);
  const iS = cMul(cSub(vS, vN), yS);
  const iT = cMul(cSub(vT, vN), yT);

  const iR_mA = Number((cMag(iR) * 1000).toFixed(1));
  const iS_mA = Number((cMag(iS) * 1000).toFixed(1));
  const iT_mA = Number((cMag(iT) * 1000).toFixed(1));
  const brighterPhase = iT_mA >= iR_mA ? 'T' : 'R';

  return {
    iR_mA,
    iT_mA,
    iS_mA,
    xcOhm: Number(xcOhm.toFixed(0)),
    brighterPhase,
    lampRStatus: brighterPhase === 'T' ? 'Apagada / Tenue' : 'Brilla Intensa',
    lampTStatus: brighterPhase === 'T' ? 'Brilla Intensa' : 'Apagada / Tenue',
  };
}

// Cap. 2 & 4 — 3φ Power & Blondel / Aaron / Boucherot / Buchholtz Measurement Bench
export interface ThreePhaseBenchResult {
  pTotalW: number;
  qTotalVar: number;
  sVectorVa: number;      // sqrt(P^2 + Q^2)
  sArithmeticVa: number;  // sum(V_i * I_i)
  sEquivalentVa: number;  // 3 * V_eq * I_eq (Buchholtz)
  fpVector: number;
  fpEquivalent: number;
  wAaronA_W: number;      // Wattmeter in R, voltage U_RT
  wAaronB_W: number;      // Wattmeter in S, voltage U_ST
  pAaronW: number;        // W_A + W_B (always exact for 3 wires)
  qAaronApproxVar: number;// sqrt(3)*(W_A - W_B) (exact only when load is balanced!)
  qAaronErrorPct: number;
  wBouchR_W: number;      // Wattmeter in R, voltage U_ST
  wBouchS_W: number;      // Wattmeter in S, voltage U_TR
  wBouchT_W: number;      // Wattmeter in T, voltage U_RS
  qBoucherotVar: number;  // (W_R + W_S + W_T) / sqrt(3) (exact even unbalanced!)
  iNeutralA: number;
}

export function computeThreePhaseMeasurementBench(
  vPhase: number,
  iR_A: number,
  iS_A: number,
  iT_A: number,
  phiR_Deg: number,
  phiS_Deg: number,
  phiT_Deg: number
): ThreePhaseBenchResult {
  // Direct sequence voltages: V_R at 0°, V_S at -120°, V_T at +120°
  const vR = fromPolar(vPhase, 0);
  const vS = fromPolar(vPhase, -120);
  const vT = fromPolar(vPhase, 120);

  const iR = fromPolar(iR_A, 0 - phiR_Deg);
  const iS = fromPolar(iS_A, -120 - phiS_Deg);
  const iT = fromPolar(iT_A, 120 - phiT_Deg);

  const dotP = (v: ComplexNum, i: ComplexNum) => v.re * i.re + v.im * i.im;
  const dotQ = (v: ComplexNum, i: ComplexNum) => v.im * i.re - v.re * i.im; // Im(V * I*)

  const pTotalW = dotP(vR, iR) + dotP(vS, iS) + dotP(vT, iT);
  const qTotalVar = dotQ(vR, iR) + dotQ(vS, iS) + dotQ(vT, iT);

  const sVectorVa = Math.hypot(pTotalW, qTotalVar);
  const sArithmeticVa = vPhase * (iR_A + iS_A + iT_A);

  // Buchholtz equivalent: V_eq = sqrt((V_R^2+V_S^2+V_T^2)/3) = vPhase; I_eq = sqrt((I_R^2+I_S^2+I_T^2 + I_N^2)/3)
  const iNeutral = cAdd(cAdd(iR, iS), iT);
  const iN_mag = cMag(iNeutral);
  const iEq = Math.sqrt((iR_A * iR_A + iS_A * iS_A + iT_A * iT_A + iN_mag * iN_mag) / 3);
  const sEquivalentVa = 3 * vPhase * iEq;

  // Aaron 2-wattmeter (using T as common reference wire -> W_A reads U_RT*I_R, W_B reads U_ST*I_S)
  // For exact 3-wire conservation when I_N may be nonzero in UI sliders, project I_T = -(I_R+I_S) or evaluate direct U_RT·I_R + U_ST·I_S:
  const uRT = cSub(vR, vT);
  const uST = cSub(vS, vT);
  const wAaronA_W = dotP(uRT, iR);
  const wAaronB_W = dotP(uST, iS);
  const pAaronW = wAaronA_W + wAaronB_W;
  const qAaronApproxVar = Math.sqrt(3) * (wAaronA_W - wAaronB_W);
  const qAaronErrorPct =
    Math.abs(qTotalVar) > 1
      ? Math.abs(((qAaronApproxVar - qTotalVar) / qTotalVar) * 100)
      : Math.abs(qAaronApproxVar) > 1
      ? 100
      : 0;

  // Boucherot 3-wattmeter method (voltage coils connected in delta opposite each current phase):
  // W_R = U_ST · I_R, W_S = U_TR · I_S, W_T = U_RS · I_T  -> Q = (W_R + W_S + W_T) / sqrt(3)
  const uTR = cSub(vT, vR);
  const uRS = cSub(vR, vS);
  // Note sign convention: U_ST = V_S - V_T lags V_R by 90° in direct sequence (V_S at -120, V_T at +120 => V_S-V_T at -90°)
  // Wait: Re((V_S-V_T) * I_R*) when V_R=0° and I_R=-phi => V_S-V_T is at -90°, so cos(-90° - (-phi)) = sin(+phi). Positive!
  const wBouchR_W = dotP(uST, iR);
  const wBouchS_W = dotP(uTR, iS);
  const wBouchT_W = dotP(uRS, iT);
  const qBoucherotVar = (wBouchR_W + wBouchS_W + wBouchT_W) / Math.sqrt(3);

  return {
    pTotalW: Number(pTotalW.toFixed(1)),
    qTotalVar: Number(qTotalVar.toFixed(1)),
    sVectorVa: Number(sVectorVa.toFixed(1)),
    sArithmeticVa: Number(sArithmeticVa.toFixed(1)),
    sEquivalentVa: Number(sEquivalentVa.toFixed(1)),
    fpVector: Number((sVectorVa > 0 ? pTotalW / sVectorVa : 1).toFixed(3)),
    fpEquivalent: Number((sEquivalentVa > 0 ? pTotalW / sEquivalentVa : 1).toFixed(3)),
    wAaronA_W: Number(wAaronA_W.toFixed(1)),
    wAaronB_W: Number(wAaronB_W.toFixed(1)),
    pAaronW: Number(pAaronW.toFixed(1)),
    qAaronApproxVar: Number(qAaronApproxVar.toFixed(1)),
    qAaronErrorPct: Number(qAaronErrorPct.toFixed(1)),
    wBouchR_W: Number(wBouchR_W.toFixed(1)),
    wBouchS_W: Number(wBouchS_W.toFixed(1)),
    wBouchT_W: Number(wBouchT_W.toFixed(1)),
    qBoucherotVar: Number(qBoucherotVar.toFixed(1)),
    iNeutralA: Number(iN_mag.toFixed(2)),
  };
}

// Cap. 5 — Fortescue (+/-/0), Clarke-Concordia (α-β-0), Park (d-q-0), and Akagi p-q
export interface TransformsResult {
  // Fortescue unitary/phasor components
  iZeroMag: number;
  iPosMag: number;
  iPosDeg: number;
  iNegMag: number;
  iNegDeg: number;
  unbalanceFactorPct: number; // |I_-| / |I_+| * 100
  // Clarke-Concordia instantaneous values at omega*t = 0 (power-invariant sqrt(2/3))
  iAlpha: number;
  iBeta: number;
  iClarkeZero: number;
  // Park rotating frame at rotor angle thetaDeg
  iD: number;
  iQ: number;
  // Akagi p-q instantaneous powers for 220 Vrms balanced sinusoidal source
  akagiP_W: number;
  akagiQ_Var: number;
}

export function computeSymmetricalAndSpaceTransforms(
  iR_mag: number,
  iR_deg: number,
  iS_mag: number,
  iS_deg: number,
  iT_mag: number,
  iT_deg: number,
  thetaParkDeg = 0,
  vPhaseRms = 220
): TransformsResult {
  const iR = fromPolar(iR_mag, iR_deg);
  const iS = fromPolar(iS_mag, iS_deg);
  const iT = fromPolar(iT_mag, iT_deg);

  const a = fromPolar(1, 120);
  const a2 = fromPolar(1, 240);

  // Fortescue standard phasor decomposition: I_0 = 1/3(I_R + I_S + I_T), I_+ = 1/3(I_R + a I_S + a^2 I_T), I_- = 1/3(I_R + a^2 I_S + a I_T)
  const sum0 = cAdd(cAdd(iR, iS), iT);
  const i0 = { re: sum0.re / 3, im: sum0.im / 3 };
  const sumPos = cAdd(cAdd(iR, cMul(a, iS)), cMul(a2, iT));
  const iPos = { re: sumPos.re / 3, im: sumPos.im / 3 };
  const sumNeg = cAdd(cAdd(iR, cMul(a2, iS)), cMul(a, iT));
  const iNeg = { re: sumNeg.re / 3, im: sumNeg.im / 3 };

  const iPosMag = cMag(iPos);
  const iNegMag = cMag(iNeg);
  const unbalanceFactorPct = iPosMag > 1e-4 ? (iNegMag / iPosMag) * 100 : 0;

  // Instantaneous values at t = 0: x_inst = sqrt(2) * Re{X_phasor}
  const instR = Math.SQRT2 * iR.re;
  const instS = Math.SQRT2 * iS.re;
  const instT = Math.SQRT2 * iT.re;

  // Power-invariant Clarke-Concordia: sqrt(2/3) * [1, -1/2, -1/2; 0, sqrt(3)/2, -sqrt(3)/2; 1/sqrt(2)...]
  const kC = Math.sqrt(2 / 3);
  const iAlpha = kC * (instR - 0.5 * instS - 0.5 * instT);
  const iBeta = kC * ((Math.sqrt(3) / 2) * (instS - instT));
  const iClarkeZero = (instR + instS + instT) / Math.sqrt(3);

  // Park transform (thetaParkDeg)
  const th = (thetaParkDeg * Math.PI) / 180;
  const iD = iAlpha * Math.cos(th) + iBeta * Math.sin(th);
  const iQ = -iAlpha * Math.sin(th) + iBeta * Math.cos(th);

  // Akagi p-q instantaneous active & imaginary power at t = 0 for balanced sinusoidal V_R = V at 0°, V_S at -120°, V_T at +120°
  const vR_inst = Math.SQRT2 * vPhaseRms;
  const vS_inst = Math.SQRT2 * vPhaseRms * Math.cos((-120 * Math.PI) / 180);
  const vT_inst = Math.SQRT2 * vPhaseRms * Math.cos((120 * Math.PI) / 180);
  const vAlpha = kC * (vR_inst - 0.5 * vS_inst - 0.5 * vT_inst);
  const vBeta = kC * ((Math.sqrt(3) / 2) * (vS_inst - vT_inst));

  const akagiP_W = vAlpha * iAlpha + vBeta * iBeta;
  const akagiQ_Var = vBeta * iAlpha - vAlpha * iBeta;

  return {
    iZeroMag: Number(cMag(i0).toFixed(2)),
    iPosMag: Number(iPosMag.toFixed(2)),
    iPosDeg: Number(cAngDeg(iPos).toFixed(1)),
    iNegMag: Number(iNegMag.toFixed(2)),
    iNegDeg: Number(cAngDeg(iNeg).toFixed(1)),
    unbalanceFactorPct: Number(unbalanceFactorPct.toFixed(1)),
    iAlpha: Number(iAlpha.toFixed(2)),
    iBeta: Number(iBeta.toFixed(2)),
    iClarkeZero: Number(iClarkeZero.toFixed(2)),
    iD: Number(iD.toFixed(2)),
    iQ: Number(iQ.toFixed(2)),
    akagiP_W: Number(akagiP_W.toFixed(1)),
    akagiQ_Var: Number(akagiQ_Var.toFixed(1)),
  };
}

// Cap. 6 & 7 — Magnetic Circuits (Hopkinson) & Kapp Transformer Model from Tests
export interface HopkinsonResult {
  fmmAmpTurns: number;
  reluctancePerH: number;
  alNhPerTurn2: number;
  fluxWb: number;
  fluxDensityT: number;
  inductanceMh: number;
  isSaturated: boolean;
}

export function solveHopkinsonToroid(
  turnsN: number,
  currentA: number,
  meanLenCm: number,
  areaCm2: number,
  muR: number,
  bSatT = 1.6
): HopkinsonResult {
  const mu0 = 4 * Math.PI * 1e-7;
  const lM = Math.max(0.01, meanLenCm / 100);
  const aM2 = Math.max(1e-5, areaCm2 / 10000);
  const fmmAmpTurns = turnsN * currentA;
  const reluctancePerH = lM / (mu0 * Math.max(1, muR) * aM2);
  const alH = 1 / reluctancePerH;
  const fluxWb = fmmAmpTurns / reluctancePerH;
  const rawB = fluxWb / aM2;
  const isSaturated = rawB > bSatT;
  const fluxDensityT = isSaturated ? bSatT + (rawB - bSatT) * 0.15 : rawB;
  const effectiveFlux = fluxDensityT * aM2;
  const inductanceMh = (turnsN * turnsN * alH) * 1000;

  return {
    fmmAmpTurns: Number(fmmAmpTurns.toFixed(1)),
    reluctancePerH: Number(reluctancePerH.toFixed(0)),
    alNhPerTurn2: Number((alH * 1e9).toFixed(1)),
    fluxWb: Number(effectiveFlux.toFixed(6)),
    fluxDensityT: Number(fluxDensityT.toFixed(3)),
    inductanceMh: Number(inductanceMh.toFixed(2)),
    isSaturated,
  };
}

export interface KappExtractionResult {
  turnsRatio: number;
  iNomPrimaryA: number;
  rFeOhm: number;
  xMagOhm: number;
  lMagMh: number;
  rCuEqOhm: number;
  xLeakEqOhm: number;
  lLeakEqMh: number;
  uCcPct: number;
  etaAtSelectedLoadPct: number;
  regulationAtSelectedLoadPct: number;
  loadCurve: { loadPct: number; etaPct: number; regPct: number }[];
}

export function extractKappFromTests(
  v1Nom: number,
  v2Nom: number,
  sNomKva: number,
  i0A: number,
  w0W: number,
  vccV: number,
  wccW: number,
  loadCosPhi = 0.85,
  selectedLoadPct = 75,
  freqHz = 50
): KappExtractionResult {
  const turnsRatio = v1Nom / Math.max(1, v2Nom);
  const sNomVa = sNomKva * 1000;
  const iNomPrimaryA = sNomVa / Math.max(1, v1Nom);

  // Open circuit test at V1 nominal: P_0 = V1^2 / R_Fe -> R_Fe = V1^2 / W0
  const safeW0 = Math.max(1, w0W);
  const rFeOhm = (v1Nom * v1Nom) / safeW0;
  const iFe = v1Nom / rFeOhm;
  const safeI0 = Math.max(iFe + 0.01, i0A);
  const iMag = Math.sqrt(Math.max(1e-6, safeI0 * safeI0 - iFe * iFe));
  const xMagOhm = v1Nom / iMag;
  const lMagMh = (xMagOhm / (2 * Math.PI * freqHz)) * 1000;

  // Short circuit test at I1 nominal: W_CC = I1_nom^2 * R_Cu_eq
  const zCcOhm = vccV / Math.max(0.01, iNomPrimaryA);
  const rCuEqOhm = Math.min(zCcOhm * 0.99, Math.max(0.001, wccW) / (iNomPrimaryA * iNomPrimaryA));
  const xLeakEqOhm = Math.sqrt(Math.max(0, zCcOhm * zCcOhm - rCuEqOhm * rCuEqOhm));
  const lLeakEqMh = (xLeakEqOhm / (2 * Math.PI * freqHz)) * 1000;
  const uCcPct = (vccV / v1Nom) * 100;

  const sinPhi = Math.sqrt(Math.max(0, 1 - loadCosPhi * loadCosPhi));
  const evalAtLoad = (pct: number) => {
    const c = pct / 100;
    const pOut = c * sNomVa * loadCosPhi;
    const pLosses = safeW0 + c * c * wccW;
    const etaPct = pOut + pLosses > 0 ? (pOut / (pOut + pLosses)) * 100 : 0;
    // Kapp approximate voltage regulation: r% = c * (u_R% cosφ + u_X% sinφ)
    const uRPct = ((rCuEqOhm * iNomPrimaryA) / v1Nom) * 100;
    const uXPct = ((xLeakEqOhm * iNomPrimaryA) / v1Nom) * 100;
    const regPct = c * (uRPct * loadCosPhi + uXPct * sinPhi);
    return {
      loadPct: pct,
      etaPct: Number(etaPct.toFixed(2)),
      regPct: Number(regPct.toFixed(2)),
    };
  };

  const loadCurve = [10, 25, 50, 75, 100, 125].map(evalAtLoad);
  const selected = evalAtLoad(selectedLoadPct);

  return {
    turnsRatio: Number(turnsRatio.toFixed(2)),
    iNomPrimaryA: Number(iNomPrimaryA.toFixed(2)),
    rFeOhm: Number(rFeOhm.toFixed(0)),
    xMagOhm: Number(xMagOhm.toFixed(1)),
    lMagMh: Number(lLeakEqMh > 0 ? lMagMh.toFixed(1) : lMagMh.toFixed(1)),
    rCuEqOhm: Number(rCuEqOhm.toFixed(3)),
    xLeakEqOhm: Number(xLeakEqOhm.toFixed(3)),
    lLeakEqMh: Number(lLeakEqMh.toFixed(2)),
    uCcPct: Number(uCcPct.toFixed(2)),
    etaAtSelectedLoadPct: selected.etaPct,
    regulationAtSelectedLoadPct: selected.regPct,
    loadCurve,
  };
}

// Cap. 6 §6.10 — Autotransformer power ratio S_A / S_TR
export function computeAutotransformerAdvantage(
  vPrimary: number,
  vSecondary: number
): { transformerToAutotransformerRatio: number; powerSavingsPct: number; inductivePowerPct: number; conductivePowerPct: number } {
  const maxV = Math.max(vPrimary, vSecondary, 1);
  const deltaV = Math.abs(vPrimary - vSecondary);
  // S_TR / S_A = |V_P - V_S| / V_max (magnetic winding power vs total throughput power)
  const ratio = deltaV / maxV;
  const inductivePowerPct = ratio * 100;
  const conductivePowerPct = 100 - inductivePowerPct;
  return {
    transformerToAutotransformerRatio: Number(ratio.toFixed(3)),
    powerSavingsPct: Number(conductivePowerPct.toFixed(1)),
    inductivePowerPct: Number(inductivePowerPct.toFixed(1)),
    conductivePowerPct: Number(conductivePowerPct.toFixed(1)),
  };
}

// Apéndice D — Core Materials, Steinmetz Losses, Sine-vs-Square Eddy Ratio (pi^2/8 = 1.2337) & DC-Bias Hysteresis
export type CoreMaterialId = 'sife-go' | 'ferrite-mnzn' | 'powder-iron' | 'nanocrystalline';

export interface CoreMaterialSpec {
  id: CoreMaterialId;
  name: string;
  bSatT: number;
  hcAm: number;
  muR: number;
  kSteinmetz: number; // scaled W/m3 reference coefficient
  alphaF: number;
  betaB: number;
  kDc: number;
  idealFreqLabel: string;
}

export const CORE_MATERIALS: Record<CoreMaterialId, CoreMaterialSpec> = {
  'sife-go': {
    id: 'sife-go',
    name: 'Chapa Si-Fe Grano Orientado (50/60 Hz)',
    bSatT: 1.95,
    hcAm: 28,
    muR: 4500,
    kSteinmetz: 18,
    alphaF: 1.45,
    betaB: 1.85,
    kDc: 3.4,
    idealFreqLabel: '50 Hz – 400 Hz (Trafos red)',
  },
  'ferrite-mnzn': {
    id: 'ferrite-mnzn',
    name: 'Ferrita MnZn (Electrónica de Potencia)',
    bSatT: 0.45,
    hcAm: 14,
    muR: 2400,
    kSteinmetz: 0.045,
    alphaF: 1.55,
    betaB: 2.35,
    kDc: 2.8,
    idealFreqLabel: '20 kHz – 500 kHz (Inversores HF)',
  },
  'powder-iron': {
    id: 'powder-iron',
    name: 'Núcleo de Polvo / Entrehierro Distribuido',
    bSatT: 1.2,
    hcAm: 120,
    muR: 75,
    kSteinmetz: 1.8,
    alphaF: 1.35,
    betaB: 2.0,
    kDc: 1.1,
    idealFreqLabel: 'Inductores PFC / Filtros c/ CC',
  },
  nanocrystalline: {
    id: 'nanocrystalline',
    name: 'Aleación Nanocristalina (Vitroperm)',
    bSatT: 1.25,
    hcAm: 4,
    muR: 35000,
    kSteinmetz: 0.012,
    alphaF: 1.5,
    betaB: 2.1,
    kDc: 3.1,
    idealFreqLabel: '1 kHz – 100 kHz (Bajas pérdidas)',
  },
};

export interface CoreLossAndBhResult {
  material: CoreMaterialSpec;
  sineSteinmetzKwM3: number;
  squareEddyFactor: number; // pi^2 / 8 = 1.2337 (Tacca Ap. D §D.2)
  dcBiasMultiplierM: number; // M = 1 + k * (|B_DC|/B_sat)^v * exp(-xi * dB/(2*B_sat))
  effectiveLossKwM3: number;
  bhUpper: { h: number; b: number }[];
  bhLower: { h: number; b: number }[];
}

export function computeCoreLossAnalysis(
  materialId: CoreMaterialId,
  freqKhz: number,
  bAcPeakT: number,
  bDcBiasRatio = 0 // 0 to 0.7 of B_sat
): CoreLossAndBhResult {
  const mat = CORE_MATERIALS[materialId];
  const fNorm = Math.max(0.05, freqKhz); // in kHz relative scale
  const bClamped = Math.min(mat.bSatT * 0.92, Math.max(0.05, bAcPeakT));

  const sineSteinmetzKwM3 =
    mat.kSteinmetz * Math.pow(fNorm, mat.alphaF) * Math.pow(bClamped, mat.betaB);

  const squareEddyFactor = (Math.PI * Math.PI) / 8; // ~1.2337
  const clampedDc = Math.max(0, Math.min(0.85, bDcBiasRatio));
  const nu = 1.6;
  const xi = 1.2;
  const dcBiasMultiplierM =
    1 + mat.kDc * Math.pow(clampedDc, nu) * Math.exp((-xi * bClamped) / mat.bSatT);
  const effectiveLossKwM3 = sineSteinmetzKwM3 * dcBiasMultiplierM;

  // Synthesize realistic B-H hysteresis loop shifted by DC bias
  const bhUpper: { h: number; b: number }[] = [];
  const bhLower: { h: number; b: number }[] = [];
  const hMax = Math.max(mat.hcAm * 3.5, 80);
  const bCenter = clampedDc * mat.bSatT;
  const steps = 28;
  for (let idx = 0; idx <= steps; idx++) {
    const t = -1 + (2 * idx) / steps; // -1 to +1
    const h = t * hMax + clampedDc * hMax * 0.85;
    const hEffUp = (h + mat.hcAm) / (hMax * 0.45);
    const hEffDn = (h - mat.hcAm) / (hMax * 0.45);
    const bUp = mat.bSatT * Math.tanh(hEffUp);
    const bDn = mat.bSatT * Math.tanh(hEffDn);
    bhUpper.push({ h: Number(h.toFixed(1)), b: Number(Math.max(-mat.bSatT, Math.min(mat.bSatT, bUp + bCenter * 0.08)).toFixed(3)) });
    bhLower.push({ h: Number(h.toFixed(1)), b: Number(Math.max(-mat.bSatT, Math.min(mat.bSatT, bDn + bCenter * 0.08)).toFixed(3)) });
  }

  return {
    material: mat,
    sineSteinmetzKwM3: Number(sineSteinmetzKwM3.toFixed(2)),
    squareEddyFactor: Number(squareEddyFactor.toFixed(4)),
    dcBiasMultiplierM: Number(dcBiasMultiplierM.toFixed(2)),
    effectiveLossKwM3: Number(effectiveLossKwM3.toFixed(2)),
    bhUpper,
    bhLower,
  };
}
