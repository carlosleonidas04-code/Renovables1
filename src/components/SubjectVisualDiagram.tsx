import { SubjectVisualId } from '../data/subjectEnrichment';

interface SubjectVisualDiagramProps {
  visualId: SubjectVisualId;
  title: string;
  caption: string;
}

export function SubjectVisualDiagram({
  visualId,
  title,
  caption,
}: SubjectVisualDiagramProps) {
  return (
    <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-mono font-semibold text-amber-700">
            ESQUEMA Y GRÁFICA TÉCNICA
          </p>
          <h5 className="text-xs font-bold text-slate-900">{title}</h5>
        </div>
      </div>

      <div className="mt-2.5 overflow-hidden rounded-md border border-slate-200 bg-white p-2">
        <svg
          viewBox="0 0 460 185"
          className="w-full h-auto"
          role="img"
          aria-label={title}
        >
          <defs>
            <marker
              id="arrow-slate"
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L6,3 L0,6 Z" fill="#475569" />
            </marker>
            <marker
              id="arrow-amber"
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L6,3 L0,6 Z" fill="#D97706" />
            </marker>
            <marker
              id="arrow-sky"
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L6,3 L0,6 Z" fill="#0284C7" />
            </marker>
          </defs>
          {renderDiagramContent(visualId)}
        </svg>
      </div>

      <p className="mt-2 text-[11px] leading-relaxed text-slate-600">{caption}</p>
    </div>
  );
}

