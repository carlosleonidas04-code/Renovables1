import { useMemo, useState } from 'react';
import {
  IRAM_4502_LINE_TABLE,
} from '../../data/technicalDrawingBookData';
import {
  CadLineTypeId,
  IRAM_4503_HEIGHTS,
  IRAM_4504_FORMATS,
  IRAM_LINE_GROUPS,
  Iram4504Edition,
  LetteringType,
  NominalLetterHeightMm,
  SheetFormatId,
  SheetOrientation,
  calculateIram450221CadLine,
  calculateIram4503Lettering,
  calculateSheetLayout,
  recommendIramScale,
} from '../../utils/technicalDrawingEngine';

interface ObjectPreset {
  id: string;
  label: string;
  widthMm: number;
  heightMm: number;
  note: string;
}

const OBJECT_PRESETS: ObjectPreset[] = [
  {
    id: 'pv-roof',
    label: 'Galpón FV San Juan (24 × 14 m)',
    widthMm: 24000,
    heightMm: 14000,
    note: 'Planta de cubierta industrial para 120 módulos FV + pasillos O&M.',
  },
  {
    id: 'wind-flange',
    label: 'Brida base torre eólica (820 × 820 mm)',
    widthMm: 820,
    heightMm: 820,
    note: 'Pieza mecánica mecanizada con corona de 12 bulones M20.',
  },
  {
    id: 'rack-inv',
    label: 'Tablero inversor y protecciones (1.800 × 2.100 mm)',
    widthMm: 1800,
    heightMm: 2100,
    note: 'Vista frontal acotada de gabinete eléctrico CC/CA.',
  },
  {
    id: 'small-bolt',
    label: 'Detalle soporte anclaje aluminio (120 × 85 mm)',
    widthMm: 120,
    heightMm: 85,
    note: 'Permite escala natural 1:1 o ampliación 2:1 en A4/A3.',
  },
];

const CAD_TYPES: { id: CadLineTypeId; label: string }[] = [
  { id: '01', label: '01 Continua (Contorno / Cota)' },
  { id: '02', label: '02 Discontinua (No visible)' },
  { id: '03', label: '03 Discontinua espaciada' },
  { id: '04', label: '04 Trazo largo y punto (Eje)' },
  { id: '05', label: '05 Trazo largo y 2 puntos' },
  { id: '07', label: '07 Punteada' },
  { id: '08', label: '08 Trazo largo y corto' },
  { id: '09', label: '09 Trazo largo y 2 cortos' },
  { id: 'zigzag', label: '01.1.19 Continua con zigzag' },
];

