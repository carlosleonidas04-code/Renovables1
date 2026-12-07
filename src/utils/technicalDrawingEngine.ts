export type SheetFormatId =
  | 'A0'
  | 'A1'
  | 'A2'
  | 'A3'
  | 'A4'
  | 'A1.0'
  | 'A2.0'
  | 'A2.1'
  | 'A3.0'
  | 'A3.1'
  | 'A3.2';

export type SheetOrientation = 'landscape' | 'portrait';
export type Iram4504Edition = '2006' | '1990';

export interface SheetFormatSpec {
  id: SheetFormatId;
  series: 'Principal' | 'Alargado especial' | 'Alargado excepcional';
  shortSideMm: number;
  longSideMm: number;
  defaultOrientation: SheetOrientation;
  areaFactorA4: number;
  label: string;
}

export const IRAM_4504_FORMATS: Record<SheetFormatId, SheetFormatSpec> = {
  A0: {
    id: 'A0',
    series: 'Principal',
    shortSideMm: 841,
    longSideMm: 1189,
    defaultOrientation: 'landscape',
    areaFactorA4: 16,
    label: 'A0 (841 × 1189 mm)',
  },
  A1: {
    id: 'A1',
    series: 'Principal',
    shortSideMm: 594,
    longSideMm: 841,
    defaultOrientation: 'landscape',
    areaFactorA4: 8,
    label: 'A1 (594 × 841 mm)',
  },
  A2: {
    id: 'A2',
    series: 'Principal',
    shortSideMm: 420,
    longSideMm: 594,
    defaultOrientation: 'landscape',
    areaFactorA4: 4,
    label: 'A2 (420 × 594 mm)',
  },
  A3: {
    id: 'A3',
    series: 'Principal',
    shortSideMm: 297,
    longSideMm: 420,
    defaultOrientation: 'landscape',
    areaFactorA4: 2,
    label: 'A3 (297 × 420 mm)',
  },
  A4: {
    id: 'A4',
    series: 'Principal',
    shortSideMm: 210,
    longSideMm: 297,
    defaultOrientation: 'portrait',
    areaFactorA4: 1,
    label: 'A4 (210 × 297 mm)',
  },
  'A1.0': {
    id: 'A1.0',
    series: 'Alargado excepcional',
    shortSideMm: 594,
    longSideMm: 1189,
    defaultOrientation: 'landscape',
    areaFactorA4: 11.3,
    label: 'A1.0 (594 × 1189 mm)',
  },
  'A2.0': {
    id: 'A2.0',
    series: 'Alargado excepcional',
    shortSideMm: 420,
    longSideMm: 1189,
    defaultOrientation: 'landscape',
    areaFactorA4: 8,
    label: 'A2.0 (420 × 1189 mm)',
  },
  'A2.1': {
    id: 'A2.1',
    series: 'Alargado especial',
    shortSideMm: 420,
    longSideMm: 841,
    defaultOrientation: 'landscape',
    areaFactorA4: 5.66,
    label: 'A2.1 (420 × 841 mm)',
  },
  'A3.0': {
    id: 'A3.0',
    series: 'Alargado excepcional',
    shortSideMm: 297,
    longSideMm: 1189,
    defaultOrientation: 'landscape',
    areaFactorA4: 5.66,
    label: 'A3.0 (297 × 1189 mm)',
  },
  'A3.1': {
    id: 'A3.1',
    series: 'Alargado especial',
    shortSideMm: 297,
    longSideMm: 841,
    defaultOrientation: 'landscape',
    areaFactorA4: 4,
    label: 'A3.1 (297 × 841 mm)',
  },
  'A3.2': {
    id: 'A3.2',
    series: 'Alargado especial',
    shortSideMm: 297,
    longSideMm: 594,
    defaultOrientation: 'landscape',
    areaFactorA4: 2.83,
    label: 'A3.2 (297 × 594 mm)',
  },
};

// IRAM 4504:2006 §4.5 explicitly omits CH, I, LL, Ñ, O to avoid ambiguity with numerals
export const IRAM_COORD_LETTERS = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'J',
  'K',
  'L',
  'M',
  'N',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z',
] as const;

export const IRAM_TITLE_BLOCK_WIDTH_MM = 175;
export const IRAM_TITLE_BLOCK_HEIGHT_MM = 51;

export interface SheetLayoutInput {
  format: SheetFormatId;
  orientation?: SheetOrientation;
  withFilingMargin?: boolean;
  includeCoordGrid?: boolean;
  edition?: Iram4504Edition;
}

export interface SheetLayoutResult {
  format: SheetFormatId;
  widthMm: number;
  heightMm: number;
  marginsMm: {
    left: number;
    top: number;
    right: number;
    bottom: number;
  };
  frameLineWidthMm: number;
  coordBandWidthMm: number;
  drawingWidthMm: number;
  drawingHeightMm: number;
  coordColumns: string[];
  coordRows: string[];
  coordCellSizeMm: number;
  comparisonScaleMm: number;
  titleBlockWidthMm: number;
  titleBlockHeightMm: number;
  titleBlockFitsCleanly: boolean;
  folding: {
    requiresFolding: boolean;
    filingBandMm: number;
    mainFoldWidthMm: number;
    verticalPanels: number;
    horizontalRows: number;
    packetWidthMm: number;
    packetHeightMm: number;
  };
}

