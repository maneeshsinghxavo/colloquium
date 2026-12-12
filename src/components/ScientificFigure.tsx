import React from 'react';

interface ScientificFigureProps {
  type: 'pollinator-network' | 'watermark-lineage' | 'phonetic-spectrum';
}

export const ScientificFigure: React.FC<ScientificFigureProps> = ({ type }) => {
  if (type === 'pollinator-network') {
    return (
      <div className="w-full h-full bg-[#F4F1EA] flex flex-col justify-between p-4 select-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#57534E]">
          <span>FIG 5.1 · FORAGING GRAPH</span>
          <span>Δd = 35m vs 120m</span>
        </div>
        <svg viewBox="0 0 320 140" className="w-full h-32 my-1" aria-hidden="true">
          {/* Grid lines */}
          <line x1="20" y1="120" x2="300" y2="120" stroke="#D6D0C4" strokeWidth="1" />
          <line x1="20" y1="20" x2="20" y2="120" stroke="#D6D0C4" strokeWidth="1" />
          {/* Broken long-span arc */}
          <path
            d="M 45 95 Q 160 15 275 88"
            fill="none"
            stroke="#A8A092"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          {/* Connected stepping stone path */}
          <path
            d="M 45 95 L 105 68 L 165 78 L 222 52 L 275 88"
            fill="none"
            stroke="#1E3A8A"
            strokeWidth="1.75"
          />
          {/* Nodes */}
          {[
            { x: 45, y: 95, r: 5 },
            { x: 105, y: 68, r: 4 },
            { x: 165, y: 78, r: 4 },
            { x: 222, y: 52, r: 4.5 },
            { x: 275, y: 88, r: 5 },
          ].map((node, i) => (
            <g key={i}>
              <circle cx={node.x} cy={node.y} r={node.r} fill="#FAF8F4" stroke="#1E3A8A" strokeWidth="1.75" />
            </g>
          ))}
          <text x="150" y="34" fontSize="9" fill="#78716C" fontFamily="IBM Plex Mono, monospace" textAnchor="middle">
            &gt;55m gap (severed)
          </text>
          <text x="165" y="102" fontSize="9" fill="#1E3A8A" fontFamily="IBM Plex Mono, monospace" textAnchor="middle">
            35m stepping-stone relay
          </text>
        </svg>
        <div className="flex justify-between text-[11px] font-mono text-[#78716C] tabular-nums">
          <span>UV-Contrast: 4.6×</span>
          <span>Transit: 81%</span>
        </div>
      </div>
    );
  }

  if (type === 'watermark-lineage') {
    return (
      <div className="w-full h-full bg-[#F4F1EA] flex flex-col justify-between p-4 select-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#57534E]">
          <span>FIG 6.1 · WIRE-MOLD DRIFT</span>
          <span>1638–1662</span>
        </div>
        <svg viewBox="0 0 320 140" className="w-full h-32 my-1" aria-hidden="true">
          {/* Paper laid lines */}
          {[28, 44, 60, 76, 92, 108].map((y) => (
            <line key={y} x1="24" y1={y} x2="296" y2={y} stroke="#E2DDD2" strokeWidth="0.8" />
          ))}
          {/* Chain lines */}
          {[68, 132, 196, 260].map((x) => (
            <line key={x} x1={x} y1="18" x2={x} y2="120" stroke="#C5BEB0" strokeWidth="1.1" />
          ))}
          {/* Watermark crown contour */}
          <path
            d="M 138 82 C 138 56, 190 56, 190 82 L 184 94 L 144 94 Z"
            fill="none"
            stroke="#1C1917"
            strokeWidth="1.5"
          />
          <circle cx="164" cy="48" r="5" fill="none" stroke="#1E3A8A" strokeWidth="1.5" />
          {/* Drift measurement arrow */}
          <line x1="132" y1="106" x2="144" y2="106" stroke="#9A3412" strokeWidth="1.5" />
          <text x="164" y="114" fontSize="9" fill="#9A3412" fontFamily="IBM Plex Mono, monospace" textAnchor="middle">
            +0.30 mm / 8k dips
          </text>
        </svg>
        <div className="flex justify-between text-[11px] font-mono text-[#78716C] tabular-nums">
          <span>Chain Span: 24.2 mm</span>
          <span>Folio n=612</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#F4F1EA] flex flex-col justify-between p-4 select-none">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#57534E]">
        <span>FIG 7.1 · ARTICULATORY VELOCITY</span>
        <span>83 fps rt-MRI</span>
      </div>
      <svg viewBox="0 0 320 140" className="w-full h-32 my-1" aria-hidden="true">
        <line x1="24" y1="115" x2="296" y2="115" stroke="#D6D0C4" strokeWidth="1" />
        <line x1="24" y1="20" x2="24" y2="115" stroke="#D6D0C4" strokeWidth="1" />
        {/* Baseline bilingual */}
        <path
          d="M 24 95 C 65 95, 78 36, 118 38 C 155 40, 175 98, 214 96 C 248 94, 265 44, 296 46"
          fill="none"
          stroke="#A8A092"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />
        {/* Interpreter neutral parking */}
        <path
          d="M 24 72 C 62 72, 84 48, 122 50 C 160 52, 176 74, 214 72 C 248 70, 266 52, 296 54"
          fill="none"
          stroke="#1E3A8A"
          strokeWidth="1.8"
        />
        <text x="220" y="34" fontSize="9" fill="#1E3A8A" fontFamily="IBM Plex Mono, monospace">
          Interpreter (-28% travel)
        </text>
        <text x="220" y="106" fontSize="9" fill="#78716C" fontFamily="IBM Plex Mono, monospace">
          Control bilingual
        </text>
      </svg>
      <div className="flex justify-between text-[11px] font-mono text-[#78716C] tabular-nums">
        <span>Anticipation: -190 ms</span>
        <span>n=44</span>
      </div>
    </div>
  );
};