function renderDiagramContent(id: SubjectVisualId) {
  switch (id) {
    case 'imryd-report':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          {[
            { x: 16, num: '01', label: 'Objetivo', sub: 'Consumo kWh', col: '#0F172A' },
            { x: 126, num: '02', label: 'Método', sub: 'Norma AEA/HSP', col: '#0284C7' },
            { x: 236, num: '03', label: 'Medición', sub: 'Datos reales', col: '#D97706' },
            { x: 346, num: '04', label: 'Dictamen', sub: 'Payback + Cita', col: '#059669' },
          ].map((box, i) => (
            <g key={box.num}>
              <rect
                x={box.x}
                y="42"
                width="96"
                height="90"
                rx="6"
                fill="#F8FAFC"
                stroke={box.col}
                strokeWidth="1.5"
              />
              <text x={box.x + 10} y="62" fontSize="10" fontWeight="700" fill={box.col}>
                {box.num}
              </text>
              <text x={box.x + 10} y="82" fontSize="11" fontWeight="700" fill="#0F172A">
                {box.label}
              </text>
              <text x={box.x + 10} y="102" fontSize="9" fill="#475569">
                {box.sub}
              </text>
              {i < 3 && (
                <line
                  x1={box.x + 98}
                  y1="87"
                  x2={box.x + 108}
                  y2="87"
                  stroke="#475569"
                  strokeWidth="1.5"
                  markerEnd="url(#arrow-slate)"
                />
              )}
            </g>
          ))}
          <text x="230" y="162" textAnchor="middle" fontSize="9.5" fill="#64748B">
            Estructura IMRyD: evidencia medible → memoria técnica aprobable
          </text>
        </g>
      );

    case 'integral-trig':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          {/* Left: Power Curve Area */}
          <text x="20" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Energía = Área bajo P(t)
          </text>
          <line x1="25" y1="145" x2="210" y2="145" stroke="#64748B" strokeWidth="1.2" />
          <line x1="25" y1="35" x2="25" y2="145" stroke="#64748B" strokeWidth="1.2" />
          <path
            d="M 40 145 Q 115 28 195 145 Z"
            fill="#FDE68A"
            fillOpacity="0.65"
            stroke="#D97706"
            strokeWidth="2"
          />
          <text x="117" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">
            E = ∫ P(t) dt
          </text>
          <text x="117" y="162" textAnchor="middle" fontSize="9" fill="#64748B">
            Horas del día (8h → 18h)
          </text>

          {/* Right: Shadow Trig */}
          <text x="245" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Separación de Filas (21 Jun)
          </text>
          <line x1="245" y1="145" x2="440" y2="145" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="285" y1="145" x2="325" y2="85" stroke="#0284C7" strokeWidth="4" />
          <line x1="325" y1="85" x2="325" y2="145" stroke="#94A3B8" strokeDasharray="3 3" />
          <line
            x1="325"
            y1="85"
            x2="410"
            y2="145"
            stroke="#D97706"
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />
          <text x="331" y="118" fontSize="9" fill="#475569">
            h
          </text>
          <text x="366" y="138" fontSize="9" fill="#D97706">
            α=35°
          </text>
          <text x="355" y="162" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F172A">
            d = h · cot(35°)
          </text>
        </g>
      );

    case 'heat-energy':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <rect x="20" y="45" width="110" height="80" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="75" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">
            E_entrada
          </text>
          <text x="75" y="95" textAnchor="middle" fontSize="9.5" fill="#475569">
            10,3 kWh solar
          </text>

          <line x1="132" y1="85" x2="174" y2="85" stroke="#D97706" strokeWidth="2" markerEnd="url(#arrow-amber)" />

          <rect x="178" y="38" width="118" height="94" rx="6" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
          <text x="237" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
            Conversión η=68%
          </text>
          <text x="237" y="84" textAnchor="middle" fontSize="9" fill="#0284C7">
            Radiación + Convección
          </text>
          <text x="237" y="102" textAnchor="middle" fontSize="9" fill="#64748B">
            Q = m · cp · ΔT
          </text>

          <line x1="298" y1="70" x2="342" y2="70" stroke="#059669" strokeWidth="2" markerEnd="url(#arrow-slate)" />
          <rect x="346" y="40" width="96" height="54" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="394" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065F46">
            6,98 kWh útil
          </text>
          <text x="394" y="80" textAnchor="middle" fontSize="8.5" fill="#047857">
            150 L a 56 °C
          </text>

          <path d="M 237 132 L 237 156 L 342 156" fill="none" stroke="#DC2626" strokeWidth="1.4" strokeDasharray="3 2" />
          <text x="348" y="160" fontSize="9" fill="#DC2626">
            Pérdidas térmicas (32%)
          </text>
        </g>
      );

    case 'just-transition':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="22" y="24" fontSize="10" fontWeight="700" fill="#0F172A">
            Emisiones Ciclo de Vida (g CO₂eq / kWh)
          </text>
          {[
            { label: 'Diésel / Carbón', val: 850, w: 250, col: '#DC2626', y: 46 },
            { label: 'Gas Ciclo Comb.', val: 450, w: 132, col: '#D97706', y: 78 },
            { label: 'Solar FV + BESS', val: 48, w: 18, col: '#0284C7', y: 110 },
            { label: 'Eólica / Minihidro', val: 14, w: 8, col: '#059669', y: 142 },
          ].map((b) => (
            <g key={b.label}>
              <text x="22" y={b.y + 12} fontSize="9.5" fill="#334155">
                {b.label}
              </text>
              <rect x="148" y={b.y} width={b.w} height="16" rx="3" fill={b.col} />
              <text x={156 + b.w} y={b.y + 12} fontSize="9.5" fontWeight="700" fill={b.col}>
                {b.val} g
              </text>
            </g>
          ))}
        </g>
      );

    case 'sadi-mix':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="20" y="24" fontSize="10" fontWeight="700" fill="#0F172A">
            Factor de Planta Anual Típico (%)
          </text>
          {[
            { label: 'Biomasa / Biogás', val: 75, y: 45, col: '#059669' },
            { label: 'Minihidro (Cuyo)', val: 62, y: 74, col: '#0284C7' },
            { label: 'Eólica (Patagonia)', val: 46, y: 103, col: '#0F172A' },
            { label: 'Solar FV (San Juan)', val: 29, y: 132, col: '#D97706' },
            { label: 'Solar FV (P. Húmeda)', val: 19, y: 158, col: '#94A3B8' },
          ].map((r) => (
            <g key={r.label}>
              <text x="20" y={r.y + 12} fontSize="9.5" fill="#334155">
                {r.label}
              </text>
              <rect x="165" y={r.y} width={r.val * 2.8} height="15" rx="3" fill={r.col} />
              <text x={172 + r.val * 2.8} y={r.y + 11} fontSize="9.5" fontWeight="700" fill={r.col}>
                {r.val}%
              </text>
            </g>
          ))}
        </g>
      );

    case 'series-parallel-ac':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          {/* Left: 2 Strings in Parallel */}
          <text x="18" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Arreglo 5S2P (V suma · I suma)
          </text>
          {[46, 86].map((y, row) => (
            <g key={y}>
              {[24, 58, 92, 126, 160].map((x) => (
                <rect key={x} x={x} y={y} width="26" height="22" rx="3" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.2" />
              ))}
              <line x1="50" y1={y + 11} x2="58" y2={y + 11} stroke="#0F172A" />
              <line x1="84" y1={y + 11} x2="92" y2={y + 11} stroke="#0F172A" />
              <line x1="118" y1={y + 11} x2="126" y2={y + 11} stroke="#0F172A" />
              <line x1="152" y1={y + 11} x2="160" y2={y + 11} stroke="#0F172A" />
              <text x="194" y={y + 14} fontSize="8.5" fill="#0284C7">
                S{row + 1}: 209V
              </text>
            </g>
          ))}
          <text x="24" y="138" fontSize="9" fontWeight="700" fill="#0F172A">
            Total: 209 V · 26,3 A (5,5 kWp)
          </text>

          {/* Right: Power Triangle */}
          <text x="285" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Triángulo CA (cos φ)
          </text>
          <polygon points="295,140 420,140 420,65" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
          <text x="355" y="156" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F172A">
            P Activa (kW)
          </text>
          <text x="426" y="106" fontSize="9" fontWeight="700" fill="#DC2626">
            Q (kVAr)
          </text>
          <text x="342" y="96" fontSize="9" fontWeight="700" fill="#D97706" transform="rotate(-31 342 96)">
            S Aparente (kVA)
          </text>
          <text x="322" y="132" fontSize="9" fill="#0284C7">
            φ
          </text>
        </g>
      );

    case 'electrochem-n':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <rect x="18" y="34" width="202" height="120" rx="6" fill="#F8FAFC" stroke="#0284C7" strokeWidth="1.5" />
          <text x="119" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0284C7">
            Celda LiFePO₄ (3,2 V nom)
          </text>
          <rect x="34" y="68" width="44" height="58" rx="3" fill="#DBEAFE" stroke="#0284C7" />
          <text x="56" y="100" textAnchor="middle" fontSize="8.5" fill="#0F172A">
            Ánodo C
          </text>
          <rect x="158" y="68" width="46" height="58" rx="3" fill="#FEF3C7" stroke="#D97706" />
          <text x="181" y="100" textAnchor="middle" fontSize="8.5" fill="#0F172A">
            Cátodo FeP
          </text>
          <line x1="84" y1="88" x2="152" y2="88" stroke="#059669" strokeWidth="1.5" markerEnd="url(#arrow-slate)" />
          <text x="118" y="83" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#059669">
            Li⁺ (DoD 85%)
          </text>
          <text x="119" y="144" textAnchor="middle" fontSize="8.5" fill="#475569">
            4.000–6.000 ciclos seguros
          </text>

          <rect x="236" y="34" width="206" height="120" rx="6" fill="#F8FAFC" stroke="#059669" strokeWidth="1.5" />
          <text x="339" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">
            Ciclo N / H₂ Verde
          </text>
          <text x="250" y="78" fontSize="9" fontWeight="700" fill="#0F172A">
            1. Electrólisis:
          </text>
          <text x="250" y="93" fontSize="9" fill="#475569">
            2 H₂O + e⁻ → 2 H₂ + O₂
          </text>
          <text x="250" y="116" fontSize="9" fontWeight="700" fill="#0F172A">
            2. Control Nitrógeno (NOx/NH₄⁺):
          </text>
          <text x="250" y="131" fontSize="8.5" fill="#475569">
            Caldera &lt;1.100 °C evita NOx;
          </text>
          <text x="250" y="144" fontSize="8.5" fill="#059669">
            Digestato conserva NO₃⁻/NH₄⁺
          </text>
        </g>
      );

    case 'thermosiphon':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="22" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Termosifón ACS Solar Térmico
          </text>
          {/* Collector tilted */}
          <polygon points="45,145 145,88 162,98 62,155" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
          <text x="86" y="142" fontSize="8.5" fontWeight="700" fill="#92400E" transform="rotate(-30 86 142)">
            Colector 40° N
          </text>
          {/* Tank above collector */}
          <rect x="135" y="42" width="88" height="36" rx="14" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.8" />
          <text x="179" y="64" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F172A">
            Tanque 200 L
          </text>
          <line x1="150" y1="88" x2="150" y2="78" stroke="#DC2626" strokeWidth="2" markerEnd="url(#arrow-amber)" />
          <text x="164" y="95" fontSize="8.5" fill="#DC2626">
            Sube caliente
          </text>

          {/* Right: Efficiency curve */}
          <text x="260" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Curva η(Tm−Ta)/G
          </text>
          <line x1="265" y1="145" x2="435" y2="145" stroke="#64748B" strokeWidth="1.2" />
          <line x1="265" y1="38" x2="265" y2="145" stroke="#64748B" strokeWidth="1.2" />
          <line x1="268" y1="52" x2="420" y2="95" stroke="#0284C7" strokeWidth="2.2" />
          <line x1="268" y1="62" x2="420" y2="136" stroke="#D97706" strokeWidth="2" strokeDasharray="4 2" />
          <text x="342" y="62" fontSize="8.5" fontWeight="700" fill="#0284C7">
            Tubos vacío (mejor frío)
          </text>
          <text x="328" y="122" fontSize="8.5" fill="#D97706">
            Placa plana
          </text>
          <text x="350" y="162" textAnchor="middle" fontSize="8.5" fill="#64748B">
            (Tm − Ta) / Irradiancia G
          </text>
        </g>
      );

    case 'pvsyst-losses':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="20" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Cascada de Pérdidas en Simulación FV (PR ≈ 80,9%)
          </text>
          {[
            { label: 'Ideal STC (5 kWp)', pct: 100, col: '#0F172A', y: 38 },
            { label: '− Polvo / Sombra (−5%)', pct: 95, col: '#64748B', y: 66 },
            { label: '− Temperatura SJ (−9,5%)', pct: 86, col: '#D97706', y: 94 },
            { label: '− Cableado CC/CA (−2,5%)', pct: 84, col: '#0284C7', y: 122 },
            { label: 'Energía Neta Red (PR)', pct: 81, col: '#059669', y: 150 },
          ].map((r) => (
            <g key={r.label}>
              <text x="20" y={r.y + 12} fontSize="9" fill="#334155">
                {r.label}
              </text>
              <rect x="180" y={r.y} width={r.pct * 2.3} height="15" rx="3" fill={r.col} />
              <text x={188 + r.pct * 2.3} y={r.y + 12} fontSize="9" fontWeight="700" fill={r.col}>
                {r.pct}%
              </text>
            </g>
          ))}
        </g>
      );

    case 'aea-unifilar':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="20" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Cadena de Protección AEA 90364-712 (CC → Inversor → CA)
          </text>
          {[
            { x: 16, label: 'Strings FV', sub: 'CC + SPD', col: '#D97706' },
            { x: 124, label: 'Inversor', sub: 'MPPT + Anti-isla', col: '#0F172A' },
            { x: 236, label: 'Tablero CA', sub: 'PIA 32A + ID 30mA', col: '#0284C7' },
            { x: 350, label: 'Medidor Bi', sub: 'Red + Jabalina', col: '#059669' },
          ].map((b, idx) => (
            <g key={b.label}>
              <rect x={b.x} y="48" width="94" height="72" rx="6" fill="#F8FAFC" stroke={b.col} strokeWidth="1.6" />
              <text x={b.x + 47} y="78" textAnchor="middle" fontSize="10" fontWeight="700" fill={b.col}>
                {b.label}
              </text>
              <text x={b.x + 47} y="98" textAnchor="middle" fontSize="8.5" fill="#475569">
                {b.sub}
              </text>
              {idx < 3 && (
                <line x1={b.x + 95} y1="84" x2={b.x + 106} y2="84" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-slate)" />
              )}
            </g>
          ))}
          <line x1="397" y1="120" x2="397" y2="146" stroke="#059669" strokeWidth="1.8" />
          <line x1="383" y1="146" x2="411" y2="146" stroke="#059669" strokeWidth="1.8" />
          <line x1="388" y1="152" x2="406" y2="152" stroke="#059669" strokeWidth="1.5" />
          <text x="366" y="166" fontSize="8.5" fill="#059669">
            PAT &lt; 10 Ω
          </text>
        </g>
      );

    case 'cat3-safety':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <rect x="20" y="30" width="198" height="128" rx="6" fill="#F8FAFC" stroke="#0284C7" strokeWidth="1.5" />
          <text x="119" y="50" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0284C7">
            Voltímetro (En Paralelo)
          </text>
          <circle cx="119" cy="86" r="18" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.5" />
          <text x="119" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0284C7">
            V
          </text>
          <text x="119" y="124" textAnchor="middle" fontSize="8.5" fill="#334155">
            Puntas sobre bornes (+ / −)
          </text>
          <text x="119" y="140" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F172A">
            Mínimo CAT III 600–1000 V
          </text>

          <rect x="238" y="30" width="202" height="128" rx="6" fill="#F8FAFC" stroke="#D97706" strokeWidth="1.5" />
          <text x="339" y="50" textAnchor="middle" fontSize="10" fontWeight="700" fill="#D97706">
            Pinza Amperométrica (1 Cable)
          </text>
          <circle cx="339" cy="86" r="18" fill="none" stroke="#D97706" strokeWidth="3" />
          <line x1="282" y1="86" x2="396" y2="86" stroke="#0F172A" strokeWidth="2.2" />
          <text x="339" y="124" textAnchor="middle" fontSize="8.5" fill="#334155">
            Abrazar solo UN conductor
          </text>
          <text x="339" y="140" textAnchor="middle" fontSize="8.5" fill="#DC2626">
            2 cables juntos = lectura 0 A
          </text>
        </g>
      );

    case 'cad-orthographic':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="20" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Documentación CAD: Planta Acotada + Rótulo Normalizado
          </text>
          <rect x="24" y="34" width="240" height="126" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="44" y="52" width="90" height="54" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.2" />
          <rect x="148" y="52" width="90" height="54" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.2" />
          <line x1="44" y1="122" x2="238" y2="122" stroke="#D97706" strokeWidth="1" />
          <text x="141" y="136" textAnchor="middle" fontSize="8.5" fill="#D97706">
            Cota: 12.400 mm (Escala 1:100)
          </text>
          <text x="89" y="82" textAnchor="middle" fontSize="8.5" fill="#0284C7">
            Campo FV A
          </text>
          <text x="193" y="82" textAnchor="middle" fontSize="8.5" fill="#0284C7">
            Campo FV B
          </text>

          <rect x="282" y="34" width="158" height="126" rx="4" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.2" />
          <text x="294" y="56" fontSize="9.5" fontWeight="700" fill="#0F172A">
            Rótulo IEC / IRAM
          </text>
          <text x="294" y="76" fontSize="8.5" fill="#475569">
            • Escala: 1:100 / A3
          </text>
          <text x="294" y="94" fontSize="8.5" fill="#475569">
            • Orientación: Norte ↑
          </text>
          <text x="294" y="112" fontSize="8.5" fill="#475569">
            • Simbología: IEC 60617
          </text>
          <text x="294" y="130" fontSize="8.5" fill="#059669">
            • Capas: Est / CC / CA
          </text>
        </g>
      );

    case 'iv-temp-curve':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="22" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Curva I–V: STC (25 °C) vs Verano San Juan (65 °C)
          </text>
          <line x1="40" y1="146" x2="340" y2="146" stroke="#64748B" strokeWidth="1.2" />
          <line x1="40" y1="34" x2="40" y2="146" stroke="#64748B" strokeWidth="1.2" />
          {/* 25 C curve */}
          <path d="M 40 48 L 235 52 Q 280 56 306 146" fill="none" stroke="#0284C7" strokeWidth="2.4" />
          <circle cx="255" cy="56" r="4.5" fill="#0284C7" />
          {/* 65 C curve */}
          <path d="M 40 44 L 195 50 Q 238 56 262 146" fill="none" stroke="#D97706" strokeWidth="2.4" strokeDasharray="5 2" />
          <circle cx="212" cy="55" r="4.5" fill="#D97706" />

          <text x="255" y="42" fontSize="8.5" fontWeight="700" fill="#0284C7">
            MPP 25°C (550 W)
          </text>
          <text x="128" y="84" fontSize="8.5" fontWeight="700" fill="#D97706">
            MPP 65°C (473 W)
          </text>
          <text x="190" y="164" textAnchor="middle" fontSize="9" fill="#64748B">
            Tensión Voc cae ~14% en verano
          </text>
        </g>
      );

    case 'client-pitch':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          {[
            { x: 18, t: '1. Factura Real', d: 'Consumo kWh', c: '#0F172A' },
            { x: 128, t: '2. Solución AEA', d: 'Seguridad + SPD', c: '#0284C7' },
            { x: 238, t: '3. Retorno USD', d: 'Payback 5 años', c: '#D97706' },
            { x: 348, t: '4. Garantía', d: '25 años + O&M', c: '#059669' },
          ].map((s, i) => (
            <g key={s.t}>
              <rect x={s.x} y="44" width="96" height="84" rx="6" fill="#F8FAFC" stroke={s.c} strokeWidth="1.5" />
              <text x={s.x + 48} y="74" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={s.c}>
                {s.t}
              </text>
              <text x={s.x + 48} y="96" textAnchor="middle" fontSize="8.5" fill="#475569">
                {s.d}
              </text>
              {i < 3 && <line x1={s.x + 97} y1="86" x2={s.x + 108} y2="86" stroke="#64748B" markerEnd="url(#arrow-slate)" />}
            </g>
          ))}
          <text x="230" y="158" textAnchor="middle" fontSize="9" fill="#475569">
            Defensa del valor técnico frente a presupuestos sin protecciones
          </text>
        </g>
      );

    case 'gantt-cashflow':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="18" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Gantt de Obra FV (Semanas 1–6)
          </text>
          {[
            { label: 'Relevamiento + CAD', x: 125, w: 60, y: 36, col: '#0F172A' },
            { label: 'Compras + Permiso', x: 155, w: 95, y: 62, col: '#0284C7' },
            { label: 'Montaje + Cableado', x: 225, w: 75, y: 88, col: '#D97706' },
            { label: 'Comisionado + Bidir.', x: 290, w: 95, y: 114, col: '#059669' },
          ].map((g) => (
            <g key={g.label}>
              <text x="18" y={g.y + 12} fontSize="8.5" fill="#334155">
                {g.label}
              </text>
              <rect x={g.x} y={g.y} width={g.w} height="16" rx="3" fill={g.col} />
            </g>
          ))}
          <text x="230" y="156" textAnchor="middle" fontSize="9" fontWeight="700" fill="#059669">
            Payback simple = Inversión / Ahorro Anual (~5,0 años)
          </text>
        </g>
      );

    case 'biodigester-cn':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <rect x="12" y="54" width="106" height="60" rx="5" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="65" y="77" textAnchor="middle" fontSize="9" fontWeight="700" fill="#92400E">
            Carga C/N 25:1
          </text>
          <text x="65" y="96" textAnchor="middle" fontSize="7.8" fill="#475569">
            200 kg + 200 L H₂O
          </text>
          <line x1="120" y1="84" x2="144" y2="84" stroke="#D97706" strokeWidth="1.6" markerEnd="url(#arrow-amber)" />

          <rect x="148" y="34" width="136" height="100" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
          <text x="216" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#065F46">
            Biodigestor 35 °C
          </text>
          <text x="216" y="78" textAnchor="middle" fontSize="8.3" fill="#047857">
            TRH = 35 días (18 m³)
          </text>
          <text x="216" y="96" textAnchor="middle" fontSize="8.3" fill="#0F172A">
            60% CH₄ + 40% CO₂
          </text>

          <line x1="286" y1="62" x2="322" y2="62" stroke="#D97706" strokeWidth="1.6" markerEnd="url(#arrow-amber)" />
          <rect x="326" y="36" width="120" height="44" rx="5" fill="#FFFBEB" stroke="#D97706" />
          <text x="386" y="56" textAnchor="middle" fontSize="9" fontWeight="700" fill="#92400E">
            8 m³/d Biogás
          </text>
          <text x="386" y="70" textAnchor="middle" fontSize="8" fill="#475569">
            48 kWh térmicos
          </text>

          <line x1="286" y1="112" x2="322" y2="112" stroke="#0284C7" strokeWidth="1.6" markerEnd="url(#arrow-sky)" />
          <rect x="326" y="92" width="120" height="46" rx="5" fill="#EFF6FF" stroke="#0284C7" />
          <text x="386" y="112" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0369A1">
            Digestato Rico
          </text>
          <text x="386" y="126" textAnchor="middle" fontSize="8" fill="#475569">
            Nitratos / NH₄⁺ riego
          </text>
        </g>
      );

    case 'wind-cubic':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="22" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Curva Eólica P ∝ v³ (Arranque → Nominal → Corte)
          </text>
          <line x1="40" y1="142" x2="420" y2="142" stroke="#64748B" strokeWidth="1.2" />
          <line x1="40" y1="34" x2="40" y2="142" stroke="#64748B" strokeWidth="1.2" />
          <path d="M 40 142 L 85 142 Q 165 134 220 48 L 350 48 L 355 142 L 405 142" fill="none" stroke="#0284C7" strokeWidth="2.5" />
          <text x="85" y="158" textAnchor="middle" fontSize="8.5" fill="#475569">
            3 m/s Cut-in
          </text>
          <text x="215" y="40" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0284C7">
            Zona v³ · Nominal (12 m/s)
          </text>
          <text x="355" y="158" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#DC2626">
            25 m/s Cut-out
          </text>
          <text x="230" y="174" textAnchor="middle" fontSize="8.5" fill="#64748B">
            Límite físico de Betz: Cp máximo = 59,3%
          </text>
        </g>
      );

    case 'hydro-head':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="20" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Central de Pasada (P = ρ · g · Q · H · η)
          </text>
          <rect x="26" y="42" width="84" height="28" rx="4" fill="#DBEAFE" stroke="#0284C7" strokeWidth="1.5" />
          <text x="68" y="60" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0369A1">
            Cámara Q=0,5
          </text>
          <line x1="110" y1="62" x2="275" y2="132" stroke="#0284C7" strokeWidth="6" />
          <line x1="110" y1="62" x2="110" y2="132" stroke="#D97706" strokeDasharray="3 3" strokeWidth="1.4" />
          <text x="118" y="102" fontSize="9" fontWeight="700" fill="#D97706">
            Salto H = 20 m
          </text>
          <rect x="275" y="114" width="146" height="40" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
          <text x="348" y="132" textAnchor="middle" fontSize="9" fontWeight="700" fill="#065F46">
            Francis → 78,5 kW
          </text>
          <text x="348" y="146" textAnchor="middle" fontSize="8" fill="#047857">
            24 h firmes al canal/red
          </text>
        </g>
      );

    case 'heatpump-cop':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <rect x="22" y="44" width="110" height="38" rx="5" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
          <text x="77" y="67" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F172A">
            1,0 kWh Eléctrico
          </text>
          <rect x="22" y="96" width="110" height="38" rx="5" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.5" />
          <text x="77" y="119" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0369A1">
            +2,5 kWh Aire Ext.
          </text>
          <line x1="134" y1="63" x2="180" y2="84" stroke="#0F172A" strokeWidth="1.5" markerEnd="url(#arrow-slate)" />
          <line x1="134" y1="115" x2="180" y2="94" stroke="#0284C7" strokeWidth="1.5" markerEnd="url(#arrow-sky)" />

          <rect x="184" y="54" width="112" height="68" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
          <text x="240" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">
            Bomba Calor
          </text>
          <text x="240" y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#D97706">
            COP = 3,5
          </text>

          <line x1="298" y1="88" x2="334" y2="88" stroke="#059669" strokeWidth="2" markerEnd="url(#arrow-slate)" />
          <rect x="338" y="54" width="104" height="68" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
          <text x="390" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065F46">
            3,5 kWh Útil
          </text>
          <text x="390" y="102" textAnchor="middle" fontSize="8.5" fill="#047857">
            −71% factura
          </text>
        </g>
      );

    case 'commissioning-dossier':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          {[
            { y: 34, tag: 'PASO 1', text: 'Continuidad PAT en estructuras (< 1 Ω)' },
            { y: 68, tag: 'PASO 2', text: 'Voc e Isc por string vs STC corregido (±5%)' },
            { y: 102, tag: 'PASO 3', text: 'Polaridad CC + torque de borneras + SPD' },
            { y: 136, tag: 'PASO 4', text: 'Test Disyuntor 30 mA y Firma Acta Recepción' },
          ].map((p) => (
            <g key={p.tag}>
              <rect x="24" y={p.y} width="412" height="26" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
              <text x="36" y={p.y + 17} fontSize="9" fontWeight="700" fill="#059669">
                ● {p.tag}
              </text>
              <text x="104" y={p.y + 17} fontSize="9.5" fill="#0F172A">
                {p.text}
              </text>
            </g>
          ))}
        </g>
      );

    case 'scada-pr':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="20" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            SCADA Mensual: Seguimiento Performance Ratio (PR)
          </text>
          <line x1="40" y1="142" x2="420" y2="142" stroke="#64748B" />
          <line x1="40" y1="36" x2="40" y2="142" stroke="#64748B" />
          <line x1="40" y1="78" x2="420" y2="78" stroke="#DC2626" strokeDasharray="4 3" strokeWidth="1.5" />
          <text x="342" y="72" fontSize="8.5" fontWeight="700" fill="#DC2626">
            Alerta PR &lt; 75%
          </text>
          {[83, 82, 81, 79, 74, 82].map((pr, idx) => {
            const x = 64 + idx * 56;
            const h = (pr / 100) * 95;
            const isLow = pr < 75;
            return (
              <g key={idx}>
                <rect x={x} y={142 - h} width="26" height={h} rx="2" fill={isLow ? '#DC2626' : '#059669'} />
                <text x={x + 13} y={136 - h} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={isLow ? '#DC2626' : '#065F46'}>
                  {pr}%
                </text>
                <text x={x + 13} y="158" textAnchor="middle" fontSize="8.5" fill="#475569">
                  M{idx + 1}
                </text>
              </g>
            );
          })}
        </g>
      );

    case 'ure-pareto':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="20" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Consumo Industrial y Jerarquía de Ahorro URE
          </text>
          {[
            { label: 'Motores + Aire Comp.', val: 70, y: 42, col: '#D97706' },
            { label: 'Climatización HVAC', val: 18, y: 72, col: '#0284C7' },
            { label: 'Iluminación + Otros', val: 12, y: 102, col: '#64748B' },
          ].map((r) => (
            <g key={r.label}>
              <text x="20" y={r.y + 12} fontSize="9" fill="#334155">
                {r.label}
              </text>
              <rect x="165" y={r.y} width={r.val * 3.1} height="16" rx="3" fill={r.col} />
              <text x={173 + r.val * 3.1} y={r.y + 12} fontSize="9" fontWeight="700" fill={r.col}>
                {r.val}%
              </text>
            </g>
          ))}
          <text x="230" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">
            Regla de oro: 1° Ahorrar → 2° Eficientizar → 3° Generar FV
          </text>
        </g>
      );

    case 'bioclimatic-section':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="20" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Alero Norte San Juan: Invierno (35°) vs Verano (82°)
          </text>
          {/* House wall + roof overhang */}
          <line x1="40" y1="152" x2="420" y2="152" stroke="#64748B" strokeWidth="1.5" />
          <rect x="200" y="72" width="160" height="80" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.6" />
          <rect x="196" y="90" width="8" height="44" fill="#BAE6FD" stroke="#0284C7" />
          <line x1="150" y1="72" x2="368" y2="72" stroke="#0F172A" strokeWidth="3.5" />
          <text x="295" y="118" textAnchor="middle" fontSize="9" fill="#334155">
            Masa Térmica
          </text>
          {/* Summer ray blocked */}
          <line x1="145" y1="24" x2="176" y2="70" stroke="#DC2626" strokeWidth="2" markerEnd="url(#arrow-amber)" />
          <text x="90" y="42" fontSize="8.5" fontWeight="700" fill="#DC2626">
            Sol Verano 82° (Frenado)
          </text>
          {/* Winter ray enters */}
          <line x1="80" y1="68" x2="258" y2="146" stroke="#D97706" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#arrow-amber)" />
          <text x="54" y="106" fontSize="8.5" fontWeight="700" fill="#D97706">
            Sol Invierno 35° (Entra)
          </text>
        </g>
      );

    case 'ley-27424-flow':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <rect x="20" y="34" width="198" height="118" rx="6" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.5" />
          <text x="119" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">
            Ley 27.424 · Distribuida
          </text>
          <text x="32" y="76" fontSize="8.5" fill="#0F172A">
            • Usuario-Generador (hogar/pyme)
          </text>
          <text x="32" y="96" fontSize="8.5" fill="#0F172A">
            • Medidor Bidireccional EPRE
          </text>
          <text x="32" y="116" fontSize="8.5" fill="#059669">
            • Crédito por energía inyectada
          </text>

          <rect x="240" y="34" width="200" height="118" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="340" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">
            Ley 27.191 · MATER
          </text>
          <text x="252" y="76" fontSize="8.5" fill="#0F172A">
            • Grandes Usuarios ≥ 300 kW
          </text>
          <text x="252" y="96" fontSize="8.5" fill="#0F172A">
            • Meta renovable obligatoria
          </text>
          <text x="252" y="116" fontSize="8.5" fill="#D97706">
            • Contratos privados PPA
          </text>
        </g>
      );

    case 'ethics-tree':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <rect x="20" y="62" width="134" height="58" rx="6" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
          <text x="87" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">
            Pedido cliente:
          </text>
          <text x="87" y="104" textAnchor="middle" fontSize="8.5" fill="#475569">
            "Quitar jabalina PAT"
          </text>

          <line x1="156" y1="78" x2="218" y2="52" stroke="#DC2626" strokeWidth="1.6" />
          <rect x="220" y="28" width="220" height="48" rx="5" fill="#FEF2F2" stroke="#DC2626" />
          <text x="330" y="49" textAnchor="middle" fontSize="9" fontWeight="700" fill="#B91C1C">
            ✖ RECHAZAR RECORTE INSEGURO
          </text>
          <text x="330" y="65" textAnchor="middle" fontSize="8" fill="#7F1D1D">
            Riesgo mortal + responsabilidad civil/penal
          </text>

          <line x1="156" y1="104" x2="218" y2="128" stroke="#059669" strokeWidth="1.6" />
          <rect x="220" y="104" width="220" height="48" rx="5" fill="#ECFDF5" stroke="#059669" />
          <text x="330" y="125" textAnchor="middle" fontSize="9" fontWeight="700" fill="#065F46">
            ● PROPONER ESCALA SEGURA
          </text>
          <text x="330" y="141" textAnchor="middle" fontSize="8" fill="#047857">
            100% PAT + SPD y arrancar con menos kWp
          </text>
        </g>
      );

    case 'datasheet-english':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <rect x="20" y="28" width="420" height="132" rx="6" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
          <text x="36" y="50" fontSize="10" fontWeight="700" fill="#0F172A">
            DATASHEET STC vs NMOT (550 W Module)
          </text>
          {[
            { x: 36, y: 74, k: 'Voc: 49.8 V', v: 'Sube en frío (−0,26%/°C)' },
            { x: 36, y: 102, k: 'Isc: 13.98 A', v: 'Límite cable/fusible CC' },
            { x: 36, y: 130, k: 'γ Pmax: −0.34%/°C', v: 'Caída de potencia al sol' },
            { x: 246, y: 74, k: 'Max Sys: 1500 V', v: 'Tope aislación string' },
            { x: 246, y: 102, k: 'IP68 / Class II', v: 'Protección polvo/lluvia' },
            { x: 246, y: 130, k: 'Yield / Derating', v: 'Producción / Reducción' },
          ].map((item) => (
            <g key={item.k}>
              <text x={item.x} y={item.y} fontSize="9" fontWeight="700" fill="#0284C7">
                {item.k}
              </text>
              <text x={item.x} y={item.y + 12} fontSize="8" fill="#475569">
                → {item.v}
              </text>
            </g>
          ))}
        </g>
      );

    case 'iper-loto':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="20" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Secuencia LOTO Segura antes de tocar ficha MC4
          </text>
          {[
            { x: 14, n: '1', t: 'Cortar CA', col: '#0F172A' },
            { x: 102, n: '2', t: 'Abrir CC', col: '#D97706' },
            { x: 190, n: '3', t: 'Candado', col: '#DC2626' },
            { x: 278, n: '4', t: 'Medir 0 A', col: '#0284C7' },
            { x: 366, n: '5', t: 'Intervenir', col: '#059669' },
          ].map((s, idx) => (
            <g key={s.n}>
              <rect x={s.x} y="46" width="78" height="74" rx="6" fill="#F8FAFC" stroke={s.col} strokeWidth="1.5" />
              <text x={s.x + 39} y="74" textAnchor="middle" fontSize="11" fontWeight="700" fill={s.col}>
                {s.n}
              </text>
              <text x={s.x + 39} y="96" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F172A">
                {s.t}
              </text>
              {idx < 4 && <line x1={s.x + 79} y1="83" x2={s.x + 87} y2="83" stroke="#475569" markerEnd="url(#arrow-slate)" />}
            </g>
          ))}
          <text x="230" y="150" textAnchor="middle" fontSize="9" fontWeight="700" fill="#DC2626">
            Regla crítica: nunca desconectar MC4 bajo carga CC (arco eléctrico)
          </text>
        </g>
      );

    case 'domotics-modbus':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <rect x="20" y="44" width="114" height="72" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="77" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">
            Inversor FV
          </text>
          <text x="77" y="90" textAnchor="middle" fontSize="8.5" fill="#475569">
            Modbus TCP/RTU
          </text>

          <line x1="136" y1="80" x2="170" y2="80" stroke="#0284C7" strokeWidth="1.8" markerEnd="url(#arrow-sky)" />

          <rect x="174" y="38" width="124" height="84" rx="6" fill="#EFF6FF" stroke="#0284C7" strokeWidth="1.6" />
          <text x="236" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0369A1">
            Home Assistant
          </text>
          <text x="236" y="86" textAnchor="middle" fontSize="8" fill="#0F172A">
            Si Excedente &gt; 1,7 kW
          </text>
          <text x="236" y="102" textAnchor="middle" fontSize="8" fill="#059669">
            (Histéresis 3 min)
          </text>

          <line x1="300" y1="80" x2="334" y2="80" stroke="#059669" strokeWidth="1.8" markerEnd="url(#arrow-slate)" />

          <rect x="338" y="44" width="104" height="72" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="390" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#065F46">
            Relé ESP32
          </text>
          <text x="390" y="90" textAnchor="middle" fontSize="8.5" fill="#047857">
            Termo / Carga VE
          </text>
        </g>
      );

    case 'esco-canvas':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          <text x="20" y="20" fontSize="10" fontWeight="700" fill="#0F172A">
            Modelo de Ingresos Técnicos (Puntual + Recurrente)
          </text>
          {[
            { x: 20, t: 'Auditoría URE', s: 'Entrada bajo costo', c: '#0284C7' },
            { x: 165, t: 'Instalación FV', s: 'Margen obra 22%', c: '#D97706' },
            { x: 310, t: 'Abono O&M Anual', s: 'Flujo recurrente', c: '#059669' },
          ].map((c, idx) => (
            <g key={c.t}>
              <rect x={c.x} y="44" width="128" height="86" rx="6" fill="#F8FAFC" stroke={c.c} strokeWidth="1.6" />
              <text x={c.x + 64} y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={c.c}>
                {c.t}
              </text>
              <text x={c.x + 64} y="100" textAnchor="middle" fontSize="8.5" fill="#475569">
                {c.s}
              </text>
              {idx < 2 && <line x1={c.x + 129} y1="87" x2={c.x + 144} y2="87" stroke="#475569" markerEnd="url(#arrow-slate)" />}
            </g>
          ))}
          <text x="230" y="158" textAnchor="middle" fontSize="9" fill="#475569">
            Cartera combinada estabiliza ingresos frente a ciclos macroeconómicos
          </text>
        </g>
      );

    case 'capstone-trilogy':
      return (
        <g fontFamily="IBM Plex Mono, sans-serif">
          {[
            { x: 16, y: '1° AÑO', t: 'Base + URE', s: 'Auditoría + AEA', c: '#0284C7' },
            { x: 126, y: '2° AÑO', t: 'Tecnologías', s: 'FV + CAD + Gantt', c: '#D97706' },
            { x: 236, y: '3° AÑO', t: 'Gestión y Ley', s: '27.424 + IPER + IoT', c: '#059669' },
            { x: 346, y: 'CIERRE', t: 'Defensa PP III', s: 'Proyecto Real', c: '#0F172A' },
          ].map((b, idx) => (
            <g key={b.y}>
              <rect x={b.x} y="42" width="96" height="90" rx="6" fill="#F8FAFC" stroke={b.c} strokeWidth="1.6" />
              <text x={b.x + 48} y="64" textAnchor="middle" fontSize="9" fontWeight="700" fill={b.c}>
                {b.y}
              </text>
              <text x={b.x + 48} y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">
                {b.t}
              </text>
              <text x={b.x + 48} y="106" textAnchor="middle" fontSize="8" fill="#475569">
                {b.s}
              </text>
              {idx < 3 && <line x1={b.x + 97} y1="87" x2={b.x + 109} y2="87" stroke="#475569" markerEnd="url(#arrow-slate)" />}
            </g>
          ))}
          <text x="230" y="160" textAnchor="middle" fontSize="9" fill="#475569">
            Síntesis real de los 3 años evaluada ante tribunal técnico
          </text>
        </g>
      );
  }
}