export function calculateSheetLayout(input: SheetLayoutInput): SheetLayoutResult {
  const spec = IRAM_4504_FORMATS[input.format];
  const orientation = input.orientation ?? spec.defaultOrientation;
  const widthMm =
    orientation === 'landscape' ? spec.longSideMm : spec.shortSideMm;
  const heightMm =
    orientation === 'landscape' ? spec.shortSideMm : spec.longSideMm;

  const withFilingMargin = input.withFilingMargin ?? true;
  const includeCoordGrid = input.includeCoordGrid ?? true;
  const edition = input.edition ?? '2006';

  const outerNonBinding =
    edition === '1990' && (input.format === 'A0' || input.format === 'A1')
      ? 20
      : 10;

  const marginsMm = {
    left: withFilingMargin ? 25 : outerNonBinding,
    top: outerNonBinding,
    right: outerNonBinding,
    bottom: outerNonBinding,
  };

  const coordBandWidthMm = includeCoordGrid ? 5 : 0;
  const innerFrameW = widthMm - marginsMm.left - marginsMm.right;
  const innerFrameH = heightMm - marginsMm.top - marginsMm.bottom;

  const drawingWidthMm = innerFrameW - 2 * coordBandWidthMm;
  const drawingHeightMm = innerFrameH - 2 * coordBandWidthMm;

  const coordCellSizeMm = 50;
  const colCount = Math.max(1, Math.round(innerFrameW / coordCellSizeMm));
  const rowCount = Math.max(1, Math.round(innerFrameH / coordCellSizeMm));

  const coordColumns = Array.from({ length: colCount }, (_, i) => String(i + 1));
  const coordRows = Array.from(
    { length: rowCount },
    (_, i) => IRAM_COORD_LETTERS[i % IRAM_COORD_LETTERS.length]
  );

  // IRAM 4504 §5 Folding into A4 (210 x 297 mm): 25 mm filing + 185 mm fold = 210 mm
  const requiresFolding = !(widthMm === 210 && heightMm === 297);
  const horizontalRows = Math.max(1, Math.ceil(heightMm / 297));
  let verticalPanels = 1;
  if (widthMm > 210) {
    // 210 mm = 25 mm archive margin + 185 mm front panel; remaining unfolded width in accordion 190 mm folds
    verticalPanels = Math.max(2, 1 + Math.ceil((widthMm - 210) / 190));
  }

  return {
    format: input.format,
    widthMm,
    heightMm,
    marginsMm,
    frameLineWidthMm: 0.7,
    coordBandWidthMm,
    drawingWidthMm,
    drawingHeightMm,
    coordColumns,
    coordRows,
    coordCellSizeMm,
    comparisonScaleMm: 50,
    titleBlockWidthMm: IRAM_TITLE_BLOCK_WIDTH_MM,
    titleBlockHeightMm: IRAM_TITLE_BLOCK_HEIGHT_MM,
    titleBlockFitsCleanly: drawingWidthMm >= IRAM_TITLE_BLOCK_WIDTH_MM,
    folding: {
      requiresFolding,
      filingBandMm: 25,
      mainFoldWidthMm: 185,
      verticalPanels,
      horizontalRows,
      packetWidthMm: Math.min(widthMm, 210),
      packetHeightMm: Math.min(heightMm, 297),
    },
  };
}

export interface NormalizedScaleEntry {
  label: string;
  factor: number; // drawing / real (e.g. 2:1 -> 2, 1:100 -> 0.01)
  category: 'Ampliación' | 'Natural' | 'Reducción';
  tier: 'Preferente mecánica/general' | 'Intermedia construcciones';
}

export const IRAM_4505_SCALES: NormalizedScaleEntry[] = [
  { label: '50:1', factor: 50, category: 'Ampliación', tier: 'Preferente mecánica/general' },
  { label: '20:1', factor: 20, category: 'Ampliación', tier: 'Preferente mecánica/general' },
  { label: '10:1', factor: 10, category: 'Ampliación', tier: 'Preferente mecánica/general' },
  { label: '5:1', factor: 5, category: 'Ampliación', tier: 'Preferente mecánica/general' },
  { label: '2.5:1', factor: 2.5, category: 'Ampliación', tier: 'Intermedia construcciones' },
  { label: '2:1', factor: 2, category: 'Ampliación', tier: 'Preferente mecánica/general' },
  { label: '1.25:1', factor: 1.25, category: 'Ampliación', tier: 'Intermedia construcciones' },
  { label: '1:1', factor: 1, category: 'Natural', tier: 'Preferente mecánica/general' },
  { label: '1:1.25', factor: 1 / 1.25, category: 'Reducción', tier: 'Intermedia construcciones' },
  { label: '1:2', factor: 0.5, category: 'Reducción', tier: 'Preferente mecánica/general' },
  { label: '1:2.5', factor: 0.4, category: 'Reducción', tier: 'Intermedia construcciones' },
  { label: '1:5', factor: 0.2, category: 'Reducción', tier: 'Preferente mecánica/general' },
  { label: '1:7.5', factor: 1 / 7.5, category: 'Reducción', tier: 'Intermedia construcciones' },
  { label: '1:10', factor: 0.1, category: 'Reducción', tier: 'Preferente mecánica/general' },
  { label: '1:20', factor: 0.05, category: 'Reducción', tier: 'Preferente mecánica/general' },
  { label: '1:25', factor: 0.04, category: 'Reducción', tier: 'Intermedia construcciones' },
  { label: '1:50', factor: 0.02, category: 'Reducción', tier: 'Preferente mecánica/general' },
  { label: '1:75', factor: 1 / 75, category: 'Reducción', tier: 'Intermedia construcciones' },
  { label: '1:100', factor: 0.01, category: 'Reducción', tier: 'Preferente mecánica/general' },
  { label: '1:200', factor: 0.005, category: 'Reducción', tier: 'Preferente mecánica/general' },
  { label: '1:250', factor: 0.004, category: 'Reducción', tier: 'Intermedia construcciones' },
  { label: '1:500', factor: 0.002, category: 'Reducción', tier: 'Preferente mecánica/general' },
  { label: '1:1000', factor: 0.001, category: 'Reducción', tier: 'Preferente mecánica/general' },
  { label: '1:2000', factor: 0.0005, category: 'Reducción', tier: 'Preferente mecánica/general' },
  { label: '1:5000', factor: 0.0002, category: 'Reducción', tier: 'Preferente mecánica/general' },
  { label: '1:10000', factor: 0.0001, category: 'Reducción', tier: 'Preferente mecánica/general' },
];

