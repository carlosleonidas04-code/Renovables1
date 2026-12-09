import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeWaveformAndPower,
  compareTransmissionCopper,
  solveKennellyDeltaToStar,
  solveSecuencimetro,
  computeThreePhaseMeasurementBench,
  computeSymmetricalAndSpaceTransforms,
  solveHopkinsonToroid,
  extractKappFromTests,
  computeAutotransformerAdvantage,
  computeCoreLossAnalysis,
} from './electrotecniaEngine';
import {
  ELECTROTECNIA_QUIZ,
  TACCA_BOOK_PDF_URL,
  TACCA_CHAPTERS,
  TACCA_WORKED_PROBLEMS,
} from '../data/electrotecniaBookData';

test('Tacca Cap. 3 §3.1.1-a diode bridge 1ph yields FP = 2*sqrt(2)/pi (~0.900) and zero Q', () => {
  const res = analyzeWaveformAndPower({
    preset: 'diode-bridge-1ph',
    vFundRms: 220,
    iFundRms: 10,
    phi1Deg: 0,
  });
  const expectedFp = (2 * Math.SQRT2) / Math.PI;
  assert.ok(Math.abs(res.powerFactor - expectedFp) < 0.005);
  assert.equal(res.q1Var, 0);
  assert.ok(res.dDistortionVad > 900);
  assert.ok(res.kFactor > 1.5);
});

test('Tacca Cap. 3 Ej. 3.1.3-d 3rd harmonic capacitive reactive power diverges across Budeanu and Czarnecki', () => {
  const res = analyzeWaveformAndPower({
    preset: 'third-harmonic-cap',
    vFundRms: 220,
    iFundRms: 10,
    phi1Deg: -90,
  });
  assert.equal(res.thdvPct, 60);
  // I_3 = 3 * 0.6 * I_1 = 18 A -> I_rms = sqrt(10^2 + 18^2) = 20.59 A
  assert.ok(Math.abs(res.iRms - Math.hypot(10, 18)) < 0.2);
  // Budeanu sum is larger in magnitude than fundamental Q1
  assert.ok(Math.abs(res.qBudeanuVar) > Math.abs(res.q1Var) * 2);
  assert.ok(Math.abs(res.qCzarneckiVar) > Math.abs(res.q1Var));
});

test('Tacca Cap. 3 Ej. 3.3-a thyristor integer-cycle regulator satisfies FP = sqrt(D_U)', () => {
  const res = analyzeWaveformAndPower({
    preset: 'thyristor-cycles',
    vFundRms: 220,
    iFundRms: 10,
    phi1Deg: 0,
    thyristorDuty: 0.25,
  });
  assert.equal(res.powerFactor, 0.5);
  assert.equal(res.pActiveW, 550);
  assert.equal(res.sApparentVa, 1100);
});

test('Tacca Cap. 1 §1.7 proves polyphase copper volume is exactly 1/4 of single-phase', () => {
  const res = compareTransmissionCopper(30, 220, 100, 2, 3);
  assert.equal(res.volumeRatioPolyToSingle, 0.25);
  assert.equal(res.savingsPct, 75);
});

test('Tacca Cap. 2 Ej. 2.4.1 Secuencimetro shows bright T (~2.6x current / ~7x power) vs dim R for RST and swaps for RTS', () => {
  const rst = solveSecuencimetro(1210, 1.5, 50, 'RST', 220);
  assert.ok(rst.iR_mA > 80 && rst.iR_mA < 95);
  assert.ok(rst.iT_mA > 220 && rst.iT_mA < 240);
  assert.ok(rst.iT_mA > rst.iR_mA * 2.4);
  assert.equal(rst.brighterPhase, 'T');

  const rts = solveSecuencimetro(1210, 1.5, 50, 'RTS', 220);
  assert.equal(rts.brighterPhase, 'R');
  assert.ok(rts.iR_mA > 220 && rts.iT_mA < 95);
});

test('Kennelly Delta-to-Star converts equal 30 Ohm delta resistors into 10 Ohm star resistors', () => {
  const star = solveKennellyDeltaToStar(
    { re: 30, im: 0 },
    { re: 30, im: 0 },
    { re: 30, im: 0 }
  );
  assert.ok(Math.abs(star.zR.re - 10) < 1e-6);
  assert.ok(Math.abs(star.zS.re - 10) < 1e-6);
  assert.ok(Math.abs(star.zT.re - 10) < 1e-6);
});