export function SheetLinesTitleBlockTrack() {
  const [format, setFormat] = useState<SheetFormatId>('A3');
  const [orientation, setOrientation] = useState<SheetOrientation>('landscape');
  const [withFilingMargin, setWithFilingMargin] = useState(true);
  const [includeCoordGrid, setIncludeCoordGrid] = useState(true);
  const [edition, setEdition] = useState<Iram4504Edition>('2006');
  const [titleBlockKind, setTitleBlockKind] = useState<'mecanica' | 'construcciones'>('mecanica');
  const [showFoldLines, setShowFoldLines] = useState(true);

  const [presetId, setPresetId] = useState<string>('pv-roof');
  const [realWidthMm, setRealWidthMm] = useState<number>(24000);
  const [realHeightMm, setRealHeightMm] = useState<number>(14000);
  const [preferStdMech, setPreferStdMech] = useState(true);

  // Panel B states
  const [cadLineType, setCadLineType] = useState<CadLineTypeId>('04');
  const [cadLineWidth, setCadLineWidth] = useState<number>(0.5);
  const [cadSegmentLen, setCadSegmentLen] = useState<number>(125);
  const [letterType, setLetterType] = useState<LetteringType>('B');
  const [letterHeight, setLetterHeight] = useState<NominalLetterHeightMm>(5);
  const [inclined75, setInclined75] = useState<boolean>(true);
  const [lineFilter, setLineFilter] = useState<string>('all');

  const sheet = useMemo(
    () =>
      calculateSheetLayout({
        format,
        orientation,
        withFilingMargin,
        includeCoordGrid,
        edition,
      }),
    [format, orientation, withFilingMargin, includeCoordGrid, edition]
  );

  const scaleFit = useMemo(
    () =>
      recommendIramScale({
        realWidthMm,
        realHeightMm,
        format,
        orientation,
        preferStandardMechanical: preferStdMech,
      }),
    [realWidthMm, realHeightMm, format, orientation, preferStdMech]
  );

  const cadGeom = useMemo(
    () => calculateIram450221CadLine(cadLineType, cadLineWidth, cadSegmentLen),
    [cadLineType, cadLineWidth, cadSegmentLen]
  );

  const lettering = useMemo(
    () => calculateIram4503Lettering(letterType, letterHeight),
    [letterType, letterHeight]
  );

  const handleSelectFormat = (fmt: SheetFormatId) => {
    setFormat(fmt);
    setOrientation(IRAM_4504_FORMATS[fmt].defaultOrientation);
  };

  const handleSelectPreset = (id: string) => {
    setPresetId(id);
    const p = OBJECT_PRESETS.find((o) => o.id === id);
    if (p) {
      setRealWidthMm(p.widthMm);
      setRealHeightMm(p.heightMm);
    }
  };

  // Build SVG dasharray for CAD line preview (scaled 2.2 px/mm on a clear 280px preview)
  const buildDashArray = () => {
    if (cadLineType === '01' || cadLineType === 'zigzag') return undefined;
    if (cadLineType === '02' || cadLineType === '03') {
      return `${Math.max(4, cadGeom.dashMm * 2.2).toFixed(1)} ${Math.max(2, cadGeom.gapMm * 2.2).toFixed(1)}`;
    }
    if (cadLineType === '04') {
      return `${Math.max(8, cadGeom.dashMm * 2.2).toFixed(1)} ${Math.max(2, cadGeom.gapMm * 2.2).toFixed(1)} ${Math.max(1.5, cadGeom.dotWidthMm * 2.5).toFixed(1)} ${Math.max(2, cadGeom.gapMm * 2.2).toFixed(1)}`;
    }
    if (cadLineType === '05') {
      return `${Math.max(8, cadGeom.dashMm * 2.2).toFixed(1)} 3 1.5 2.5 1.5 3`;
    }
    if (cadLineType === '07') {
      return `1.5 ${Math.max(2.5, cadGeom.gapMm * 2.2).toFixed(1)}`;
    }
    if (cadLineType === '08') {
      return `${Math.max(8, cadGeom.dashMm * 2.2).toFixed(1)} 3 ${Math.max(4, cadGeom.shortDashMm * 2.2).toFixed(1)} 3`;
    }
    return `${Math.max(8, cadGeom.dashMm * 2.2).toFixed(1)} 3 ${Math.max(4, cadGeom.shortDashMm * 2.2).toFixed(1)} 3 ${Math.max(4, cadGeom.shortDashMm * 2.2).toFixed(1)} 3`;
  };

  const filteredLineTable =
    lineFilter === 'all'
      ? IRAM_4502_LINE_TABLE
      : IRAM_4502_LINE_TABLE.filter((row) =>
          row.widthCategory.toLowerCase().includes(lineFilter)
        );

  // SVG scaling onto viewBox 600 x 400
  const svgPad = 24;
  const maxBoxW = 600 - svgPad * 2;
  const maxBoxH = 400 - svgPad * 2;
  const pxPerMm = Math.min(maxBoxW / sheet.widthMm, maxBoxH / sheet.heightMm);
  const paperW = sheet.widthMm * pxPerMm;
  const paperH = sheet.heightMm * pxPerMm;
  const paperX = (600 - paperW) / 2;
  const paperY = (400 - paperH) / 2;

  const drawLeftX =
    paperX + (sheet.marginsMm.left + sheet.coordBandWidthMm) * pxPerMm;
  const drawTopY =
    paperY + (sheet.marginsMm.top + sheet.coordBandWidthMm) * pxPerMm;
  const drawW = sheet.drawingWidthMm * pxPerMm;
  const drawH = sheet.drawingHeightMm * pxPerMm;

  const frameLeftX = paperX + sheet.marginsMm.left * pxPerMm;
  const frameTopY = paperY + sheet.marginsMm.top * pxPerMm;
  const frameW =
    (sheet.widthMm - sheet.marginsMm.left - sheet.marginsMm.right) * pxPerMm;
  const frameH =
    (sheet.heightMm - sheet.marginsMm.top - sheet.marginsMm.bottom) * pxPerMm;

  const tbW = Math.min(sheet.titleBlockWidthMm * pxPerMm, drawW);
  const tbH = Math.min(sheet.titleBlockHeightMm * pxPerMm, drawH * 0.45);
  const tbX = drawLeftX + drawW - tbW;
  const tbY = drawTopY + drawH - tbH;

  const objW = Math.min(scaleFit.drawnWidthMm * pxPerMm, drawW);
  const objH = Math.min(scaleFit.drawnHeightMm * pxPerMm, drawH);
  const objX = drawLeftX + (drawW - objW) * 0.35;
  const objY = drawTopY + (drawH - tbH * 0.55 - objH) * 0.48;

  return (
    <div className="space-y-6">
      {/* PANEL A: FORMATOS, MÁRGENES, COORDENADAS, RÓTULO Y ESCALAS */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <span className="inline-block rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-800">
              IRAM 4504:2006 / 1990 · IRAM 4505:2002 · IRAM 4508:2008
            </span>
            <h4 className="mt-1.5 font-display text-base font-bold text-slate-900">
              Simulador Normativo de Lámina, Grilla de Coordenadas, Rótulo (175 × 51 mm) y Escala Óptima
            </h4>
            <p className="mt-0.5 text-xs text-slate-600">
              Configurá el formato normalizado (serie A o alargado), márgenes de archivo (25 mm), grilla omitiendo CH/I/LL/Ñ/O, plegado modular a A4 y verificá el encaje de piezas o cubiertas solares.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls Left */}
          <div className="space-y-4 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="iram-format-select"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Formato IRAM 4504
                </label>
                <select
                  id="iram-format-select"
                  aria-label="Seleccionar formato de lámina IRAM 4504"
                  value={format}
                  onChange={(e) =>
                    handleSelectFormat(e.target.value as SheetFormatId)
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-900"
                >
                  {(Object.keys(IRAM_4504_FORMATS) as SheetFormatId[]).map(
                    (fmt) => (
                      <option key={fmt} value={fmt}>
                        {IRAM_4504_FORMATS[fmt].label}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label
                  htmlFor="iram-edition-select"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Criterio de edición
                </label>
                <select
                  id="iram-edition-select"
                  aria-label="Seleccionar edición de norma IRAM 4504"
                  value={edition}
                  onChange={(e) =>
                    setEdition(e.target.value as Iram4504Edition)
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-900"
                >
                  <option value="2006">Ed. XXXI — IRAM 4504:2006</option>
                  <option value="1990">Ed. XXVII — IRAM 4504:1990</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  setOrientation((prev) =>
                    prev === 'landscape' ? 'portrait' : 'landscape'
                  )
                }
                className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
              >
                Orientación: {orientation === 'landscape' ? 'Apaisada' : 'Vertical'}
              </button>
              <button
                type="button"
                onClick={() =>
                  setTitleBlockKind((k) =>
                    k === 'mecanica' ? 'construcciones' : 'mecanica'
                  )
                }
                className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
              >
                Rótulo 4508: {titleBlockKind === 'mecanica' ? 'Mecánica' : 'Construcciones'}
              </button>
            </div>

            <div className="flex flex-wrap gap-3 text-xs text-slate-700">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={withFilingMargin}
                  onChange={(e) => setWithFilingMargin(e.target.checked)}
                />
                <span>Margen archivo 25 mm</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeCoordGrid}
                  onChange={(e) => setIncludeCoordGrid(e.target.checked)}
                />
                <span>Grilla 50×5 mm</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showFoldLines}
                  onChange={(e) => setShowFoldLines(e.target.checked)}
                />
                <span>Líneas plegado A4</span>
              </label>
            </div>

            {/* Object Scale Fit Controls */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">
                  Cálculo de Escala IRAM 4505:2002
                </span>
                <label className="inline-flex items-center gap-1.5 text-[11px] text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferStdMech}
                    onChange={(e) => setPreferStdMech(e.target.checked)}
                  />
                  Solo escalas preferentes
                </label>
              </div>

              <div>
                <label
                  htmlFor="object-preset-select"
                  className="block text-[11px] font-semibold text-slate-600"
                >
                  Caso técnico a representar
                </label>
                <select
                  id="object-preset-select"
                  aria-label="Seleccionar objeto o plano a escalar"
                  value={presetId}
                  onChange={(e) => handleSelectPreset(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900"
                >
                  {OBJECT_PRESETS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between text-[11px] text-slate-600">
                    <span>Ancho real</span>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {realWidthMm.toLocaleString('es-AR')} mm
                    </span>
                  </div>
                  <input
                    type="range"
                    aria-label="Ancho real del objeto en milímetros"
                    min={50}
                    max={40000}
                    step={50}
                    value={realWidthMm}
                    onChange={(e) => setRealWidthMm(Number(e.target.value))}
                    className="mt-1 w-full accent-sky-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[11px] text-slate-600">
                    <span>Alto/Fondo real</span>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {realHeightMm.toLocaleString('es-AR')} mm
                    </span>
                  </div>
                  <input
                    type="range"
                    aria-label="Alto o profundidad real del objeto en milímetros"
                    min={50}
                    max={30000}
                    step={50}
                    value={realHeightMm}
                    onChange={(e) => setRealHeightMm(Number(e.target.value))}
                    className="mt-1 w-full accent-sky-600"
                  />
                </div>
              </div>
            </div>

            {/* Key Readouts */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <p className="text-[11px] text-slate-500">Escala recomendada</p>
                <p className="font-mono text-base font-bold text-sky-700 tabular-nums">
                  {scaleFit.recommendedScale.label}
                </p>
                <p className="text-[10.5px] text-slate-500">
                  {scaleFit.recommendedScale.category}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <p className="text-[11px] text-slate-500">Trazo en papel</p>
                <p className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                  {scaleFit.drawnWidthMm.toFixed(0)} × {scaleFit.drawnHeightMm.toFixed(0)} mm
                </p>
                <p className="text-[10.5px] text-slate-500 tabular-nums">
                  Útil: {sheet.drawingWidthMm}×{sheet.drawingHeightMm} mm
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <p className="text-[11px] text-slate-500">Plegado a A4</p>
                <p className="font-mono text-sm font-bold text-emerald-700 tabular-nums">
                  {sheet.folding.verticalPanels} × {sheet.folding.horizontalRows} paños
                </p>
                <p className="text-[10.5px] text-slate-500 tabular-nums">
                  25 + 185 = 210 mm
                </p>
              </div>
            </div>
          </div>

          {/* Right SVG Viewport */}
          <div className="space-y-3 lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <svg
                viewBox="0 0 600 400"
                className="w-full h-auto rounded-lg bg-white border border-slate-200"
                role="img"
                aria-label="Plano esquemático de lámina normalizada IRAM 4504 con grilla, rótulo IRAM 4508 y proyección escalada"
              >
                {/* Trimmed sheet outer boundary */}
                <rect
                  x={paperX}
                  y={paperY}
                  width={paperW}
                  height={paperH}
                  fill="#FFFFFF"
                  stroke="#94A3B8"
                  strokeWidth="1.2"
                />

                {/* Left binding strip highlight */}
                {withFilingMargin && (
                  <rect
                    x={paperX}
                    y={paperY}
                    width={sheet.marginsMm.left * pxPerMm}
                    height={paperH}
                    fill="#F1F5F9"
                  />
                )}

                {/* Outer frame + Coordinate grid */}
                <rect
                  x={frameLeftX}
                  y={frameTopY}
                  width={frameW}
                  height={frameH}
                  fill="none"
                  stroke="#0F172A"
                  strokeWidth="1"
                />

                {includeCoordGrid && (
                  <g fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#475569">
                    {sheet.coordColumns.map((col, idx) => {
                      const stepW = frameW / sheet.coordColumns.length;
                      const cx = frameLeftX + idx * stepW;
                      return (
                        <g key={`c-${col}`}>
                          <line
                            x1={cx}
                            y1={frameTopY}
                            x2={cx}
                            y2={drawTopY}
                            stroke="#64748B"
                            strokeWidth="0.7"
                          />
                          <line
                            x1={cx}
                            y1={drawTopY + drawH}
                            x2={cx}
                            y2={frameTopY + frameH}
                            stroke="#64748B"
                            strokeWidth="0.7"
                          />
                          {stepW > 12 && (
                            <text
                              x={cx + stepW / 2}
                              y={drawTopY - 2}
                              textAnchor="middle"
                            >
                              {col}
                            </text>
                          )}
                        </g>
                      );
                    })}
                    {sheet.coordRows.map((row, idx) => {
                      const stepH = frameH / sheet.coordRows.length;
                      const ry = frameTopY + idx * stepH;
                      return (
                        <g key={`r-${row}-${idx}`}>
                          <line
                            x1={frameLeftX}
                            y1={ry}
                            x2={drawLeftX}
                            y2={ry}
                            stroke="#64748B"
                            strokeWidth="0.7"
                          />
                          <line
                            x1={drawLeftX + drawW}
                            y1={ry}
                            x2={frameLeftX + frameW}
                            y2={ry}
                            stroke="#64748B"
                            strokeWidth="0.7"
                          />
                          {stepH > 12 && (
                            <text
                              x={(frameLeftX + drawLeftX) / 2}
                              y={ry + stepH / 2 + 3}
                              textAnchor="middle"
                            >
                              {row}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </g>
                )}

                {/* Drawing thick inner border 0.7 mm */}
                <rect
                  x={drawLeftX}
                  y={drawTopY}
                  width={drawW}
                  height={drawH}
                  fill="none"
                  stroke="#0F172A"
                  strokeWidth="2"
                />

                {/* Folding guides (25 + 185 mm modular folds) */}
                {showFoldLines && sheet.folding.requiresFolding && (
                  <g stroke="#D97706" strokeWidth="1" strokeDasharray="5 3">
                    {Array.from(
                      { length: sheet.folding.verticalPanels - 1 },
                      (_, i) => {
                        const foldMm = 210 + i * 190;
                        if (foldMm >= sheet.widthMm) return null;
                        const fx = paperX + foldMm * pxPerMm;
                        return (
                          <line
                            key={`vf-${i}`}
                            x1={fx}
                            y1={paperY - 6}
                            x2={fx}
                            y2={paperY + paperH + 6}
                          />
                        );
                      }
                    )}
                    {sheet.heightMm > 297 && (
                      <line
                        x1={paperX - 6}
                        y1={paperY + (sheet.heightMm - 297) * pxPerMm}
                        x2={paperX + paperW + 6}
                        y2={paperY + (sheet.heightMm - 297) * pxPerMm}
                      />
                    )}
                  </g>
                )}

                {/* Scaled Object Footprint */}
                <g>
                  <rect
                    x={objX}
                    y={objY}
                    width={objW}
                    height={objH}
                    fill="#E0F2FE"
                    stroke="#0284C7"
                    strokeWidth="1.8"
                  />
                  <line
                    x1={objX}
                    y1={objY + objH / 2}
                    x2={objX + objW}
                    y2={objY + objH / 2}
                    stroke="#0369A1"
                    strokeWidth="0.9"
                    strokeDasharray="10 3 2 3"
                  />
                  <line
                    x1={objX + objW / 2}
                    y1={objY}
                    x2={objX + objW / 2}
                    y2={objY + objH}
                    stroke="#0369A1"
                    strokeWidth="0.9"
                    strokeDasharray="10 3 2 3"
                  />
                  <text
                    x={objX + objW / 2}
                    y={objY + objH / 2 - 4}
                    textAnchor="middle"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#0C4A6E"
                  >
                    {scaleFit.drawnWidthMm.toFixed(0)} × {scaleFit.drawnHeightMm.toFixed(0)} mm ({scaleFit.recommendedScale.label})
                  </text>
                </g>

                {/* Comparison Scale 50 mm on bottom edge */}
                <g>
                  <rect
                    x={drawLeftX + 12}
                    y={drawTopY + drawH - 9}
                    width={Math.min(50 * pxPerMm, drawW * 0.25)}
                    height={5}
                    fill="#FFFFFF"
                    stroke="#0F172A"
                    strokeWidth="0.9"
                  />
                  <text
                    x={drawLeftX + 12}
                    y={drawTopY + drawH - 12}
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="7"
                    fill="#475569"
                  >
                    Escala comp. 50 mm
                  </text>
                </g>

                {/* Title Block IRAM 4508 (175 x 51 mm) */}
                <g>
                  <rect
                    x={tbX}
                    y={tbY}
                    width={tbW}
                    height={tbH}
                    fill="#F8FAFC"
                    stroke="#0F172A"
                    strokeWidth="1.6"
                  />
                  <line
                    x1={tbX}
                    y1={tbY + tbH * 0.45}
                    x2={tbX + tbW}
                    y2={tbY + tbH * 0.45}
                    stroke="#334155"
                    strokeWidth="0.9"
                  />
                  <line
                    x1={tbX + tbW * 0.62}
                    y1={tbY}
                    x2={tbX + tbW * 0.62}
                    y2={tbY + tbH}
                    stroke="#334155"
                    strokeWidth="0.9"
                  />
                  <text
                    x={tbX + 5}
                    y={tbY + tbH * 0.28}
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="7.5"
                    fontWeight="700"
                    fill="#0F172A"
                  >
                    IRAM 4508 ({titleBlockKind === 'mecanica' ? 'Mecánica' : 'Construcc.'}) 175×51
                  </text>
                  <text
                    x={tbX + 5}
                    y={tbY + tbH * 0.78}
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="7"
                    fill="#334155"
                  >
                    Esc: {scaleFit.recommendedScale.label} · ISO(E)
                  </text>
                  <text
                    x={tbX + tbW * 0.65}
                    y={tbY + tbH * 0.78}
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="7"
                    fontWeight="700"
                    fill="#0284C7"
                  >
                    {format}
                  </text>
                </g>
              </svg>
            </div>

            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
              <span className="font-bold">Regla clave de lectura y archivo:</span>{' '}
              Las columnas usan dígitos (<span className="font-mono">1..{sheet.coordColumns.length}</span>) y las filas omiten <span className="font-mono font-bold">CH, I, LL, Ñ, O</span> (<span className="font-mono">{sheet.coordRows.join(', ')}</span>). {scaleFit.underlinedOutOfScaleRule}
            </div>
          </div>
        </div>
      </div>

      {/* PANEL B: LÍNEAS IRAM 4502 Y CALIGRAFÍA IRAM 4503 */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="border-b border-slate-200 pb-4">
          <span className="inline-block rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-800">
            IRAM 4502-20 / 21 / 22 / 23 / 24 (2005–2008) · IRAM 4503-0 / 1:2001
          </span>
          <h4 className="mt-1.5 font-display text-base font-bold text-slate-900">
            Parametrizador CAD de Líneas Normalizadas (12d / 24d / 3d) y Proporciones de Caligrafía
          </h4>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* CAD Line Calculator */}
          <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4 lg:col-span-6">
            <h5 className="text-xs font-bold text-slate-900">
              1. Geometría exacta de segmentos CAD (IRAM 4502-21:2006)
            </h5>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="cad-line-type"
                  className="block text-[11px] font-semibold text-slate-600"
                >
                  Tipo de línea ISO / IRAM
                </label>
                <select
                  id="cad-line-type"
                  aria-label="Seleccionar tipo de línea normalizada IRAM 4502"
                  value={cadLineType}
                  onChange={(e) => setCadLineType(e.target.value as CadLineTypeId)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900"
                >
                  {CAD_TYPES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="cad-line-group"
                  className="block text-[11px] font-semibold text-slate-600"
                >
                  Espesor d de la línea (mm)
                </label>
                <select
                  id="cad-line-group"
                  aria-label="Seleccionar espesor de línea en milímetros"
                  value={cadLineWidth}
                  onChange={(e) => setCadLineWidth(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900"
                >
                  {IRAM_LINE_GROUPS.map((g) => (
                    <option key={g.groupMm} value={g.groupMm}>
                      {g.groupMm} mm {g.preferredMechanical ? '(Preferente mec.)' : ''} · fina {g.thinMm}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-slate-600">
                <span>Longitud total del segmento L</span>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  {cadSegmentLen} mm
                </span>
              </div>
              <input
                type="range"
                aria-label="Longitud total del segmento CAD en milímetros"
                min={30}
                max={250}
                step={5}
                value={cadSegmentLen}
                onChange={(e) => setCadSegmentLen(Number(e.target.value))}
                className="mt-1 w-full accent-emerald-600"
              />
            </div>

            {/* Live SVG Preview */}
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <svg
                viewBox="0 0 320 54"
                className="w-full h-14"
                role="img"
                aria-label="Previsualización geométrica del trazo normalizado IRAM 4502-21"
              >
                <line x1="16" y1="8" x2="16" y2="46" stroke="#CBD5E1" strokeWidth="1" />
                <line x1="304" y1="8" x2="304" y2="46" stroke="#CBD5E1" strokeWidth="1" />
                {cadLineType === 'zigzag' ? (
                  <path
                    d="M 16 27 H 128 L 136 16 L 146 38 L 154 27 H 304"
                    fill="none"
                    stroke="#0F172A"
                    strokeWidth={Math.max(1.2, cadLineWidth * 3.5)}
                  />
                ) : (
                  <line
                    x1="16"
                    y1="27"
                    x2="304"
                    y2="27"
                    stroke="#0F172A"
                    strokeWidth={Math.max(1.2, cadLineWidth * 3.5)}
                    strokeDasharray={buildDashArray()}
                    strokeLinecap={cadLineType === '07' ? 'round' : 'butt'}
                  />
                )}
              </svg>
              <p className="mt-1 font-mono text-[11px] text-slate-700">
                {cadGeom.formulaNote}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono">
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="block text-[10px] text-slate-500">Repeticiones n</span>
                <span className="text-sm font-bold text-slate-900 tabular-nums">
                  {cadGeom.repeatCount}
                </span>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="block text-[10px] text-slate-500">Período P</span>
                <span className="text-sm font-bold text-slate-900 tabular-nums">
                  {cadGeom.periodMm.toFixed(2)} mm
                </span>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="block text-[10px] text-slate-500">Luz mín. paralelas</span>
                <span className="text-sm font-bold text-sky-700 tabular-nums">
                  {cadGeom.minParallelSpacingMm.toFixed(2)} mm
                </span>
              </div>
            </div>
          </div>

          {/* Lettering IRAM 4503-0 Calculator */}
          <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4 lg:col-span-6">
            <h5 className="text-xs font-bold text-slate-900">
              2. Caligrafía Técnica y Ejes CAD (IRAM 4503-0:2001)
            </h5>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="letter-type-select"
                  className="block text-[11px] font-semibold text-slate-600"
                >
                  Tipo de letra
                </label>
                <select
                  id="letter-type-select"
                  aria-label="Seleccionar tipo de escritura IRAM 4503"
                  value={letterType}
                  onChange={(e) => setLetterType(e.target.value as LetteringType)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900"
                >
                  <option value="B">Tipo B (h/10 Preferente)</option>
                  <option value="A">Tipo A (h/14 Estrecha)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="letter-height-select"
                  className="block text-[11px] font-semibold text-slate-600"
                >
                  Altura nominal h
                </label>
                <select
                  id="letter-height-select"
                  aria-label="Seleccionar altura nominal de caligrafía en milímetros"
                  value={letterHeight}
                  onChange={(e) =>
                    setLetterHeight(Number(e.target.value) as NominalLetterHeightMm)
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900"
                >
                  {IRAM_4503_HEIGHTS.map((h) => (
                    <option key={h} value={h}>
                      h = {h} mm
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => setInclined75((v) => !v)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
                >
                  Inclinación: {inclined75 ? '75° (Cursiva)' : '90° (Vertical)'}
                </button>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <svg
                viewBox="0 0 320 68"
                className="w-full h-16"
                role="img"
                aria-label="Guía geométrica de altura h, minúscula c1 y espesor de trazo IRAM 4503"
              >
                <line x1="10" y1="12" x2="310" y2="12" stroke="#94A3B8" strokeWidth="0.7" strokeDasharray="3 2" />
                <line
                  x1="10"
                  y1={50 - (letterType === 'B' ? 26.6 : 27.1)}
                  x2="310"
                  y2={50 - (letterType === 'B' ? 26.6 : 27.1)}
                  stroke="#0284C7"
                  strokeWidth="0.8"
                  strokeDasharray="3 2"
                />
                <line x1="10" y1="50" x2="310" y2="50" stroke="#0F172A" strokeWidth="0.9" />
                <line x1="10" y1="61" x2="310" y2="61" stroke="#CBD5E1" strokeWidth="0.7" strokeDasharray="3 2" />
                <text
                  x="26"
                  y="49"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="32"
                  fontWeight={letterType === 'B' ? '600' : '400'}
                  fontStyle={inclined75 ? 'italic' : 'normal'}
                  fill="#0F172A"
                >
                  IRAM 4503-0 Bgq
                </text>
                <text
                  x="276"
                  y="24"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="8.5"
                  fill="#0284C7"
                >
                  c1={lettering.lowercaseHeightMm}
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-[11px] sm:grid-cols-4">
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="block text-[10px] text-slate-500">Trazo d</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {lettering.lineWidthMm} mm
                </span>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="block text-[10px] text-slate-500">Minúscula c1</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {lettering.lowercaseHeightMm} mm
                </span>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="block text-[10px] text-slate-500">Interlínea b1</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {lettering.minLinePitchStdMm} mm
                </span>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="block text-[10px] text-slate-500">Eje CAD h1=h−d</span>
                <span className="font-bold text-sky-700 tabular-nums">
                  {lettering.cadCenterHeightMm} mm
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Equivalence Table A-H <-> 01-15 */}
        <div className="mt-5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h5 className="text-xs font-bold text-slate-900">
              Equivalencia Oficial IRAM 4502:1983 (A–H) ↔ IRAM 4502-20/-24 (01.1–05.1)
            </h5>
            <div className="flex gap-1.5">
              {[
                { id: 'all', label: 'Todas' },
                { id: 'fina', label: 'Finas (1)' },
                { id: 'gruesa', label: 'Gruesas (2)' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setLineFilter(btn.id)}
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                    lineFilter === btn.id
                      ? 'border-sky-600 bg-sky-50 text-sky-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-[11px] font-bold text-slate-700">
                <tr>
                  <th className="px-3 py-2">Código 2008</th>
                  <th className="px-3 py-2">Ant. 1983</th>
                  <th className="px-3 py-2">Grupo</th>
                  <th className="px-3 py-2">Aplicaciones Mecánicas (IRAM 4502-24)</th>
                  <th className="px-3 py-2">Uso Construcciones (4502-23)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {filteredLineTable.map((row) => (
                  <tr key={row.code2005} className="align-top hover:bg-slate-50">
                    <td className="px-3 py-2 font-mono font-bold text-sky-700 whitespace-nowrap">
                      {row.code2005}
                    </td>
                    <td className="px-3 py-2 font-mono text-slate-700 whitespace-nowrap">
                      {row.legacy1983}
                    </td>
                    <td className="px-3 py-2 font-semibold text-slate-800 whitespace-nowrap">
                      {row.widthCategory}
                    </td>
                    <td className="px-3 py-2 text-slate-700">
                      <ul className="list-disc pl-4 space-y-0.5">
                        {row.mechanicalApps.map((app) => (
                          <li key={app}>{app}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-3 py-2 text-slate-600">
                      {row.constructionExample}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