export interface ScaleRecommendationInput {
  realWidthMm: number;
  realHeightMm: number;
  format: SheetFormatId;
  orientation?: SheetOrientation;
  clearanceRatio?: number; // reserve margin for dimensions + title block
  preferStandardMechanical?: boolean;
}

export interface ScaleRecommendationResult {
  recommendedScale: NormalizedScaleEntry;
  drawnWidthMm: number;
  drawnHeightMm: number;
  availableWidthMm: number;
  availableHeightMm: number;
  widthUtilizationPct: number;
  heightUtilizationPct: number;
  fitsSheet: boolean;
  underlinedOutOfScaleRule: string;
}

export function recommendIramScale(
  input: ScaleRecommendationInput
): ScaleRecommendationResult {
  const layout = calculateSheetLayout({
    format: input.format,
    orientation: input.orientation,
    withFilingMargin: true,
    includeCoordGrid: true,
  });

  // Reserve 15% around object plus vertical clearance over title block on bottom right
  const clearance = input.clearanceRatio ?? 0.82;
  const availableWidthMm = layout.drawingWidthMm * clearance;
  const availableHeightMm =
    (layout.drawingHeightMm - IRAM_TITLE_BLOCK_HEIGHT_MM * 0.65) * clearance;

  const maxFactor = Math.min(
    availableWidthMm / Math.max(1, input.realWidthMm),
    availableHeightMm / Math.max(1, input.realHeightMm)
  );

  const pool = input.preferStandardMechanical
    ? IRAM_4505_SCALES.filter((s) => s.tier === 'Preferente mecánica/general')
    : IRAM_4505_SCALES;

  const fitting = pool.filter((s) => s.factor <= maxFactor);
  const recommendedScale =
    fitting[0] ?? pool[pool.length - 1];

  const drawnWidthMm = input.realWidthMm * recommendedScale.factor;
  const drawnHeightMm = input.realHeightMm * recommendedScale.factor;

  return {
    recommendedScale,
    drawnWidthMm,
    drawnHeightMm,
    availableWidthMm: layout.drawingWidthMm,
    availableHeightMm: layout.drawingHeightMm,
    widthUtilizationPct: (drawnWidthMm / layout.drawingWidthMm) * 100,
    heightUtilizationPct: (drawnHeightMm / layout.drawingHeightMm) * 100,
    fitsSheet:
      drawnWidthMm <= layout.drawingWidthMm &&
      drawnHeightMm <= layout.drawingHeightMm,
    underlinedOutOfScaleRule:
      'IRAM 4505 §4.4 / 4513: cualquier cota cuyo trazo no guarde proporción con la escala del rótulo debe subrayarse con línea gruesa (01.2).',
  };
}

export type CadLineTypeId =
  | '01'
  | '02'
  | '03'
  | '04'
  | '05'
  | '06'
  | '07'
  | '08'
  | '09'
  | 'zigzag';

export interface CadLineGeometryResult {
  lineType: CadLineTypeId;
  lineWidthMm: number;
  segmentLengthMm: number;
  dashMm: number;
  shortDashMm: number;
  gapMm: number;
  dotWidthMm: number;
  periodMm: number;
  endSegmentMm: number;
  repeatCount: number;
  minParallelSpacingMm: number;
  formulaNote: string;
}