test('Tacca Cap. 4 Aaron vs Boucherot: balanced matches Q, unbalanced breaks Aaron Q while Boucherot remains exact', () => {
  const balanced = computeThreePhaseMeasurementBench(220, 10, 10, 10, 30, 30, 30);
  assert.ok(Math.abs(balanced.pAaronW - balanced.pTotalW) < 1);
  assert.ok(Math.abs(balanced.qAaronApproxVar - balanced.qTotalVar) < 1);
  assert.ok(Math.abs(balanced.qBoucherotVar - balanced.qTotalVar) < 1);
  assert.equal(balanced.iNeutralA, 0);

  // Asymmetric 3-wire load (or unbalanced 4-wire): Boucherot always stays exact
  const unbalanced = computeThreePhaseMeasurementBench(220, 15, 6, 12, 10, 55, 25);
  assert.ok(Math.abs(unbalanced.qBoucherotVar - unbalanced.qTotalVar) < 1.5);
  assert.ok(unbalanced.qAaronErrorPct > 5);
  assert.ok(unbalanced.sEquivalentVa >= unbalanced.sVectorVa);
});

test('Tacca Cap. 5 Fortescue & Clarke/Park/Akagi transforms preserve sequence and power invariance', () => {
  const bal = computeSymmetricalAndSpaceTransforms(10, 0, 10, -120, 10, 120, 0, 220);
  assert.ok(bal.iZeroMag < 0.05);
  assert.ok(bal.iNegMag < 0.05);
  assert.ok(Math.abs(bal.iPosMag - 10) < 0.05);
  // Balanced purely active 3ph: Akagi instantaneous p = 3 * 220 * 10 = 6600 W, q = 0
  assert.ok(Math.abs(bal.akagiP_W - 6600) < 5);
  assert.ok(Math.abs(bal.akagiQ_Var) < 5);

  const unbal = computeSymmetricalAndSpaceTransforms(14, 0, 8, -110, 10, 130, 30, 220);
  assert.ok(unbal.unbalanceFactorPct > 10);
});

test('Tacca Cap. 6-7 & Ap. D Hopkinson, Kapp, Autotransformer and Steinmetz Core Loss calculations', () => {
  const linearToroid = solveHopkinsonToroid(100, 1, 20, 4, 2000);
  assert.equal(linearToroid.fmmAmpTurns, 100);
  assert.equal(linearToroid.isSaturated, false);
  assert.ok(Math.abs(linearToroid.fluxDensityT - 1.257) < 0.01);

  const satToroid = solveHopkinsonToroid(100, 2, 20, 4, 2000);
  assert.equal(satToroid.isSaturated, true);
  assert.ok(satToroid.fluxDensityT > 1.6);

  // 10 kVA, 380/220 V transformer open/short-circuit tests
  const kapp = extractKappFromTests(380, 220, 10, 1.2, 85, 16.5, 175, 0.85, 75, 50);
  assert.ok(Math.abs(kapp.turnsRatio - 1.73) < 0.02);
  assert.ok(kapp.rFeOhm > 1600 && kapp.rFeOhm < 1750);
  assert.ok(kapp.uCcPct > 4 && kapp.uCcPct < 5);
  assert.ok(kapp.etaAtSelectedLoadPct > 95 && kapp.etaAtSelectedLoadPct < 99);

  // Autotransformer 220->110V transfers 50% conductively
  const auto = computeAutotransformerAdvantage(220, 110);
  assert.equal(auto.transformerToAutotransformerRatio, 0.5);
  assert.equal(auto.powerSavingsPct, 50);

  // Core loss: Sine-to-square eddy ratio pi^2/8 = 1.2337 & DC bias increases M
  const noBias = computeCoreLossAnalysis('sife-go', 0.05, 1.4, 0);
  const withBias = computeCoreLossAnalysis('sife-go', 0.05, 1.4, 0.4);
  assert.ok(Math.abs(noBias.squareEddyFactor - 1.2337) < 0.001);
  assert.equal(noBias.dcBiasMultiplierM, 1);
  assert.ok(withBias.dcBiasMultiplierM > 1.2);
  assert.ok(withBias.effectiveLossKwM3 > noBias.effectiveLossKwM3);
});

test('Tacca 2020 book dataset covers all 7 chapters + appendices, 8 worked problems, 10 quiz questions, and valid PDF asset path', () => {
  assert.equal(TACCA_CHAPTERS.length, 8);
  assert.equal(TACCA_WORKED_PROBLEMS.length, 8);
  assert.equal(ELECTROTECNIA_QUIZ.length, 10);
  assert.ok(
    TACCA_BOOK_PDF_URL.startsWith('https://campusgrado.fi.uba.ar/') &&
      TACCA_BOOK_PDF_URL.endsWith('.pdf')
  );

  for (const ch of TACCA_CHAPTERS) {
    assert.ok(ch.formulas.length >= 3);
    assert.ok(ch.checklistTopics.length >= 3);
  }
  for (const q of ELECTROTECNIA_QUIZ) {
    assert.equal(q.options.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
  }
});
