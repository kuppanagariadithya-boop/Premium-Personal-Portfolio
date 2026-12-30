import type { ProjectItem } from '../data/portfolioData';

export function ProjectThumbnail({ type }: { type: ProjectItem['thumbnailType'] }) {
  return (
    <div className="relative w-full aspect-[16/10] bg-[#0B1120] overflow-hidden border-b border-slate-800/80">
      <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/12 via-transparent to-[#111827]/80" />

      {type === 'healthcare-dashboard' && (
        <svg viewBox="0 0 440 260" className="w-full h-full" aria-hidden="true">
          {/* Header Filter Bar */}
          <rect x="28" y="24" width="384" height="28" rx="6" fill="#111827" stroke="#1E293B" />
          <rect x="40" y="33" width="64" height="10" rx="3" fill="#3B82F6" fillOpacity="0.45" />
          <rect x="114" y="33" width="52" height="10" rx="3" fill="#1E293B" />
          <rect x="174" y="33" width="52" height="10" rx="3" fill="#1E293B" />
          <circle cx="392" cy="38" r="5" fill="#3B82F6" />

          {/* KPI Cards */}
          <rect x="28" y="64" width="118" height="54" rx="8" fill="#111827" stroke="#3B82F6" strokeOpacity="0.35" />
          <rect x="40" y="76" width="52" height="7" rx="2" fill="#64748B" />
          <rect x="40" y="92" width="68" height="13" rx="3" fill="#60A5FA" />

          <rect x="161" y="64" width="118" height="54" rx="8" fill="#111827" stroke="#3B82F6" strokeOpacity="0.35" />
          <rect x="173" y="76" width="58" height="7" rx="2" fill="#64748B" />
          <rect x="173" y="92" width="60" height="13" rx="3" fill="#93C5FD" />

          <rect x="294" y="64" width="118" height="54" rx="8" fill="#111827" stroke="#3B82F6" strokeOpacity="0.35" />
          <rect x="306" y="76" width="54" height="7" rx="2" fill="#64748B" />
          <rect x="306" y="92" width="66" height="13" rx="3" fill="#3B82F6" />

          {/* Trend Panel */}
          <rect x="28" y="130" width="246" height="106" rx="10" fill="#111827" stroke="#1E293B" />
          <g stroke="#1E293B" strokeWidth="1">
            <line x1="44" y1="162" x2="258" y2="162" />
            <line x1="44" y1="190" x2="258" y2="190" />
            <line x1="44" y1="218" x2="258" y2="218" />
          </g>
          <path
            d="M48 212 L84 196 L118 202 L152 170 L188 178 L222 150 L254 156"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="152" cy="170" r="4" fill="#60A5FA" />
          <circle cx="222" cy="150" r="4" fill="#60A5FA" />

          {/* Breakdown Panel */}
          <rect x="286" y="130" width="126" height="106" rx="10" fill="#111827" stroke="#1E293B" />
          <rect x="306" y="186" width="16" height="36" rx="3" fill="#1D4ED8" />
          <rect x="330" y="168" width="16" height="54" rx="3" fill="#3B82F6" />
          <rect x="354" y="152" width="16" height="70" rx="3" fill="#60A5FA" />
          <rect x="378" y="176" width="16" height="46" rx="3" fill="#2563EB" />
        </svg>
      )}

      {type === 'velocity-sports' && (
        <svg viewBox="0 0 440 260" className="w-full h-full" aria-hidden="true">
          {/* Top E-Commerce Nav */}
          <rect x="28" y="22" width="384" height="30" rx="6" fill="#111827" stroke="#1E293B" />
          <text x="44" y="41" fill="#F8FAFC" fontSize="11" fontWeight="700" fontFamily="Sora, sans-serif">
            VELOCITY
          </text>
          <rect x="140" y="32" width="44" height="9" rx="3" fill="#334155" />
          <rect x="194" y="32" width="44" height="9" rx="3" fill="#334155" />
          <rect x="248" y="32" width="44" height="9" rx="3" fill="#334155" />
          <rect x="346" y="29" width="52" height="16" rx="4" fill="#3B82F6" />

          {/* Sidebar Filters */}
          <rect x="28" y="64" width="96" height="172" rx="8" fill="#111827" stroke="#1E293B" />
          <rect x="40" y="78" width="54" height="8" rx="2" fill="#60A5FA" />
          <rect x="40" y="98" width="70" height="7" rx="2" fill="#334155" />
          <rect x="40" y="114" width="60" height="7" rx="2" fill="#334155" />
          <rect x="40" y="130" width="66" height="7" rx="2" fill="#334155" />
          <rect x="40" y="156" width="48" height="8" rx="2" fill="#60A5FA" />
          <rect x="40" y="176" width="22" height="16" rx="4" fill="#1E293B" stroke="#3B82F6" strokeOpacity="0.6" />
          <rect x="68" y="176" width="22" height="16" rx="4" fill="#1E293B" />
          <rect x="96" y="176" width="18" height="16" rx="4" fill="#1E293B" />

          {/* Product Cards */}
          {[
            { x: 136, y: 64 },
            { x: 278, y: 64 },
            { x: 136, y: 156 },
            { x: 278, y: 156 },
          ].map((card, i) => (
            <g key={i}>
              <rect x={card.x} y={card.y} width="134" height="80" rx="8" fill="#111827" stroke="#1E293B" />
              <rect x={card.x + 10} y={card.y + 10} width="46" height="60" rx="6" fill="#0B1120" stroke="#3B82F6" strokeOpacity="0.25" />
              <rect x={card.x + 66} y={card.y + 14} width="54" height="8" rx="2" fill="#E2E8F0" />
              <rect x={card.x + 66} y={card.y + 28} width="36" height="6" rx="2" fill="#60A5FA" />
              <rect x={card.x + 66} y={card.y + 48} width="56" height="18" rx="4" fill="#3B82F6" fillOpacity="0.85" />
            </g>
          ))}
        </svg>
      )}

      {type === 'sales-warehouse' && (
        <svg viewBox="0 0 440 260" className="w-full h-full" aria-hidden="true">
          {/* Star Schema Connectors */}
          <line x1="220" y1="130" x2="95" y2="62" stroke="#3B82F6" strokeOpacity="0.55" strokeWidth="1.75" />
          <line x1="220" y1="130" x2="345" y2="62" stroke="#3B82F6" strokeOpacity="0.55" strokeWidth="1.75" />
          <line x1="220" y1="130" x2="220" y2="206" stroke="#3B82F6" strokeOpacity="0.55" strokeWidth="1.75" />

          {/* Dimension: Customer */}
          <rect x="34" y="34" width="122" height="54" rx="8" fill="#111827" stroke="#60A5FA" strokeOpacity="0.55" />
          <text x="95" y="56" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            DIM_CUSTOMER
          </text>
          <text x="95" y="74" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="Inter, sans-serif">
            customer_id • region
          </text>

          {/* Dimension: Product */}
          <rect x="284" y="34" width="122" height="54" rx="8" fill="#111827" stroke="#60A5FA" strokeOpacity="0.55" />
          <text x="345" y="56" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            DIM_PRODUCT
          </text>
          <text x="345" y="74" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="Inter, sans-serif">
            product_id • category
          </text>

          {/* Fact Table */}
          <rect x="150" y="102" width="140" height="58" rx="10" fill="#1E3A8A" fillOpacity="0.45" stroke="#3B82F6" strokeWidth="2" />
          <text x="220" y="126" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            FACT_SALES
          </text>
          <text x="220" y="145" textAnchor="middle" fill="#BFDBFE" fontSize="9" fontFamily="Inter, sans-serif">
            cleaned • deduplicated
          </text>

          {/* Dimension: Date */}
          <rect x="159" y="182" width="122" height="50" rx="8" fill="#111827" stroke="#60A5FA" strokeOpacity="0.55" />
          <text x="220" y="203" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            DIM_DATE
          </text>
          <text x="220" y="220" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="Inter, sans-serif">
            day • month • year
          </text>
        </svg>
      )}

      {type === 'jarvis-assistant' && (
        <svg viewBox="0 0 440 260" className="w-full h-full" aria-hidden="true">
          {/* Concentric NLP Core */}
          <circle cx="220" cy="116" r="68" fill="none" stroke="#3B82F6" strokeOpacity="0.22" strokeWidth="1.5" />
          <circle cx="220" cy="116" r="48" fill="none" stroke="#60A5FA" strokeOpacity="0.4" strokeWidth="1.75" strokeDasharray="6 4" />
          <circle cx="220" cy="116" r="26" fill="#1E3A8A" fillOpacity="0.45" stroke="#3B82F6" strokeWidth="2" />
          <circle cx="220" cy="116" r="8" fill="#60A5FA" />

          {/* Signal Waves */}
          <path d="M72 116 Q98 84 124 116 T156 116" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
          <path d="M284 116 Q310 84 336 116 T368 116" fill="none" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />

          {/* Prompt / Response Pill */}
          <rect x="74" y="198" width="292" height="34" rx="8" fill="#111827" stroke="#1E293B" />
          <circle cx="94" cy="215" r="4" fill="#3B82F6" />
          <text x="108" y="219" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">
            nlp_engine.process_query() -&gt; ready
          </text>
        </svg>
      )}
    </div>
  );
}