export function calculateIram450221CadLine(
  lineType: CadLineTypeId,
  lineWidthMm: number,
  segmentLengthMm: number
): CadLineGeometryResult {
  const d = Math.max(0.13, lineWidthMm);
  const L = Math.max(10, segmentLengthMm);
  const minParallelSpacingMm = Math.max(2 * d, 0.7);

  if (lineType === '01') {
    return {
      lineType,
      lineWidthMm: d,
      segmentLengthMm: L,
      dashMm: L,
      shortDashMm: 0,
      gapMm: 0,
      dotWidthMm: 0,
      periodMm: L,
      endSegmentMm: L,
      repeatCount: 1,
      minParallelSpacingMm,
      formulaNote: 'Continua: sin interrupción (longitud total L).',
    };
  }

  if (lineType === '02') {
    const l0 = 12 * d;
    const e = 3 * d;
    const p = l0 + e; // 15d
    const n = Math.max(1, Math.round((L - l0) / p));
    const dashAdj = (L - n * e) / (n + 1);
    return {
      lineType,
      lineWidthMm: d,
      segmentLengthMm: L,
      dashMm: dashAdj,
      shortDashMm: 0,
      gapMm: e,
      dotWidthMm: 0,
      periodMm: dashAdj + e,
      endSegmentMm: dashAdj,
      repeatCount: n,
      minParallelSpacingMm,
      formulaNote: `IRAM 4502-21 §5.1 Tipo 02: trazo nominal 12d=${l0.toFixed(2)} mm, espacio 3d=${e.toFixed(2)} mm, n=(L−12d)/15d ≈ ${n} repeticiones.`,
    };
  }

  if (lineType === '03') {
    const l0 = 12 * d;
    const e = 18 * d;
    const p = l0 + e; // 30d
    const n = Math.max(1, Math.round((L - l0) / p));
    const dashAdj = (L - n * e) / (n + 1);
    return {
      lineType,
      lineWidthMm: d,
      segmentLengthMm: L,
      dashMm: dashAdj,
      shortDashMm: 0,
      gapMm: e,
      dotWidthMm: 0,
      periodMm: dashAdj + e,
      endSegmentMm: dashAdj,
      repeatCount: n,
      minParallelSpacingMm,
      formulaNote: `Tipo 03 (muy espaciada): trazo 12d=${l0.toFixed(2)} mm, espacio 18d=${e.toFixed(2)} mm, período 30d=${p.toFixed(2)} mm.`,
    };
  }

  if (lineType === '04') {
    const l1 = 24 * d;
    const e = 3 * d;
    const dot = 0.5 * d;
    const p = l1 + 2 * e + dot; // 30.5d
    const n = Math.max(1, Math.round((L - l1) / p));
    const endL1 = (L - n * (2 * e + dot)) / (n + 1);
    return {
      lineType,
      lineWidthMm: d,
      segmentLengthMm: L,
      dashMm: endL1,
      shortDashMm: 0,
      gapMm: e,
      dotWidthMm: dot,
      periodMm: endL1 + 2 * e + dot,
      endSegmentMm: endL1,
      repeatCount: n,
      minParallelSpacingMm,
      formulaNote: `IRAM 4502-21 §5.3 Tipo 04: trazo largo 24d=${l1.toFixed(2)} mm, punto ≤0,5d=${dot.toFixed(2)} mm, espacio 3d=${e.toFixed(2)} mm, período 30,5d=${p.toFixed(2)} mm.`,
    };
  }

  if (lineType === '05') {
    const l1 = 24 * d;
    const e = 3 * d;
    const dot = 0.5 * d;
    const edot = 2 * d;
    const p = l1 + 2 * e + edot + 2 * dot; // 33d
    const n = Math.max(1, Math.round((L - l1) / p));
    const endL1 = (L - n * (2 * e + edot + 2 * dot)) / (n + 1);
    return {
      lineType,
      lineWidthMm: d,
      segmentLengthMm: L,
      dashMm: endL1,
      shortDashMm: 0,
      gapMm: e,
      dotWidthMm: dot,
      periodMm: endL1 + 2 * e + edot + 2 * dot,
      endSegmentMm: endL1,
      repeatCount: n,
      minParallelSpacingMm,
      formulaNote: `IRAM 4502-21 §5.4 Tipo 05 (doble punto): trazo 24d, 2 puntos ≤0,5d separados 2d=${edot.toFixed(2)} mm, período 33d=${p.toFixed(2)} mm.`,
    };
  }

  if (lineType === '07') {
    const dot = 0.5 * d;
    const e = 3 * d;
    const p = dot + e; // 3.5d
    const n = Math.max(1, Math.round((L - dot) / p));
    return {
      lineType,
      lineWidthMm: d,
      segmentLengthMm: L,
      dashMm: dot,
      shortDashMm: 0,
      gapMm: e,
      dotWidthMm: dot,
      periodMm: L / n,
      endSegmentMm: dot,
      repeatCount: n,
      minParallelSpacingMm,
      formulaNote: `Tipo 07 (punteada): punto ≤0,5d=${dot.toFixed(2)} mm, paso 3,5d=${p.toFixed(2)} mm.`,
    };
  }

  if (lineType === '08') {
    const l1 = 24 * d;
    const l2 = 6 * d;
    const e = 3 * d;
    const p = l1 + l2 + 2 * e; // 36d
    const n = Math.max(1, Math.round((L - l1) / p));
    const endL1 = (L - n * (l2 + 2 * e)) / (n + 1);
    return {
      lineType,
      lineWidthMm: d,
      segmentLengthMm: L,
      dashMm: endL1,
      shortDashMm: l2,
      gapMm: e,
      dotWidthMm: 0,
      periodMm: endL1 + l2 + 2 * e,
      endSegmentMm: endL1,
      repeatCount: n,
      minParallelSpacingMm,
      formulaNote: `Tipo 08: trazo largo 24d + trazo corto 6d=${l2.toFixed(2)} mm, espacio 3d, período 36d=${p.toFixed(2)} mm.`,
    };
  }

  if (lineType === '09') {
    const l1 = 24 * d;
    const l2 = 6 * d;
    const e = 3 * d;
    const p = l1 + 2 * l2 + 3 * e; // 45d
    const n = Math.max(1, Math.round((L - l1) / p));
    const endL1 = (L - n * (2 * l2 + 3 * e)) / (n + 1);
    return {
      lineType,
      lineWidthMm: d,
      segmentLengthMm: L,
      dashMm: endL1,
      shortDashMm: l2,
      gapMm: e,
      dotWidthMm: 0,
      periodMm: endL1 + 2 * l2 + 3 * e,
      endSegmentMm: endL1,
      repeatCount: n,
      minParallelSpacingMm,
      formulaNote: `Tipo 09: trazo largo 24d + dos trazos cortos 6d, período 45d=${p.toFixed(2)} mm.`,
    };
  }

  // Zigzag 01.1.19
  const toothSpan = 6 * d;
  const n = Math.max(1, Math.round(L / (60 * d)));
  return {
    lineType: 'zigzag',
    lineWidthMm: d,
    segmentLengthMm: L,
    dashMm: L / n,
    shortDashMm: toothSpan,
    gapMm: 0,
    dotWidthMm: 0,
    periodMm: L / n,
    endSegmentMm: (L / n - toothSpan) / 2,
    repeatCount: n,
    minParallelSpacingMm,
    formulaNote: `Continua con zigzag (01.1.19): diente de ancho ~6d=${toothSpan.toFixed(2)} mm y amplitud ~5d=${(5 * d).toFixed(2)} mm.`,
  };
}

