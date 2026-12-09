import { useMemo, useState } from 'react';
import { simulateBessDispatch } from '../../utils/energyPhysics';
import { EditorialImage } from '../EditorialImage';

export function BessCentralLab() {
  const [bessCapacityMwh, setBessCapacityMwh] = useState(40);
  const [demandScale, setDemandScale] = useState(1.0);
  const [cloudDip, setCloudDip] = useState(false);
  const [selectedHour, setSelectedHour] = useState(13);

  const [prAnswer, setPrAnswer] = useState('');
  const [prDecision, setPrDecision] = useState<'ok' | 'intervene' | ''>('');
  const [prChecked, setPrChecked] = useState<null | boolean>(null);

  const sim = useMemo(
    () => simulateBessDispatch(bessCapacityMwh, demandScale, cloudDip),
    [bessCapacityMwh, demandScale, cloudDip]
  );

  const activeHourData = sim.hourly[selectedHour] ?? sim.hourly[12];
  const maxMw = 50;

  const handleCheckPr = () => {
    const val = parseFloat(prAnswer.replace(',', '.'));
    const ok = !Number.isNaN(val) && Math.abs(val - 74) <= 0.5 && prDecision === 'intervene';
    setPrChecked(ok);
  };

  return (
    <div className="space-y-5">
      {/* Contextual Visual Banner for Lab 7 */}
      <div className="overflow-hidden rounded-xl border border-stone-200 bg-[#FAFAF8]">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
          <div className="p-4 sm:p-5 lg:col-span-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold text-emerald-700">
                Materia 3.04 · Operación de centrales renovables e inmótica
              </p>
              <h3 className="mt-0.5 font-display text-base font-bold text-stone-900">
                Central Solar 45 MW (Modelo Caucete) + Almacenamiento BESS en Contenedores LFP
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                Simulá el despacho SCADA de 24 horas bajo restricción de subestación (32 MW): almacená excedentes del mediodía para cubrir el pico nocturno (19–22 h) y resolvé el diagnóstico O&amp;M de Performance Ratio.
              </p>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-stone-600 font-mono tabular-nums">
              <span>● Subestación: 32 MW máx.</span>
              <span aria-hidden="true">·</span>
              <span>● Umbral crítico O&amp;M: PR &lt; 75%</span>
            </div>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-stone-200">
            <EditorialImage
              asset="bess-substation"
              alt="Bancos modulares de baterías BESS y subestación eléctrica junto a seguidores solares"
              kicker="Despacho FV + BESS"
              className="h-40 lg:h-full w-full"
            />
          </div>
        </div>
      </div>

      {/* Two-Zone Sandbox */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: 24h SCADA Dispatch Chart */}
        <div className="lg:col-span-7 rounded-xl border border-stone-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
            <div>
              <h4 className="font-display text-base font-bold text-stone-900">
                Despacho SCADA 24 h: Generación, Red y Estado BESS
              </h4>
              <p className="text-xs text-stone-500">
                Pasá el cursor o tocá cualquier barra horaria para inspeccionar el despacho
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
              ● PR efectivo: {sim.performanceRatioPct}%
            </span>
          </div>

          <div className="mt-4 rounded-lg lab-grid-bg p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px] font-mono text-stone-600 tabular-nums">
              <span>Límite de subestación: 32 MW</span>
              <span>
                Hora {String(activeHourData.hour).padStart(2, '0')}:00 · Solar{' '}
                {activeHourData.solarMw} MW · Inyectada {activeHourData.gridExportMw} MW · BESS{' '}
                {activeHourData.bessSocPct}%
              </span>
            </div>

            <svg
              viewBox="0 0 600 220"
              className="w-full h-auto cursor-crosshair"
              role="img"
              aria-label="Gráfica SCADA de 24 horas de generación solar, demanda, límite de red y estado de carga BESS"
            >
              <line x1="44" y1="184" x2="580" y2="184" stroke="#9CA3AF" strokeWidth="1.2" />
              <line x1="44" y1="16" x2="44" y2="184" stroke="#9CA3AF" strokeWidth="1.2" />

              {(() => {
                const capY = 184 - (32 / maxMw) * 160;
                return (
                  <g>
                    <line
                      x1="44"
                      y1={capY}
                      x2="580"
                      y2={capY}
                      stroke="#6B7280"
                      strokeDasharray="4 4"
                      strokeWidth="1.2"
                    />
                    <text
                      x="576"
                      y={capY - 4}
                      textAnchor="end"
                      fontSize="9.5"
                      fontFamily="IBM Plex Mono"
                      fill="#4B5563"
                    >
                      Tope Red 32 MW
                    </text>
                  </g>
                );
              })()}

              {sim.hourly.map((pt) => {
                const barW = 16;
                const x = 52 + pt.hour * 22;
                const solarH = (pt.solarMw / maxMw) * 160;
                const exportH = (pt.gridExportMw / maxMw) * 160;
                const isSel = pt.hour === selectedHour;

                return (
                  <g
                    key={pt.hour}
                    onMouseEnter={() => setSelectedHour(pt.hour)}
                    onClick={() => setSelectedHour(pt.hour)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={x}
                      y={184 - solarH}
                      width={barW}
                      height={solarH}
                      fill="#FCD34D"
                      opacity={isSel ? 1 : 0.75}
                    />
                    <rect
                      x={x + 4}
                      y={184 - exportH}
                      width={barW - 8}
                      height={exportH}
                      fill="#059669"
                    />
                    {pt.hour % 3 === 0 && (
                      <text
                        x={x + barW / 2}
                        y="198"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontFamily="IBM Plex Mono"
                        fill="#6B7280"
                      >
                        {pt.hour}h
                      </text>
                    )}
                  </g>
                );
              })}

              <polyline
                fill="none"
                stroke="#111827"
                strokeWidth="2"
                points={sim.hourly
                  .map((pt) => {
                    const x = 60 + pt.hour * 22;
                    const y = 184 - (pt.demandMw / maxMw) * 160;
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />

              <polyline
                fill="none"
                stroke="#0284C7"
                strokeWidth="2"
                strokeDasharray="4 2"
                points={sim.hourly
                  .map((pt) => {
                    const x = 60 + pt.hour * 22;
                    const y = 184 - (pt.bessSocPct / 100) * 140;
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />

              <text x="16" y="100" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono" fill="#6B7280" transform="rotate(-90 16 100)">
                Potencia [MW]
              </text>
            </svg>

            <div className="mt-2 flex flex-wrap gap-4 text-[11px] text-stone-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-amber-300 inline-block" /> Solar generada
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-emerald-600 inline-block" /> Inyectada útil a red
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 bg-stone-900 inline-block" /> Demanda objetivo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 border-t-2 border-dashed border-sky-600 inline-block" /> SoC BESS (%)
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg bg-[#FAFAF8] p-3">
              <span className="text-[11px] text-stone-500">Solar total diaria</span>
              <p className="mt-0.5 font-mono text-lg font-bold text-stone-900 tabular-nums">
                {sim.totalSolarMwh} <span className="text-xs font-normal text-stone-500">MWh</span>
              </p>
            </div>
            <div className="rounded-lg bg-[#FAFAF8] p-3">
              <span className="text-[11px] text-stone-500">Entregada a red</span>
              <p className="mt-0.5 font-mono text-lg font-bold text-emerald-700 tabular-nums">
                {sim.totalDeliveredMwh}{' '}
                <span className="text-xs font-normal text-stone-500">MWh</span>
              </p>
            </div>
            <div className="rounded-lg bg-[#FAFAF8] p-3">
              <span className="text-[11px] text-stone-500">Vertimiento (Curtailment)</span>
              <p
                className={`mt-0.5 font-mono text-lg font-bold tabular-nums ${
                  sim.totalCurtailedMwh > 15 ? 'text-rose-700' : 'text-stone-900'
                }`}
              >
                {sim.totalCurtailedMwh}{' '}
                <span className="text-xs font-normal text-stone-500">MWh</span>
              </p>
            </div>
            <div className="rounded-lg bg-[#FAFAF8] p-3">
              <span className="text-[11px] text-stone-500">Estado BESS ({selectedHour}h)</span>
              <p className="mt-0.5 font-mono text-lg font-bold text-sky-700 tabular-nums">
                {activeHourData.bessSocPct} %
              </p>
            </div>
          </div>
        </div>

        {/* Right Control Deck (single container separated internally by hairline) */}
        <div className="lg:col-span-5 rounded-xl border border-stone-200 bg-white p-5 divide-y divide-stone-100">
          <div className="pb-5">
            <h4 className="font-display text-sm font-bold text-stone-900">
              Operación de almacenamiento BESS y demanda
            </h4>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700">
                  <label htmlFor="bess-cap">Capacidad del banco BESS</label>
                  <span className="font-mono font-semibold text-stone-900 tabular-nums">
                    {bessCapacityMwh} MWh
                  </span>
                </div>
                <input
                  id="bess-cap"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={bessCapacityMwh}
                  onChange={(e) => setBessCapacityMwh(Number(e.target.value))}
                  className="mt-1.5 w-full accent-sky-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700">
                  <label htmlFor="bess-demand">Factor de demanda nocturna/industrial</label>
                  <span className="font-mono font-semibold text-stone-900 tabular-nums">
                    {Math.round(demandScale * 100)} %
                  </span>
                </div>
                <input
                  id="bess-demand"
                  type="range"
                  min={0.6}
                  max={1.3}
                  step={0.05}
                  value={demandScale}
                  onChange={(e) => setDemandScale(Number(e.target.value))}
                  className="mt-1.5 w-full accent-stone-800 cursor-pointer"
                />
              </div>

              <label
                htmlFor="cloud-dip"
                className="flex items-center justify-between rounded-lg bg-[#FAFAF8] px-3.5 py-2.5 text-xs font-medium text-stone-700 cursor-pointer"
              >
                <span>Simular nube pasajera al mediodía (13–14 h)</span>
                <input
                  id="cloud-dip"
                  type="checkbox"
                  checked={cloudDip}
                  onChange={(e) => setCloudDip(e.target.checked)}
                  className="h-4 w-4 accent-amber-600 cursor-pointer"
                />
              </label>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-stone-600">
              <strong className="text-stone-900">Por qué BESS es clave en 2026–2027:</strong> sin
              baterías (0 MWh), al superar el tope de subestación se pierde energía limpia. Con
              40–60 MWh BESS, el excedente se despacha entre las 19 y 22 h.
            </p>
          </div>

          <div className="pt-5">
            <h4 className="font-display text-sm font-bold text-stone-900">
              Diagnóstico O&amp;M (3° Año Gestión de Centrales)
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
              Un parque de <strong className="font-mono text-stone-900">45 MW</strong> recibió{' '}
              <strong className="font-mono text-stone-900">180 HSP</strong> este mes (referencia{' '}
              <span className="font-mono">8.100 MWh</span>) pero inyectó{' '}
              <strong className="font-mono text-stone-900">5.994 MWh</strong>. Calculá su{' '}
              <code className="font-mono">PR (%)</code> y decidí acción O&amp;M:
            </p>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div>
                <label htmlFor="pr-calc" className="block text-[11px] font-medium text-stone-600">
                  Performance Ratio (%)
                </label>
                <input
                  id="pr-calc"
                  type="number"
                  placeholder="Ej: 74"
                  value={prAnswer}
                  onChange={(e) => {
                    setPrAnswer(e.target.value);
                    setPrChecked(null);
                  }}
                  className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAFAF8] px-2.5 py-1.5 font-mono text-xs text-stone-900 focus:border-amber-600 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="pr-decision" className="block text-[11px] font-medium text-stone-600">
                  Decisión técnica (&lt; 75%)
                </label>
                <select
                  id="pr-decision"
                  value={prDecision}
                  onChange={(e) => {
                    setPrDecision(e.target.value as 'ok' | 'intervene' | '');
                    setPrChecked(null);
                  }}
                  className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAFAF8] px-2.5 py-1.5 text-xs text-stone-900 focus:border-amber-600 focus:bg-white focus:outline-none"
                >
                  <option value="">Elegir acción...</option>
                  <option value="ok">Normal (sin intervención)</option>
                  <option value="intervene">Exige intervención O&amp;M</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckPr}
              className="mt-3 rounded-lg bg-stone-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-stone-800 cursor-pointer"
            >
              Evaluar PR
            </button>

            {prChecked === true && (
              <p className="mt-2.5 text-xs font-medium text-emerald-700 leading-relaxed">
                ● Correcto: PR = 5.994 / 8.100 = 74% (&lt; 75%). Exige inspección de suciedad,
                termografía en strings o verificación de trackers.
              </p>
            )}
            {prChecked === false && (
              <p className="mt-2.5 text-xs font-medium text-rose-700 leading-relaxed">
                ✖ Dividí 5.994 MWh por (45 MW × 180 h = 8.100 MWh) y recordá el umbral crítico de
                75%.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
