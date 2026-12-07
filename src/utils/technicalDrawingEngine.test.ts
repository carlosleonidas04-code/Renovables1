import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DRAWING_MASTERY_QUIZ,
  DRAWING_SYLLABUS,
  DRAWING_WORKED_PROBLEMS,
  IRAM_4502_LINE_TABLE,
  IRAM_4515_GDT_TABLE,
  IRAM_4536_WELDS,
  IRAM_DELTA_MATRIX,
  IRAM_ED27_REFERENCE,
  IRAM_ED31_2009_REFERENCE,
} from '../data/technicalDrawingBookData';
import {
  IRAM_COORD_LETTERS,
  calculateConicForeshortening,
  calculateIram450221CadLine,
  calculateIram4503Lettering,
  calculateIram4513ConicityAndSlope,
  calculateIram4515MmcBonus,
  calculateIram4550ToleranceChain,
  calculateSheetLayout,
  checkIram4575IndependencyAnd4576,
  evaluateIsoFit,
  mapRoughnessToIram4517,
  recommendIramScale,
} from './technicalDrawingEngine';

test('IRAM 4504:2006 sheet layout enforces 25 mm filing margin, 10 mm borders, 50 mm grid omitting CH/I/LL/Ñ/O, and A4 folding', () => {
  const a2 = calculateSheetLayout({
    format: 'A2',
    withFilingMargin: true,
    includeCoordGrid: true,
  });

  assert.equal(a2.widthMm, 594);
  assert.equal(a2.heightMm, 420);
  assert.deepEqual(a2.marginsMm, { left: 25, top: 10, right: 10, bottom: 10 });
  assert.equal(a2.drawingWidthMm, 594 - 35 - 10);
  assert.equal(a2.drawingHeightMm, 420 - 20 - 10);
  assert.equal(a2.titleBlockWidthMm, 175);
  assert.equal(a2.titleBlockHeightMm, 51);
  assert.equal(a2.titleBlockFitsCleanly, true);
  assert.equal(a2.folding.filingBandMm + a2.folding.mainFoldWidthMm, 210);
  assert.equal(a2.folding.requiresFolding, true);

  assert.ok(!IRAM_COORD_LETTERS.includes('I' as never));
  assert.ok(!IRAM_COORD_LETTERS.includes('O' as never));
  assert.ok(!IRAM_COORD_LETTERS.includes('Ñ' as never));
});

test('IRAM 4505 normalized scale selection places 24 m × 14 m PV warehouse roof onto A3 at 1:100', () => {
  const fit = recommendIramScale({
    realWidthMm: 24000,
    realHeightMm: 14000,
    format: 'A3',
    preferStandardMechanical: true,
  });

  assert.equal(fit.recommendedScale.label, '1:100');
  assert.equal(fit.drawnWidthMm, 240);
  assert.equal(fit.drawnHeightMm, 140);
  assert.equal(fit.fitsSheet, true);
});

test('IRAM 4502-21 CAD segment formulas match worked 125 mm / 0.5 mm Type 02 & Type 04 examples', () => {
  const type02 = calculateIram450221CadLine('02', 0.5, 125);
  assert.equal(type02.gapMm, 1.5);
  assert.equal(type02.repeatCount, 16);
  assert.ok(Math.abs(type02.dashMm - (125 - 16 * 1.5) / 17) < 1e-6);
  assert.equal(type02.minParallelSpacingMm, 1.0);

  const type04 = calculateIram450221CadLine('04', 0.5, 125);
  assert.equal(type04.dotWidthMm, 0.25);
  assert.equal(type04.gapMm, 1.5);
  assert.equal(type04.repeatCount, 7);
});

test('IRAM 4503-0 lettering Type B (h/10) and Type A (h/14) compute exact stroke, line pitch and CAD axis heights', () => {
  const b5 = calculateIram4503Lettering('B', 5);
  assert.equal(b5.lineWidthMm, 0.5);
  assert.equal(b5.lowercaseHeightMm, 3.5);
  assert.equal(b5.minLinePitchStdMm, 9.5);
  assert.equal(b5.cadCenterHeightMm, 4.5);
  assert.equal(b5.cadCenterSpacingMm, 1.5);

  const a7 = calculateIram4503Lettering('A', 7);
  assert.equal(a7.lineWidthMm, 0.5);
  assert.equal(a7.lowercaseHeightMm, 5);
});

test('IRAM 4513 conicity 1:K and IRAM 4540-2 conic foreshortening compute exact geometry', () => {
  const cone = calculateIram4513ConicityAndSlope(40, 20, 100);
  assert.equal(cone.conicityRatioText, '1 : 5');
  assert.equal(cone.slopeRatioText, '1 : 10');
  assert.ok(Math.abs(cone.conicityPct - 20) < 1e-6);
  assert.ok(cone.includedAngleDeg > 11.4 && cone.includedAngleDeg < 11.5);

  const proj = calculateConicForeshortening(600, 300, 120);
  assert.ok(Math.abs(proj.projectedLength - 80) < 1e-6);
});