export interface LineGroupSpec {
  groupMm: number;
  thinMm: number;
  thickMm: number;
  extraThickMm: number;
  preferredMechanical: boolean;
}

export const IRAM_LINE_GROUPS: LineGroupSpec[] = [
  { groupMm: 0.25, thinMm: 0.13, thickMm: 0.25, extraThickMm: 0.5, preferredMechanical: false },
  { groupMm: 0.35, thinMm: 0.18, thickMm: 0.35, extraThickMm: 0.7, preferredMechanical: false },
  { groupMm: 0.5, thinMm: 0.25, thickMm: 0.5, extraThickMm: 1.0, preferredMechanical: true },
  { groupMm: 0.7, thinMm: 0.35, thickMm: 0.7, extraThickMm: 1.4, preferredMechanical: true },
  { groupMm: 1.0, thinMm: 0.5, thickMm: 1.0, extraThickMm: 2.0, preferredMechanical: false },
  { groupMm: 1.4, thinMm: 0.7, thickMm: 1.4, extraThickMm: 2.0, preferredMechanical: false },
];

export type LetteringType = 'A' | 'B';
export type NominalLetterHeightMm = 1.8 | 2.5 | 3.5 | 5 | 7 | 10 | 14 | 20;

export const IRAM_4503_HEIGHTS: NominalLetterHeightMm[] = [
  1.8, 2.5, 3.5, 5, 7, 10, 14, 20,
];

export interface LetteringSpecResult {
  type: LetteringType;
  hMm: NominalLetterHeightMm;
  lineWidthMm: number; // d = h/14 (A) or h/10 (B)
  lowercaseHeightMm: number; // c1
  ascenderDescenderMm: number; // c2 / c3
  charSpacingMm: number; // a
  minLinePitchStdMm: number; // b1
  minLinePitchNoDescMm: number; // b2
  minLinePitchUpperOnlyMm: number; // b3
  wordSpacingMm: number; // e
  cadCenterHeightMm: number; // h1 = h - d
  cadCenterSpacingMm: number; // a1 = a + d
}

export function calculateIram4503Lettering(
  type: LetteringType,
  hMm: NominalLetterHeightMm
): LetteringSpecResult {
  const denom = type === 'A' ? 14 : 10;
  const d = hMm / denom;
  const round2 = (v: number) => Math.round(v * 100) / 100;

  return {
    type,
    hMm,
    lineWidthMm: round2(d),
    lowercaseHeightMm: round2((type === 'A' ? 10 : 7) * d),
    ascenderDescenderMm: round2((type === 'A' ? 4 : 3) * d),
    charSpacingMm: round2(2 * d),
    minLinePitchStdMm: round2((type === 'A' ? 25 : 19) * d),
    minLinePitchNoDescMm: round2((type === 'A' ? 21 : 15) * d),
    minLinePitchUpperOnlyMm: round2((type === 'A' ? 17 : 13) * d),
    wordSpacingMm: round2(6 * d),
    cadCenterHeightMm: round2(hMm - d),
    cadCenterSpacingMm: round2(2 * d + d),
  };
}

export type AxonometricModeId =
  | 'isometrica'
  | 'caballera'
  | 'dimetrica-normal'
  | 'dimetrica-usual'
  | 'trimetrica';

export interface AxonometricSpec {
  id: AxonometricModeId;
  name: string;
  angleLeftDeg: number;
  angleRightDeg: number;
  kx: number;
  ky: number;
  kz: number;
  note: string;
}

