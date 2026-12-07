import { useMemo, useState } from 'react';
import {
  AxonometricModeId,
  IRAM_4540_AXONOMETRICS,
  calculateConicForeshortening,
} from '../../utils/technicalDrawingEngine';

type ProjectionMethod = 'iso-e' | 'iso-a' | 'arrows' | 'reflected';
type SectionMode = 'corte-completo' | 'seccion-girada' | 'regla-oro';

export function ProjectionSectionTrack() {
  const [projMethod, setProjMethod] = useState<ProjectionMethod>('iso-e');
  const [show450234Details, setShow450234Details] = useState(true);
  const [axonoMode, setAxonoMode] = useState<AxonometricModeId>('isometrica');
  const [conicD, setConicD] = useState<number>(600);
  const [conicDepth, setConicDepth] = useState<number>(300);

  const [sectionMode, setSectionMode] = useState<SectionMode>('regla-oro');
  const [applyGoldenRule, setApplyGoldenRule] = useState<boolean>(true);

  const axono = IRAM_4540_AXONOMETRICS[axonoMode];
  const conic = useMemo(
    () => calculateConicForeshortening(conicD, conicDepth, 120),
    [conicD, conicDepth]
  );

  // Project 3D unit cube corners onto 2D SVG (center 135, 108, edge scale 68 px)
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const projectPt = (x: number, y: number, z: number) => {
    const L = 66;
    const aL = rad(axono.angleLeftDeg);
    const aR = rad(axono.angleRightDeg);
    const sx =
      140 -
      x * L * axono.kx * Math.cos(aL) +
      y * L * axono.ky * Math.cos(aR);
    const sy =
      138 -
      x * L * axono.kx * Math.sin(aL) -
      y * L * axono.ky * Math.sin(aR) -
      z * L * axono.kz;
    return [sx, sy] as const;
  };

  const p000 = projectPt(0, 0, 0);
  const p100 = projectPt(1, 0, 0);
  const p010 = projectPt(0, 1, 0);
  const p110 = projectPt(1, 1, 0);
  const p001 = projectPt(0, 0, 1);
  const p101 = projectPt(1, 0, 1);
  const p011 = projectPt(0, 1, 1);
  const p111 = projectPt(1, 1, 1);

  return (
    <div className="space-y-6">
      {/* PANEL A: PROYECCIÓN ORTOGONAL IRAM 4501-2 & 4502-30/-34 */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <span className="inline-block rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-800">
              IRAM 4501-1/-2:2001 · IRAM 4502-30 / 4502-34:2008
            </span>
            <h4 className="mt-1.5 font-display text-base font-bold text-slate-900">
              Banco de Proyecciones Diédricas: ISO (E), ISO (A), Flechas (§5.3) y Reflejada (§5.4)
            </h4>
          </div>

          <label className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={show450234Details}
              onChange={(e) => setShow450234Details(e.target.checked)}
            />
            Mostrar convenciones 4502-34 (Z 5:1 / G↷30° / 05.1)
          </label>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {[
                {
                  id: 'iso-e' as ProjectionMethod,
                  title: 'ISO (E) — Primer Diedro (Europeo / IRAM)',
                  desc: 'Pieza entre observador y plano: Vista Superior va ABAJO, Vista Izquierda va a la DERECHA.',
                },
                {
                  id: 'iso-a' as ProjectionMethod,
                  title: 'ISO (A) — Tercer Diedro (Americano)',
                  desc: 'Plano entre observador y pieza: Vista Superior va ARRIBA, Vista Izquierda va a la IZQUIERDA.',
                },
                {
                  id: 'arrows' as ProjectionMethod,
                  title: 'Método de las Flechas (IRAM 4501-2 §5.3)',
                  desc: 'Cada vista se rotula con letra mayúscula y se ubica libremente donde haya espacio útil.',
                },
                {
                  id: 'reflected' as ProjectionMethod,
                  title: 'Representación Reflejada (IRAM 4501-2 §5.4)',
                  desc: 'Espejo horizontal debajo de cubierta o techo técnico para leer instalaciones aéreas hacia arriba.',
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setProjMethod(opt.id)}
                  className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                    projMethod === opt.id
                      ? 'border-sky-600 bg-sky-50 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="block text-xs font-bold">{opt.title}</span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-slate-600">
                    {opt.desc}
                  </span>
                </button>
              ))}
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 space-y-1">
              <p className="font-bold text-slate-900">Reglas clave IRAM 4502-30 / 34:2008:</p>
              <p>• Piezas transparentes (cubiertas policarbonato / visores): se dibujan como opacas.</p>
              <p>• Media vista simétrica: dos trazos cortos paralelos 01.1 en cada extremo del eje.</p>
              <p>• Detalles ampliados: contorno fino cerrado rotulado <span className="font-mono font-bold">Z (5:1)</span>.</p>
              <p>• Piezas adyacentes: trazo <span className="font-mono font-bold">05.1</span>, nunca se rayan.</p>
            </div>
          </div>

          {/* Multi-view Interactive Blueprint SVG */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <svg
                viewBox="0 0 560 355"
                className="w-full h-auto rounded-lg bg-white border border-slate-200"
                role="img"
                aria-label="Disposición de vistas ortogonales y símbolo de tronco de cono según método seleccionado"
              >
                {/* Header & Truncated Cone Symbol */}
                <text
                  x="16"
                  y="22"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="10"
                  fontWeight="700"
                  fill="#0F172A"
                >
                  {projMethod === 'iso-e'
                    ? 'DISPOSICIÓN ISO (E) — IRAM 4501-2'
                    : projMethod === 'iso-a'
                    ? 'DISPOSICIÓN ISO (A) — TERCER DIEDRO'
                    : projMethod === 'arrows'
                    ? 'MÉTODO DE LAS FLECHAS (§5.3)'
                    : 'PROYECCIÓN ORTOGONAL REFLEJADA (§5.4)'}
                </text>

                {/* Method Symbol ISO E vs ISO A */}
                {(projMethod === 'iso-e' || projMethod === 'iso-a') && (
                  <g transform="translate(436, 12)">
                    <rect x="0" y="0" width="108" height="36" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
                    {projMethod === 'iso-e' ? (
                      <>
                        {/* Cone first, circles right */}
                        <polygon points="14,12 44,7 44,29 14,24" fill="none" stroke="#0F172A" strokeWidth="1.4" />
                        <circle cx="78" cy="18" r="11" fill="none" stroke="#0F172A" strokeWidth="1.4" />
                        <circle cx="78" cy="18" r="6" fill="none" stroke="#0F172A" strokeWidth="1.2" />
                        <line x1="8" y1="18" x2="96" y2="18" stroke="#0284C7" strokeWidth="0.9" strokeDasharray="6 2 1.5 2" />
                      </>
                    ) : (
                      <>
                        {/* Circles first, cone right */}
                        <circle cx="28" cy="18" r="11" fill="none" stroke="#0F172A" strokeWidth="1.4" />
                        <circle cx="28" cy="18" r="6" fill="none" stroke="#0F172A" strokeWidth="1.2" />
                        <polygon points="62,12 92,7 92,29 62,24" fill="none" stroke="#0F172A" strokeWidth="1.4" />
                        <line x1="10" y1="18" x2="98" y2="18" stroke="#0284C7" strokeWidth="0.9" strokeDasharray="6 2 1.5 2" />
                      </>
                    )}
                  </g>
                )}

                {/* Front View (Always Center Anchor) */}
                {(() => {
                  const fx = projMethod === 'iso-a' ? 210 : 120;
                  const fy = projMethod === 'iso-a' ? 148 : 75;
                  const topY = projMethod === 'iso-a' ? 52 : 208;
                  const sideX = projMethod === 'iso-a' ? 92 : 282;

                  return (
                    <g>
                      {/* Vista Frontal / Anterior */}
                      <path
                        d={`M ${fx} ${fy} h 34 v 52 h 74 v 32 H ${fx} Z`}
                        fill="#EFF6FF"
                        stroke="#0F172A"
                        strokeWidth="1.8"
                      />
                      <circle cx={fx + 76} cy={fy + 68} r="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.4" />
                      <line x1={fx + 64} y1={fy + 68} x2={fx + 88} y2={fy + 68} stroke="#0284C7" strokeWidth="0.8" strokeDasharray="5 2 1.5 2" />
                      <text x={fx + 54} y={fy - 8} textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="700" fill="#0F172A">
                        VISTA PRINCIPAL (A)
                      </text>

                      {/* Arrows mode shows directional arrow A & B */}
                      {projMethod === 'arrows' && (
                        <g>
                          <line x1={fx - 34} y1={fy + 42} x2={fx - 8} y2={fy + 42} stroke="#DC2626" strokeWidth="1.6" />
                          <polygon points={`${fx - 8},${fy + 38} ${fx - 1},${fy + 42} ${fx - 8},${fy + 46}`} fill="#DC2626" />
                          <text x={fx - 44} y={fy + 46} fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="700" fill="#DC2626">
                            B
                          </text>
                        </g>
                      )}

                      {/* Vista Superior / Reflejada */}
                      <g>
                        <rect
                          x={projMethod === 'arrows' ? 278 : fx}
                          y={projMethod === 'arrows' ? 208 : topY}
                          width="108"
                          height="56"
                          fill={projMethod === 'reflected' ? '#ECFDF5' : '#F8FAFC'}
                          stroke={projMethod === 'reflected' ? '#059669' : '#0F172A'}
                          strokeWidth="1.6"
                        />
                        <line
                          x1={(projMethod === 'arrows' ? 278 : fx) + 34}
                          y1={projMethod === 'arrows' ? 208 : topY}
                          x2={(projMethod === 'arrows' ? 278 : fx) + 34}
                          y2={(projMethod === 'arrows' ? 208 : topY) + 56}
                          stroke="#0F172A"
                          strokeWidth="1.4"
                        />
                        <circle
                          cx={(projMethod === 'arrows' ? 278 : fx) + 76}
                          cy={(projMethod === 'arrows' ? 208 : topY) + 28}
                          r="7"
                          fill="none"
                          stroke="#0F172A"
                          strokeWidth="1.2"
                          strokeDasharray={projMethod === 'reflected' ? 'none' : '4 2'}
                        />
                        <text
                          x={(projMethod === 'arrows' ? 278 : fx) + 54}
                          y={(projMethod === 'arrows' ? 208 : topY) + 69}
                          textAnchor="middle"
                          fontFamily="IBM Plex Mono, monospace"
                          fontSize="8.5"
                          fill={projMethod === 'reflected' ? '#059669' : '#475569'}
                        >
                          {projMethod === 'reflected'
                            ? 'REFLEJADA HACIA TECHO (§5.4)'
                            : projMethod === 'iso-a'
                            ? 'SUPERIOR (ARRIBA en ISO A)'
                            : 'SUPERIOR (ABAJO en ISO E)'}
                        </text>
                      </g>

                      {/* Vista Lateral */}
                      <g>
                        <rect
                          x={projMethod === 'arrows' ? 336 : sideX}
                          y={projMethod === 'arrows' ? 75 : fy}
                          width="56"
                          height="84"
                          fill="#F8FAFC"
                          stroke="#0F172A"
                          strokeWidth="1.6"
                        />
                        <line
                          x1={projMethod === 'arrows' ? 336 : sideX}
                          y1={fy + 52}
                          x2={(projMethod === 'arrows' ? 336 : sideX) + 56}
                          y2={fy + 52}
                          stroke="#0F172A"
                          strokeWidth="1.4"
                        />
                        <text
                          x={(projMethod === 'arrows' ? 336 : sideX) + 28}
                          y={fy + 98}
                          textAnchor="middle"
                          fontFamily="IBM Plex Mono, monospace"
                          fontSize="8.5"
                          fill="#475569"
                        >
                          {projMethod === 'arrows'
                            ? 'VISTA B (Libre)'
                            : projMethod === 'iso-a'
                            ? 'LAT. IZQ (A LA IZQ.)'
                            : 'LAT. IZQ (A LA DER.)'}
                        </text>
                      </g>

                      {/* Optional IRAM 4502-34 annotations positioned cleanly on right column */}
                      {show450234Details && (
                        <g transform="translate(414, 210)">
                          <rect x="0" y="0" width="130" height="120" rx="6" fill="#FFFBEB" stroke="#F59E0B" />
                          <text x="10" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="700" fill="#92400E">
                            Z (5:1) · G ↷ 30°
                          </text>
                          <line x1="14" y1="54" x2="116" y2="54" stroke="#0284C7" strokeWidth="1" strokeDasharray="8 2 1.5 2" />
                          <path d="M 32 54 A 30 30 0 0 1 98 54" fill="none" stroke="#0F172A" strokeWidth="1.4" />
                          <line x1="30" y1="48" x2="30" y2="60" stroke="#0F172A" strokeWidth="1" />
                          <line x1="34" y1="48" x2="34" y2="60" stroke="#0F172A" strokeWidth="1" />
                          <line x1="96" y1="48" x2="96" y2="60" stroke="#0F172A" strokeWidth="1" />
                          <line x1="100" y1="48" x2="100" y2="60" stroke="#0F172A" strokeWidth="1" />
                          <text x="10" y="76" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#78350F">
                            Media vista simétrica
                          </text>
                          <rect x="14" y="88" width="44" height="20" fill="none" stroke="#0F172A" strokeWidth="1" strokeDasharray="7 2 1.5 2 1.5 2" />
                          <text x="64" y="101" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#78350F">
                            Adyac. 05.1
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })()}
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* PANEL B: AXONOMETRÍA IRAM 4540-1 Y PERSPECTIVA CÓNICA 4540-2 */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="border-b border-slate-200 pb-4">
          <span className="inline-block rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-800">
            IRAM 4540-1 (Axonométrica) · IRAM 4540-2:1997 (Cónica)
          </span>
          <h4 className="mt-1.5 font-display text-base font-bold text-slate-900">
            Proyecciones Axonométricas (Factores de Reducción) y Escorzo Cónico B₁P₁·d/D
          </h4>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Axonometry interactive cube */}
          <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4 lg:col-span-6">
            <label
              htmlFor="axono-mode-select"
              className="block text-xs font-bold text-slate-900"
            >
              1. Tipo de proyección axonométrica (IRAM 4540-1)
            </label>
            <select
              id="axono-mode-select"
              aria-label="Seleccionar tipo de proyección axonométrica IRAM 4540-1"
              value={axonoMode}
              onChange={(e) => setAxonoMode(e.target.value as AxonometricModeId)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-900"
            >
              {Object.values(IRAM_4540_AXONOMETRICS).map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>

            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <svg
                viewBox="0 0 280 180"
                className="w-full h-44"
                role="img"
                aria-label="Cubo unitario en proyección axonométrica según ángulos y factores IRAM 4540-1"
              >
                {/* Hidden edges */}
                <line x1={p000[0]} y1={p000[1]} x2={p100[0]} y2={p100[1]} stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 2" />
                <line x1={p000[0]} y1={p000[1]} x2={p010[0]} y2={p010[1]} stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 2" />
                <line x1={p000[0]} y1={p000[1]} x2={p001[0]} y2={p001[1]} stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 2" />

                {/* Faces */}
                <polygon
                  points={`${p001[0]},${p001[1]} ${p101[0]},${p101[1]} ${p111[0]},${p111[1]} ${p011[0]},${p011[1]}`}
                  fill="#E0F2FE"
                  stroke="#0284C7"
                  strokeWidth="1.5"
                />
                <polygon
                  points={`${p100[0]},${p100[1]} ${p110[0]},${p110[1]} ${p111[0]},${p111[1]} ${p101[0]},${p101[1]}`}
                  fill="#BAE6FD"
                  stroke="#0284C7"
                  strokeWidth="1.5"
                />
                <polygon
                  points={`${p010[0]},${p010[1]} ${p110[0]},${p110[1]} ${p111[0]},${p111[1]} ${p011[0]},${p011[1]}`}
                  fill="#F0F9FF"
                  stroke="#0284C7"
                  strokeWidth="1.5"
                />
                <text x="12" y="18" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="700" fill="#0F172A">
                  Ángulos: {axono.angleLeftDeg}° / {axono.angleRightDeg}°
                </text>
                <text x="12" y="32" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#0369A1">
                  Escalas X/Y/Z: {axono.kx} : {axono.ky} : {axono.kz}
                </text>
              </svg>
            </div>

            <p className="text-xs leading-relaxed text-slate-700">{axono.note}</p>
          </div>

          {/* Conic Perspective Foreshortening */}
          <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4 lg:col-span-6">
            <h5 className="text-xs font-bold text-slate-900">
              2. Perspectiva Cónica (IRAM 4540-2:1997) — Línea de Horizonte y Fuga
            </h5>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-[11px] text-slate-600">
                  <span>Distancia observador D</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {conicD} mm
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Distancia del punto de vista P al plano de cuadro C"
                  min={200}
                  max={1200}
                  step={50}
                  value={conicD}
                  onChange={(e) => setConicD(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-[11px] text-slate-600">
                  <span>Profundidad tras cuadro d</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {conicDepth} mm
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Profundidad del objeto detrás del plano de cuadro"
                  min={0}
                  max={1200}
                  step={50}
                  value={conicDepth}
                  onChange={(e) => setConicDepth(Number(e.target.value))}
                  className="mt-1 w-full accent-sky-600"
                />
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <svg
                viewBox="0 0 280 140"
                className="w-full h-36"
                role="img"
                aria-label="Diagrama de perspectiva cónica con línea de horizonte LH, puntos de fuga F1 y F2 y convergencia"
              >
                {/* LH Horizon line */}
                <line x1="10" y1="36" x2="270" y2="36" stroke="#D97706" strokeWidth="1" strokeDasharray="5 3" />
                <circle cx="32" cy="36" r="3" fill="#D97706" />
                <circle cx="248" cy="36" r="3" fill="#D97706" />
                <text x="16" y="28" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#B45309">
                  F1 (LH)
                </text>
                <text x="234" y="28" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#B45309">
                  F2 (LH)
                </text>

                {/* Front vertical corner edge (true 120 scaled to 72px) */}
                <line x1="138" y1="48" x2="138" y2="120" stroke="#0F172A" strokeWidth="2.4" />
                {/* Rays to F1 & F2 */}
                <line x1="138" y1="48" x2="32" y2="36" stroke="#94A3B8" strokeWidth="0.9" />
                <line x1="138" y1="120" x2="32" y2="36" stroke="#94A3B8" strokeWidth="0.9" />
                <line x1="138" y1="48" x2="248" y2="36" stroke="#94A3B8" strokeWidth="0.9" />
                <line x1="138" y1="120" x2="248" y2="36" stroke="#94A3B8" strokeWidth="0.9" />

                {/* Recessed back corner scaled by reductionFactor */}
                {(() => {
                  const t = 1 - conic.reductionFactor * 0.65;
                  const backX = 138 + (248 - 138) * Math.min(0.7, t);
                  const topY = 48 + (36 - 48) * Math.min(0.7, t);
                  const botY = 120 + (36 - 120) * Math.min(0.7, t);
                  return (
                    <g>
                      <line x1={backX} y1={topY} x2={backX} y2={botY} stroke="#0284C7" strokeWidth="2.2" />
                      <polygon
                        points={`138,48 ${backX},${topY} ${backX},${botY} 138,120`}
                        fill="#0284C7"
                        fillOpacity="0.16"
                      />
                    </g>
                  );
                })()}
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              <div className="rounded border border-slate-200 bg-white p-2.5">
                <span className="block text-[10px] text-slate-500">Factor de escorzo k</span>
                <span className="font-bold text-sky-700 tabular-nums">
                  {(conic.reductionFactor * 100).toFixed(1)}%
                </span>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2.5">
                <span className="block text-[10px] text-slate-500">Arista real 120 mm →</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {conic.projectedLength.toFixed(1)} mm en C
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PANEL C: CORTES, REGLA DE ORO (4502-40/44) Y RAYADO 4502-50 VS 4509 */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <span className="inline-block rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-800">
              IRAM 4502-40:2006 · 4502-44:2008 · 4502-50:2006 (Reemplazan 4507 y 4509)
            </span>
            <h4 className="mt-1.5 font-display text-base font-bold text-slate-900">
              Inspector de Cortes, Secciones, Regla de Oro (§4) y Convenciones de Rayado Moderno
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'regla-oro' as SectionMode, label: 'Regla de Oro (§4)' },
              { id: 'corte-completo' as SectionMode, label: 'Corte vs Sección' },
              { id: 'seccion-girada' as SectionMode, label: 'Sección Girada (01.1.6)' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSectionMode(m.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  sectionMode === m.id
                    ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-3">
            {sectionMode === 'regla-oro' && (
              <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                <span className="text-xs font-semibold text-slate-800">
                  Evaluar cumplimiento de IRAM 4502-44 §4 sobre eje/bulón/nervio:
                </span>
                <button
                  type="button"
                  onClick={() => setApplyGoldenRule((v) => !v)}
                  className={`rounded-md px-3 py-1 text-xs font-bold cursor-pointer ${
                    applyGoldenRule
                      ? 'bg-emerald-600 text-white'
                      : 'bg-red-600 text-white'
                  }`}
                >
                  {applyGoldenRule ? 'Regla aplicada (Correcto)' : 'Simular error (Rayado indebido)'}
                </button>
              </div>
            )}

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <svg
                viewBox="0 0 460 190"
                className="w-full h-auto rounded-lg bg-white border border-slate-200"
                role="img"
                aria-label="Comparación gráfica de corte, sección y regla de oro IRAM 4502-44"
              >
                <defs>
                  <pattern id="hatch45" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                    <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" strokeWidth="1" />
                  </pattern>
                  <pattern id="hatchOpposite" width="8" height="8" patternTransform="rotate(-45 0 0)" patternUnits="userSpaceOnUse">
                    <line x1="0" y1="0" x2="0" y2="8" stroke="#0284C7" strokeWidth="1" />
                  </pattern>
                </defs>

                {sectionMode === 'regla-oro' && (
                  <g>
                    <text x="16" y="20" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#0F172A">
                      CORTE LONGITUDINAL A-A DE SOPORTE CON NERVIO Y BULÓN PASANTE
                    </text>
                    {/* Housing / flange cut (hatched) */}
                    <polygon points="50,45 310,45 310,145 50,145" fill="url(#hatch45)" stroke="#0F172A" strokeWidth="1.8" />
                    {/* Longitudinal gusset rib (unhatched when correct) */}
                    <polygon
                      points="90,45 230,45 230,105 90,65"
                      fill={applyGoldenRule ? '#FFFFFF' : 'url(#hatch45)'}
                      stroke={applyGoldenRule ? '#059669' : '#DC2626'}
                      strokeWidth="1.8"
                    />
                    <text x="145" y="62" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="700" fill={applyGoldenRule ? '#059669' : '#DC2626'}>
                      NERVIO LONGITUDINAL
                    </text>
                    {/* Shaft / bolt passing vertically */}
                    <rect
                      x="256"
                      y="30"
                      width="28"
                      height="135"
                      fill={applyGoldenRule ? '#F8FAFC' : 'url(#hatchOpposite)'}
                      stroke={applyGoldenRule ? '#059669' : '#DC2626'}
                      strokeWidth="1.8"
                    />
                    <rect x="248" y="30" width="44" height="15" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.5" />
                    <line x1="270" y1="22" x2="270" y2="174" stroke="#0284C7" strokeWidth="0.9" strokeDasharray="8 2 1.5 2" />
                    <text x="328" y="88" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="700" fill={applyGoldenRule ? '#059669' : '#DC2626'}>
                      {applyGoldenRule
                        ? 'BULÓN / EJE SIN RAYAR ✓'
                        : 'ERROR: RAYADO INDEBIDO ✗'}
                    </text>
                    <text x="328" y="106" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#475569">
                      {applyGoldenRule
                        ? 'IRAM 4502-44 §4: se'
                        : 'Simula corte de cuerpo'}
                    </text>
                    <text x="328" y="118" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#475569">
                      {applyGoldenRule
                        ? 'representan en vista.'
                        : 'hueco o soldado.'}
                    </text>
                  </g>
                )}

                {sectionMode === 'corte-completo' && (
                  <g>
                    <text x="16" y="20" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#0F172A">
                      DIFERENCIA ESTRICTA: CORTE (MUESTRA FONDO) VS SECCIÓN (SOLO PLANO)
                    </text>
                    {/* Corte */}
                    <g transform="translate(24, 38)">
                      <text x="0" y="0" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="700" fill="#0284C7">
                        CORTE A-A (IRAM 4502-40 §3.4)
                      </text>
                      <rect x="10" y="14" width="150" height="90" fill="url(#hatch45)" stroke="#0F172A" strokeWidth="1.8" />
                      <rect x="46" y="14" width="78" height="90" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.6" />
                      {/* Background boss edge visible behind cutting plane */}
                      <circle cx="85" cy="59" r="18" fill="none" stroke="#0F172A" strokeWidth="1.4" />
                      <text x="85" y="124" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#334155">
                        Incluye aristas visibles detrás del plano
                      </text>
                    </g>
                    {/* Sección */}
                    <g transform="translate(246, 38)">
                      <text x="0" y="0" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="700" fill="#059669">
                        SECCIÓN A-A (IRAM 4502-40 §3.3)
                      </text>
                      <rect x="10" y="14" width="36" height="90" fill="url(#hatch45)" stroke="#0F172A" strokeWidth="1.8" />
                      <rect x="124" y="14" width="36" height="90" fill="url(#hatch45)" stroke="#0F172A" strokeWidth="1.8" />
                      <text x="85" y="124" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#334155">
                        Solo superficie cortada (sin fondo)
                      </text>
                    </g>
                  </g>
                )}

                {sectionMode === 'seccion-girada' && (
                  <g>
                    <text x="16" y="20" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="700" fill="#0F172A">
                      SECCIÓN GIRADA EN LA VISTA (01.1.6) Y PIEZAS CONTIGUAS (4502-50)
                    </text>
                    {/* Long beam with rotated I-section */}
                    <rect x="30" y="54" width="220" height="54" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.8" />
                    <line x1="20" y1="81" x2="260" y2="81" stroke="#0284C7" strokeWidth="0.9" strokeDasharray="8 2 1.5 2" />
                    <path
                      d="M 118 58 H 162 V 66 H 145 V 96 H 162 V 104 H 118 V 96 H 135 V 66 H 118 Z"
                      fill="url(#hatch45)"
                      stroke="#0F172A"
                      strokeWidth="1"
                    />
                    <text x="140" y="130" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#334155">
                      Contorno fino 01.1.6 sin flechas ni letras
                    </text>
                    {/* Adjacent thin solid plates */}
                    <g transform="translate(295, 50)">
                      <rect x="0" y="0" width="120" height="12" fill="#0F172A" />
                      <rect x="0" y="18" width="120" height="12" fill="#0F172A" />
                      <text x="60" y="52" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#334155">
                        Secciones delgadas (4502-50):
                      </text>
                      <text x="60" y="64" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#059669">
                        relleno negro + luz ≥ 0,7 mm
                      </text>
                    </g>
                  </g>
                )}
              </svg>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-2">
              <p className="font-bold text-slate-900">
                Cambio Histórico: IRAM 4502-50:2006 vs IRAM 4509:1971
              </p>
              <p className="text-slate-700 leading-relaxed">
                En 1971 (Ed. XXVII), <span className="font-mono font-semibold">IRAM 4509</span> imponía rayados distintos por material (acero 45°, cobre trazos, madera veteada, vidrio trazos cortos). La norma moderna <span className="font-mono font-semibold">IRAM 4502-50:2006</span> unifica 6 métodos universales:
              </p>
              <ul className="list-disc pl-4 space-y-1 text-slate-700">
                <li><strong>Rayado (01.1.5):</strong> siempre a 45° respecto a ejes; variar ángulo o paso solo entre piezas vecinas.</li>
                <li><strong>Interrupción de rayado:</strong> obligatorio interrumpir líneas para alojar cifras de cota o textos.</li>
                <li><strong>Áreas extensas:</strong> rayar únicamente franja perimetral interior del contorno.</li>
                <li><strong>Secciones delgadas:</strong> relleno negro continuo dejando luz mínima ≥ 0,7 mm entre piezas unidas.</li>
                <li><strong>Materiales específicos:</strong> solo con cuadro de leyenda en el mismo plano.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