test('IRAM 4515 MMC bonus tolerance reproduces PDF worked examples (Ø50+0.11 ⊥0.08Ⓜ & Ø6.5+0.1 ⌖0.2Ⓜ) and ISO fits', () => {
  const holeExample = calculateIram4515MmcBonus({
    featureKind: 'agujero',
    nominalMm: 50,
    lowerDevMm: 0,
    upperDevMm: 0.11,
    geomTolAtMmcMm: 0.08,
    actualSizeMm: 50.11,
    actualGeomErrorMm: 0.19,
  });
  assert.equal(holeExample.mmcSizeMm, 50);
  assert.equal(holeExample.virtualConditionMm, 49.92);
  assert.equal(holeExample.bonusEarnedMm, 0.11);
  assert.equal(holeExample.totalAllowedGeomTolMm, 0.19);
  assert.equal(holeExample.overallPass, true);

  const pinGroup = calculateIram4515MmcBonus({
    featureKind: 'agujero',
    nominalMm: 6.5,
    lowerDevMm: 0,
    upperDevMm: 0.1,
    geomTolAtMmcMm: 0.2,
    actualSizeMm: 6.6,
    actualGeomErrorMm: 0.3,
  });
  assert.equal(pinGroup.virtualConditionMm, 6.3);
  assert.equal(pinGroup.totalAllowedGeomTolMm, 0.3);
  assert.equal(pinGroup.overallPass, true);

  const fitH7p6 = evaluateIsoFit(50.0, 50.025, 50.026, 50.042);
  assert.equal(fitH7p6.fitClass, 'Apriete');
  assert.ok(fitH7p6.maxClearanceMm < 0);
});

test('IRAM 4550 functional chain, 4575 envelope check, and 4517 roughness mapping satisfy regulatory thresholds', () => {
  const chain = calculateIram4550ToleranceChain([
    { label: 'Alojamiento', nominalMm: 40, tolMm: 0.2, sign: 1 },
    { label: 'Separador A', nominalMm: 18, tolMm: 0.15, sign: -1 },
    { label: 'Buje B', nominalMm: 21, tolMm: 0.15, sign: -1 },
  ]);
  assert.equal(chain.functionalNominalMm, 1.0);
  assert.equal(chain.arithmeticTotalTolMm, 0.5);
  assert.equal(chain.minClearanceMm, 0.75);
  assert.equal(chain.fitsPositiveClearance, true);

  const indep = checkIram4575IndependencyAnd4576({
    measuredLocalDiameterMm: 20,
    minAllowedDiameterMm: 19.8,
    maxAllowedDiameterMm: 20.0,
    actualStraightnessBowMm: 0.08,
    geometricTolMm: 0.1,
    envelopeModifierE: false,
    freeStateModifierF: false,
    isRestrainedInspection: false,
  });
  assert.equal(indep.finalVerdict, 'APROBADO');

  const env = checkIram4575IndependencyAnd4576({
    measuredLocalDiameterMm: 20,
    minAllowedDiameterMm: 19.8,
    maxAllowedDiameterMm: 20.0,
    actualStraightnessBowMm: 0.08,
    geometricTolMm: 0.1,
    envelopeModifierE: true,
    freeStateModifierF: false,
    isRestrainedInspection: false,
  });
  assert.equal(env.finalVerdict, 'RECHAZADO');

  assert.equal(mapRoughnessToIram4517(1.2).iram4517Symbol, '▽▽▽');
  assert.equal(mapRoughnessToIram4517(6.3).iram4517Symbol, '▽▽');
  assert.equal(mapRoughnessToIram4517(0.1).iram4517Symbol, '▽▽▽▽');
});

test('technicalDrawingBookData exports complete syllabus, GD&T, welds, delta matrix, quiz and IRAM references', () => {
  assert.equal(DRAWING_SYLLABUS.length, 6);
  assert.equal(IRAM_4515_GDT_TABLE.length, 14);
  assert.equal(IRAM_4536_WELDS.length, 12);
  assert.ok(IRAM_DELTA_MATRIX.length >= 10);
  assert.ok(IRAM_4502_LINE_TABLE.length >= 7);
  assert.equal(DRAWING_WORKED_PROBLEMS.length, 6);
  assert.equal(DRAWING_MASTERY_QUIZ.length, 10);
  assert.ok(IRAM_ED27_REFERENCE.includes('XXVII'));
  assert.ok(IRAM_ED31_2009_REFERENCE.includes('XXXI'));
});