export const IRAM_4540_AXONOMETRICS: Record<AxonometricModeId, AxonometricSpec> = {
  isometrica: {
    id: 'isometrica',
    name: 'Isométrica (IRAM 4540-1)',
    angleLeftDeg: 30,
    angleRightDeg: 30,
    kx: 0.82,
    ky: 0.82,
    kz: 0.82,
    note: 'Tres ejes a 120° (30°/30° sobre horizontal). Reducción normalizada 0,82 (o dibujo isométrico sin reducción 1:1).',
  },
  caballera: {
    id: 'caballera',
    name: 'Caballera (Oblicua Frontal)',
    angleLeftDeg: 0,
    angleRightDeg: 45,
    kx: 1.0,
    ky: 0.5,
    kz: 1.0,
    note: 'Cara frontal en verdadera magnitud (1:1); profundidad a 45° reducida a la mitad (0,5). Ideal para fachadas con circunferencias frontales.',
  },
  'dimetrica-normal': {
    id: 'dimetrica-normal',
    name: 'Dimétrica normalizada',
    angleLeftDeg: 7,
    angleRightDeg: 42,
    kx: 0.94,
    ky: 0.47,
    kz: 0.94,
    note: 'Ángulos 7°11′ y 41°25′; dos ejes casi a escala (0,94) y profundidad al 0,47 para resaltar la cara principal.',
  },
  'dimetrica-usual': {
    id: 'dimetrica-usual',
    name: 'Dimétrica usual',
    angleLeftDeg: 15,
    angleRightDeg: 45,
    kx: 1.0,
    ky: 0.5,
    kz: 1.0,
    note: 'Variante práctica con escuadras estándar (15° y 45°), factor 1 : 0,5 : 1.',
  },
  trimetrica: {
    id: 'trimetrica',
    name: 'Trimétrica',
    angleLeftDeg: 18,
    angleRightDeg: 36,
    kx: 0.86,
    ky: 0.65,
    kz: 0.92,
    note: 'Los tres ángulos y factores de escala difieren entre sí para evitar coincidencia de aristas posteriores.',
  },
};

export interface TaperSlopeResult {
  conicityRatioText: string; // 1 : K
  conicityPct: number;
  slopeRatioText: string; // 1 : 2K
  slopePct: number;
  includedAngleDeg: number;
  halfAngleDeg: number;
}

export function calculateIram4513ConicityAndSlope(
  largeDiameterMm: number,
  smallDiameterMm: number,
  lengthMm: number
): TaperSlopeResult {
  const L = Math.max(0.1, lengthMm);
  const delta = Math.max(0.0001, Math.abs(largeDiameterMm - smallDiameterMm));
  const K = L / delta;
  const conicityPct = (delta / L) * 100;
  const halfAngleRad = Math.atan(delta / (2 * L));
  const halfAngleDeg = (halfAngleRad * 180) / Math.PI;

  return {
    conicityRatioText: `1 : ${K.toFixed(2).replace(/\.00$/, '')}`,
    conicityPct,
    slopeRatioText: `1 : ${(2 * K).toFixed(2).replace(/\.00$/, '')}`,
    slopePct: conicityPct / 2,
    includedAngleDeg: halfAngleDeg * 2,
    halfAngleDeg,
  };
}

export function calculateConicForeshortening(
  viewerDistanceD: number,
  depthFromPicturePlane: number,
  trueSegmentLength: number
): {
  projectedLength: number;
  reductionFactor: number;
} {
  const D = Math.max(1, viewerDistanceD);
  const depth = Math.max(0, depthFromPicturePlane);
  // IRAM 4540-2 geometric convergence: segment at depth beyond PP shrinks by D / (D + depth)
  const reductionFactor = D / (D + depth);
  return {
    projectedLength: trueSegmentLength * reductionFactor,
    reductionFactor,
  };
}

export interface FitPresetSpec {
  id: string;
  label: string;
  nominalMm: number;
  holeMinMm: number;
  holeMaxMm: number;
  shaftMinMm: number;
  shaftMaxMm: number;
  application: string;
}

export const ISO_FIT_PRESETS: FitPresetSpec[] = [
  {
    id: '50-H8-f7',
    label: 'Ø50 H8/f7 — Juego libre (cojinete deslizante)',
    nominalMm: 50,
    holeMinMm: 50.0,
    holeMaxMm: 50.039,
    shaftMinMm: 49.95,
    shaftMaxMm: 49.975,
    application: 'Eje de seguidor solar / bomba centrífuga con giro continuo.',
  },
  {
    id: '50-H7-g6',
    label: 'Ø50 H7/g6 — Juego deslizante preciso',
    nominalMm: 50,
    holeMinMm: 50.0,
    holeMaxMm: 50.025,
    shaftMinMm: 49.975,
    shaftMaxMm: 49.991,
    application: 'Guías, pistones hidráulicos de actuador solar y acoples desmontables.',
  },
  {
    id: '50-H7-k6',
    label: 'Ø50 H7/k6 — Ajuste indeterminado (transición)',
    nominalMm: 50,
    holeMinMm: 50.0,
    holeMaxMm: 50.025,
    shaftMinMm: 50.002,
    shaftMaxMm: 50.018,
    application: 'Rodamientos y poleas desmontables sin juego axial sensible.',
  },
  {
    id: '50-H7-p6',
    label: 'Ø50 H7/p6 — Apriete fijo (prensa)',
    nominalMm: 50,
    holeMinMm: 50.0,
    holeMaxMm: 50.025,
    shaftMinMm: 50.026,
    shaftMaxMm: 50.042,
    application: 'Buje de bronce o engranaje calado a prensa en reductor eólico.',
  },
];

export interface FitEvaluationResult {
  holeToleranceMm: number;
  shaftToleranceMm: number;
  maxClearanceMm: number;
  minClearanceMm: number; // negative means interference
  fitClass: 'Juego' | 'Indeterminado' | 'Apriete';
}

export function evaluateIsoFit(
  holeMinMm: number,
  holeMaxMm: number,
  shaftMinMm: number,
  shaftMaxMm: number
): FitEvaluationResult {
  const maxClearanceMm = Math.round((holeMaxMm - shaftMinMm) * 1000) / 1000;
  const minClearanceMm = Math.round((holeMinMm - shaftMaxMm) * 1000) / 1000;

  let fitClass: FitEvaluationResult['fitClass'] = 'Indeterminado';
  if (minClearanceMm >= 0) {
    fitClass = 'Juego';
  } else if (maxClearanceMm <= 0) {
    fitClass = 'Apriete';
  }

  return {
    holeToleranceMm: Math.round((holeMaxMm - holeMinMm) * 1000) / 1000,
    shaftToleranceMm: Math.round((shaftMaxMm - shaftMinMm) * 1000) / 1000,
    maxClearanceMm,
    minClearanceMm,
    fitClass,
  };
}

export interface MmcBonusInput {
  featureKind: 'agujero' | 'eje';
  nominalMm: number;
  lowerDevMm: number;
  upperDevMm: number;
  geomTolAtMmcMm: number;
  actualSizeMm: number;
  actualGeomErrorMm: number;
}

export interface MmcBonusResult {
  mmcSizeMm: number;
  lmcSizeMm: number;
  dimensionalToleranceMm: number;
  virtualConditionMm: number;
  sizeInTolerance: boolean;
  bonusEarnedMm: number;
  totalAllowedGeomTolMm: number;
  geomPass: boolean;
  overallPass: boolean;
  zeroTolEquivalentRangeText: string;
}

export function calculateIram4515MmcBonus(
  input: MmcBonusInput
): MmcBonusResult {
  const minSize = input.nominalMm + input.lowerDevMm;
  const maxSize = input.nominalMm + input.upperDevMm;
  const dimensionalToleranceMm = Math.round((maxSize - minSize) * 10000) / 10000;

  const isHole = input.featureKind === 'agujero';
  // Hole: MMC is smallest hole (minSize), LMC is largest hole (maxSize)
  // Shaft: MMC is largest shaft (maxSize), LMC is smallest shaft (minSize)
  const mmcSizeMm = isHole ? minSize : maxSize;
  const lmcSizeMm = isHole ? maxSize : minSize;

  const virtualConditionMm = isHole
    ? Math.round((mmcSizeMm - input.geomTolAtMmcMm) * 10000) / 10000
    : Math.round((mmcSizeMm + input.geomTolAtMmcMm) * 10000) / 10000;

  const sizeInTolerance =
    input.actualSizeMm >= minSize - 1e-9 && input.actualSizeMm <= maxSize + 1e-9;

  const departureFromMmc = isHole
    ? Math.max(0, Math.min(input.actualSizeMm, lmcSizeMm) - mmcSizeMm)
    : Math.max(0, mmcSizeMm - Math.max(input.actualSizeMm, lmcSizeMm));

  const bonusEarnedMm = sizeInTolerance
    ? Math.round(departureFromMmc * 10000) / 10000
    : 0;

  const totalAllowedGeomTolMm =
    Math.round((input.geomTolAtMmcMm + bonusEarnedMm) * 10000) / 10000;

  const geomPass = input.actualGeomErrorMm <= totalAllowedGeomTolMm + 1e-9;

  const zeroLow = isHole ? virtualConditionMm : lmcSizeMm;
  const zeroHigh = isHole ? lmcSizeMm : virtualConditionMm;

  return {
    mmcSizeMm: Math.round(mmcSizeMm * 10000) / 10000,
    lmcSizeMm: Math.round(lmcSizeMm * 10000) / 10000,
    dimensionalToleranceMm,
    virtualConditionMm,
    sizeInTolerance,
    bonusEarnedMm,
    totalAllowedGeomTolMm,
    geomPass,
    overallPass: sizeInTolerance && geomPass,
    zeroTolEquivalentRangeText: `Ø ${zeroLow.toFixed(3)} .. ${zeroHigh.toFixed(3)} mm con tolerancia geométrica 0 Ⓜ`,
  };
}

export interface ToleranceChainLink {
  label: string;
  nominalMm: number;
  tolMm: number;
  sign: 1 | -1;
}

export interface ToleranceChainResult {
  functionalNominalMm: number;
  arithmeticTotalTolMm: number;
  statisticalRssTolMm: number;
  minClearanceMm: number;
  maxClearanceMm: number;
  fitsPositiveClearance: boolean;
}

export function calculateIram4550ToleranceChain(
  links: ToleranceChainLink[]
): ToleranceChainResult {
  let functionalNominalMm = 0;
  let arithmeticTotalTolMm = 0;
  let sumSq = 0;

  for (const link of links) {
    functionalNominalMm += link.sign * link.nominalMm;
    arithmeticTotalTolMm += Math.abs(link.tolMm);
    sumSq += link.tolMm * link.tolMm;
  }

  const statisticalRssTolMm = Math.round(Math.sqrt(sumSq) * 1000) / 1000;
  const halfArith = arithmeticTotalTolMm / 2;
  const minClearanceMm = Math.round((functionalNominalMm - halfArith) * 1000) / 1000;
  const maxClearanceMm = Math.round((functionalNominalMm + halfArith) * 1000) / 1000;

  return {
    functionalNominalMm: Math.round(functionalNominalMm * 1000) / 1000,
    arithmeticTotalTolMm: Math.round(arithmeticTotalTolMm * 1000) / 1000,
    statisticalRssTolMm,
    minClearanceMm,
    maxClearanceMm,
    fitsPositiveClearance: minClearanceMm >= 0,
  };
}

export interface SurfaceFinishMapping {
  iram4517Symbol: string;
  label: string;
  processDescription: string;
  raRangeUm: string;
  isoGradeRange: string;
}

export function mapRoughnessToIram4517(raUm: number): SurfaceFinishMapping {
  if (raUm <= 0.16) {
    return {
      iram4517Symbol: '▽▽▽▽',
      label: 'Superacabado / Lapeado / Bruñido',
      processDescription: 'Mínima rugosidad para sellos ópticos, calibres patrón y ejes de alta velocidad.',
      raRangeUm: '≤ 0,16 µm',
      isoGradeRange: 'N1 – N3',
    };
  }
  if (raUm <= 1.6) {
    return {
      iram4517Symbol: '▽▽▽',
      label: 'Alisado fino (Rectificado fino / Escariado)',
      processDescription: 'Asientos de rodamientos de precisión, pistas de retenes y levas.',
      raRangeUm: '0,16 – 1,6 µm',
      isoGradeRange: 'N4 – N7',
    };
  }
  if (raUm <= 10) {
    return {
      iram4517Symbol: '▽▽',
      label: 'Alisado (Torneado o fresado de terminación)',
      processDescription: 'Superficies mecanizadas corrientes en bridas, acoplamientos y guías.',
      raRangeUm: '1,6 – 10 µm',
      isoGradeRange: 'N7 – N9',
    };
  }
  if (raUm <= 25) {
    return {
      iram4517Symbol: '▽',
      label: 'Desbastado (Mecanizado grueso)',
      processDescription: 'Apoyos estructurales planos con arranquimiento de viruta visible.',
      raRangeUm: '10 – 25 µm',
      isoGradeRange: 'N10 – N11',
    };
  }
  return {
    iram4517Symbol: '~',
    label: 'Cuidadosamente fabricado sin desbastar',
    processDescription: 'Forjado fino, fundición en matriz o laminado limpio sin mecanizado posterior.',
    raRangeUm: '25 – 63 µm',
    isoGradeRange: 'N11 – N12',
  };
}

export function checkIram4575IndependencyAnd4576(options: {
  measuredLocalDiameterMm: number;
  minAllowedDiameterMm: number;
  maxAllowedDiameterMm: number;
  actualStraightnessBowMm: number;
  geometricTolMm: number;
  envelopeModifierE: boolean;
  freeStateModifierF: boolean;
  isRestrainedInspection: boolean;
}): {
  localSizePass: boolean;
  formTolerancePass: boolean;
  envelopeBoundaryPass: boolean;
  finalVerdict: 'APROBADO' | 'RECHAZADO';
  explanation: string;
} {
  const localSizePass =
    options.measuredLocalDiameterMm >= options.minAllowedDiameterMm - 1e-9 &&
    options.measuredLocalDiameterMm <= options.maxAllowedDiameterMm + 1e-9;

  const formTolerancePass =
    options.actualStraightnessBowMm <= options.geometricTolMm + 1e-9;

  // With Envelope Ⓔ, actual effective cylinder (local size + straightness bow) cannot exceed MMC (max shaft)
  const effectiveEnvelopeSize =
    options.measuredLocalDiameterMm + options.actualStraightnessBowMm;
  const envelopeBoundaryPass = !options.envelopeModifierE
    ? true
    : effectiveEnvelopeSize <= options.maxAllowedDiameterMm + 1e-9;

  const finalVerdict =
    localSizePass && formTolerancePass && envelopeBoundaryPass
      ? 'APROBADO'
      : 'RECHAZADO';

  const modeNote = options.envelopeModifierE
    ? `Requisito de Envolvente Ⓔ (IRAM 4575): diámetro efectivo (${effectiveEnvelopeSize.toFixed(3)} mm) debe ≤ MMC (${options.maxAllowedDiameterMm.toFixed(3)} mm).`
    : 'Principio de Independencia (IRAM 4575): el diámetro local de 2 puntos y el alabeo geométrico se verifican por separado.';

  const freeNote = options.freeStateModifierF
    ? options.isRestrainedInspection
      ? ' Condición Ⓕ (IRAM 4576-NR) activada sobre pieza no rígida: verificar libre vs restringida.'
      : ' Medido en estado libre según IRAM 4576-NR.'
    : '';

  return {
    localSizePass,
    formTolerancePass,
    envelopeBoundaryPass,
    finalVerdict,
    explanation: modeNote + freeNote,
  };
}
