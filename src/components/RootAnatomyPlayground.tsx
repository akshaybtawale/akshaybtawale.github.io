import { useCallback, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ExternalLink,
  MoveHorizontal,
  RotateCcw,
  Search,
} from 'lucide-react';

type ViewerMode = 'curtain' | 'loupe';
type LayerId =
  | 'epidermis'
  | 'cortex'
  | 'endodermis'
  | 'stele'
  | 'metaxylem'
  | 'protoxylem';

interface TrendPair {
  raw: string;
  corrected: string;
}

interface NodeProfile {
  node: number;
  label: string;
  position: string;
  /** Relative raw outer radius (illustrative, matching N1 -> N4 increase in RxA) */
  rawOuterPx: number;
  /** Relative stele-to-root radius ratio (decreases from basal N1 to apical N4 so size-corrected SxA drops) */
  steleRatio: number;
  /** Schematic metaxylem vessel count (held at 5 across N1–N4; MX area declines via vessel radius) */
  mxCount: number;
  /** Relative metaxylem vessel radius (decreases from basal N1 to apical N4) */
  mxRadiusPx: number;
  /** Relative cortical ring count (reflects higher raw CA in apical nodes) */
  cortexRings: number;
  rxa: TrendPair;
  sxa: TrendPair;
  mx: TrendPair;
  csr: TrendPair;
  mccd: TrendPair;
}

interface LayerInfo {
  id: LayerId;
  name: string;
  swatch: string;
  role: string;
  focusFn: (geom: RootGeom) => { x: number; y: number };
}

interface RootGeom {
  outerRadiusPx: number;
  steleRadiusPx: number;
  ringRadii: number[];
  mxRadiusPx: number;
  metaxylemPositions: { x: number; y: number }[];
  protoxylemPositions: { x: number; y: number }[];
}

const CX = 180;
const CY = 180;
const VIEW_SIZE = 360;
const REFERENCE_RADIUS_PX = 114;
const LOUPE_RADIUS = 54;
const LOUPE_ZOOM = 1.85;

const PROTOXYLEM_COUNT = 12;

/**
 * Directional field-trial profiles grounded in:
 * Tawale AB et al. (2026), bioRxiv 2026.11.16.766962 (doi:10.64898/2026.11.16.766962).
 * Exact raw means/slopes are omitted; mxCount is held constant at 5 across N1–N4
 * while decreasing mxRadiusPx reflects the decline in metaxylem area.
 */
const nodeProfiles: NodeProfile[] = [
  {
    node: 1,
    label: 'N1',
    position: 'Basal node',
    rawOuterPx: 92,
    steleRatio: 0.45,
    mxCount: 5,
    mxRadiusPx: 8.2,
    cortexRings: 2,
    rxa: { raw: 'Smallest', corrected: 'Fixed' },
    sxa: { raw: 'Slightly smaller', corrected: 'Largest' },
    mx: { raw: 'Largest', corrected: 'Largest' },
    csr: { raw: 'Lowest', corrected: 'Lowest' },
    mccd: { raw: 'Smaller', corrected: 'No clear change' },
  },
  {
    node: 2,
    label: 'N2',
    position: 'Lower-mid node',
    rawOuterPx: 106,
    steleRatio: 0.4,
    mxCount: 5,
    mxRadiusPx: 7.4,
    cortexRings: 3,
    rxa: { raw: 'Intermediate', corrected: 'Fixed' },
    sxa: { raw: 'Intermediate', corrected: 'Intermediate' },
    mx: { raw: 'Intermediate', corrected: 'Intermediate' },
    csr: { raw: 'Intermediate', corrected: 'Intermediate' },
    mccd: { raw: 'Intermediate', corrected: 'No clear change' },
  },
  {
    node: 3,
    label: 'N3',
    position: 'Upper-mid node',
    rawOuterPx: 120,
    steleRatio: 0.35,
    mxCount: 5,
    mxRadiusPx: 6.5,
    cortexRings: 3,
    rxa: { raw: 'Intermediate', corrected: 'Fixed' },
    sxa: { raw: 'Intermediate', corrected: 'Intermediate' },
    mx: { raw: 'Intermediate', corrected: 'Intermediate' },
    csr: { raw: 'Intermediate', corrected: 'Intermediate' },
    mccd: { raw: 'Intermediate', corrected: 'No clear change' },
  },
  {
    node: 4,
    label: 'N4',
    position: 'Apical node',
    rawOuterPx: 134,
    steleRatio: 0.31,
    mxCount: 5,
    mxRadiusPx: 5.7,
    cortexRings: 4,
    rxa: { raw: 'Largest', corrected: 'Fixed' },
    sxa: { raw: 'Slightly larger', corrected: 'Smallest' },
    mx: { raw: 'Smallest', corrected: 'Smallest' },
    csr: { raw: 'Highest', corrected: 'Highest' },
    mccd: { raw: 'Larger', corrected: 'No clear change' },
  },
];

interface WhorlSpec {
  nodeIdx: number;
  label: string;
  crownY: number;
  leftPath: string;
  rightPath: string;
  cutX: number;
  cutY: number;
  labelSide: 'left' | 'right';
}

/**
 * Main-culm nodal whorls arranged from basal N1 (lowest, near buried seed)
 * to apical N4 (highest, nearest soil surface), each with a 2 cm excision point.
 */
const nodalWhorls: WhorlSpec[] = [
  {
    nodeIdx: 0,
    label: 'N1',
    crownY: 162,
    leftPath: 'M 110 162 Q 92 204 82 268',
    rightPath: 'M 110 162 Q 128 204 138 268',
    cutX: 124,
    cutY: 196,
    labelSide: 'left',
  },
  {
    nodeIdx: 1,
    label: 'N2',
    crownY: 136,
    leftPath: 'M 110 136 Q 78 176 58 250',
    rightPath: 'M 110 136 Q 142 176 162 250',
    cutX: 138,
    cutY: 174,
    labelSide: 'right',
  },
  {
    nodeIdx: 2,
    label: 'N3',
    crownY: 110,
    leftPath: 'M 110 110 Q 64 146 38 222',
    rightPath: 'M 110 110 Q 156 146 182 222',
    cutX: 149,
    cutY: 146,
    labelSide: 'left',
  },
  {
    nodeIdx: 3,
    label: 'N4',
    crownY: 86,
    leftPath: 'M 110 86 Q 52 114 22 184',
    rightPath: 'M 110 86 Q 168 114 198 184',
    cutX: 156,
    cutY: 115,
    labelSide: 'right',
  },
];

function NodalArchitectureSchematic({
  nodeIdx,
  onSelectNode,
}: {
  nodeIdx: number;
  onSelectNode: (idx: number) => void;
}) {
  const activeWhorl = nodalWhorls[nodeIdx];
  const activeProfile = nodeProfiles[nodeIdx];

  return (
    <figure className="flex flex-col justify-between overflow-hidden rounded-2xl border border-linen bg-botanical-950 p-4 text-ivory dark:border-botanical-700 lg:col-span-3 sm:p-5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-mono text-[11px] font-medium text-wheat-light">
          Crown Position
        </span>
        <span className="font-mono text-[11px] text-ivory/65">
          Click N1–N4
        </span>
      </div>

      <div className="my-3 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 220 310"
          className="h-auto w-full max-w-[260px]"
          role="group"
          aria-label={`Wheat crown root architecture schematic highlighting main-culm nodal position ${activeProfile.label} (${activeProfile.position}) with 2 cm excision point`}
        >
          <defs>
            <linearGradient id="archSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B3E31" />
              <stop offset="100%" stopColor="#142C23" />
            </linearGradient>
            <linearGradient id="archSoil" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#13221B" />
              <stop offset="100%" stopColor="#0A120E" />
            </linearGradient>
          </defs>

          {/* Sky / shoot zone above soil surface */}
          <rect width="220" height="62" rx="10" fill="url(#archSky)" />
          {/* Soil zone below surface */}
          <rect y="62" width="220" height="248" fill="url(#archSoil)" />
          <line
            x1="0"
            y1="62"
            x2="220"
            y2="62"
            stroke="#D2C7AE"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            opacity="0.72"
          />
          <text
            x="10"
            y="54"
            fontFamily="JetBrains Mono, monospace"
            fontSize="7.5"
            fill="#B6BFB8"
            opacity="0.85"
          >
            SOIL LINE
          </text>

          {/* Subtle depth guide lines */}
          <g stroke="#F3F1EA" strokeOpacity="0.06" strokeDasharray="3 5">
            <line x1="12" y1="124" x2="208" y2="124" />
            <line x1="12" y1="194" x2="208" y2="194" />
            <line x1="12" y1="264" x2="208" y2="264" />
          </g>

          {/* Main culm rising above soil */}
          <path
            d="M 110 184 L 110 8"
            stroke="#66A98C"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.48"
          />
          {/* Subtle leaf bases emerging at soil level */}
          <path
            d="M 108 58 Q 88 38 72 22"
            stroke="#66A98C"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d="M 112 50 Q 134 32 150 18"
            stroke="#66A98C"
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
            opacity="0.5"
          />

          {/* Descending seminal roots below buried seed */}
          <g
            stroke="#6DA88E"
            strokeWidth="1.3"
            fill="none"
            strokeLinecap="round"
            opacity="0.34"
          >
            <path d="M 107 194 Q 100 232 95 288" />
            <path d="M 110 196 Q 111 238 110 294" />
            <path d="M 113 194 Q 120 232 125 288" />
          </g>

          {/* Buried wheat seed (caryopsis) below soil surface */}
          <ellipse
            cx="110"
            cy="187"
            rx="8"
            ry="6"
            fill="#9C7A33"
            fillOpacity="0.45"
            stroke="#E2B85E"
            strokeWidth="1"
            opacity="0.72"
          />
          <text
            x="110"
            y="302"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="7"
            fill="#B6BFB8"
            opacity="0.65"
          >
            Seminal axes
          </text>

          {/* Inactive nodal whorls rendered first so active whorl layers cleanly on top */}
          {nodalWhorls.map((whorl) => {
            const active = whorl.nodeIdx === nodeIdx;
            if (active) return null;
            return (
              <g
                key={whorl.label}
                onClick={() => onSelectNode(whorl.nodeIdx)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Select main-culm node ${whorl.label}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectNode(whorl.nodeIdx);
                  }
                }}
              >
                <path
                  d={whorl.leftPath}
                  fill="none"
                  stroke="#4C7D69"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  opacity="0.52"
                />
                <path
                  d={whorl.rightPath}
                  fill="none"
                  stroke="#4C7D69"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  opacity="0.52"
                />
                {/* Larger invisible hit target for easy click/tap */}
                <circle cx="110" cy={whorl.crownY} r="11" fill="transparent" />
                <circle
                  cx="110"
                  cy={whorl.crownY}
                  r="4"
                  fill="#193328"
                  stroke="#6FA98F"
                  strokeWidth="1.2"
                  opacity="0.85"
                />
                <text
                  x={whorl.labelSide === 'left' ? 88 : 132}
                  y={whorl.crownY + 3}
                  textAnchor={whorl.labelSide === 'left' ? 'end' : 'start'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8.5"
                  fill="#B6BFB8"
                  opacity="0.72"
                >
                  {whorl.label}
                </text>
              </g>
            );
          })}

          {/* Active nodal whorl highlighted in luminous wheat gold */}
          <g className="transition-all duration-300">
            <path
              d={activeWhorl.leftPath}
              fill="none"
              stroke="#E2B85E"
              strokeWidth="3.6"
              strokeLinecap="round"
              opacity="0.96"
            />
            <path
              d={activeWhorl.rightPath}
              fill="none"
              stroke="#E2B85E"
              strokeWidth="3.6"
              strokeLinecap="round"
              opacity="0.96"
            />
            {/* Active crown node junction */}
            <circle
              cx="110"
              cy={activeWhorl.crownY}
              r="7.5"
              fill="#E2B85E"
              fillOpacity="0.2"
              stroke="#E2B85E"
              strokeWidth="1.2"
            />
            <circle
              cx="110"
              cy={activeWhorl.crownY}
              r="4.2"
              fill="#F6ECD4"
              stroke="#E2B85E"
              strokeWidth="1.5"
            />
            <text
              x={activeWhorl.labelSide === 'left' ? 86 : 134}
              y={activeWhorl.crownY + 3}
              textAnchor={activeWhorl.labelSide === 'left' ? 'end' : 'start'}
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              fontWeight="700"
              fill="#F6ECD4"
            >
              {activeWhorl.label}
            </text>

            {/* 2 cm standardized excision ring moving onto the active node */}
            <circle
              cx={activeWhorl.cutX}
              cy={activeWhorl.cutY}
              r="8.5"
              fill="#0C1411"
              fillOpacity="0.65"
              stroke="#F6ECD4"
              strokeWidth="1.4"
              strokeDasharray="3 2"
            />
            <line
              x1={activeWhorl.cutX + 8.5}
              y1={activeWhorl.cutY}
              x2="206"
              y2={activeWhorl.cutY}
              stroke="#F6ECD4"
              strokeWidth="0.9"
              opacity="0.72"
            />
            <text
              x="208"
              y={activeWhorl.cutY - 4}
              textAnchor="end"
              fontFamily="JetBrains Mono, monospace"
              fontSize="7"
              fill="#F6ECD4"
            >
              2 cm
            </text>
          </g>
        </svg>
      </div>

      <figcaption className="border-t border-white/10 pt-3 text-xs leading-relaxed text-ivory/75">
        <span className="font-medium text-wheat-light">
          {activeProfile.label} · {activeProfile.position}
        </span>
        <span className="block text-[11px] text-ivory/60">
          Basal (N1) → Apical (N4) · Buried seed below soil line
        </span>
      </figcaption>
    </figure>
  );
}

function computeRootGeometry(
  profile: NodeProfile,
  mode: 'raw' | 'corrected'
): RootGeom {
  const outerRadiusPx =
    mode === 'raw' ? profile.rawOuterPx : REFERENCE_RADIUS_PX;
  const steleRadiusPx = outerRadiusPx * profile.steleRatio;
  const cortexSpan = outerRadiusPx - steleRadiusPx;

  const ringRadii = Array.from({ length: profile.cortexRings }, (_, i) => {
    return steleRadiusPx + (cortexSpan * (i + 1)) / (profile.cortexRings + 1);
  });

  const xylemRingPx = steleRadiusPx * 0.56;
  const mxScaleFactor =
    mode === 'raw' ? 1 : REFERENCE_RADIUS_PX / profile.rawOuterPx;
  const mxRadiusPx = Math.max(
    4.3,
    Math.min(9.5, profile.mxRadiusPx * mxScaleFactor)
  );

  const metaxylemPositions = Array.from({ length: profile.mxCount }, (_, i) => {
    const angle = (i * Math.PI * 2) / profile.mxCount - Math.PI / 2;
    return {
      x: CX + Math.cos(angle) * xylemRingPx,
      y: CY + Math.sin(angle) * xylemRingPx,
    };
  });

  const protoxylemPositions = Array.from({ length: PROTOXYLEM_COUNT }, (_, i) => {
    const angle = (i * Math.PI * 2) / PROTOXYLEM_COUNT - Math.PI / 2;
    return {
      x: CX + Math.cos(angle) * steleRadiusPx * 0.82,
      y: CY + Math.sin(angle) * steleRadiusPx * 0.82,
    };
  });

  return {
    outerRadiusPx,
    steleRadiusPx,
    ringRadii,
    mxRadiusPx,
    metaxylemPositions,
    protoxylemPositions,
  };
}

const anatomicalLayers: LayerInfo[] = [
  {
    id: 'epidermis',
    name: 'Epidermis & Exodermis',
    swatch: '#82C4A5',
    role: 'Outer cell layers. The exodermis can form a barrier to water and ions.',
    focusFn: (g) => ({ x: CX, y: CY - g.outerRadiusPx + 3 }),
  },
  {
    id: 'cortex',
    name: 'Cortex',
    swatch: '#4C8A72',
    role: 'Ground tissue between the epidermis and the stele. Its raw area rises strongly from N1 to N4.',
    focusFn: (g) => ({
      x: CX + (g.steleRadiusPx + (g.outerRadiusPx - g.steleRadiusPx) * 0.52),
      y: CY,
    }),
  },
  {
    id: 'endodermis',
    name: 'Endodermis',
    swatch: '#E2B85E',
    role: 'Innermost cortical layer around the stele, with suberin and lignin in its walls. It limits water and ion movement.',
    focusFn: (g) => ({ x: CX + g.steleRadiusPx, y: CY }),
  },
  {
    id: 'stele',
    name: 'Stele (SxA)',
    swatch: '#B88628',
    role: 'Central vascular cylinder housing xylem and phloem; retains smaller area on apical nodes after size correction.',
    focusFn: () => ({ x: CX, y: CY }),
  },
  {
    id: 'metaxylem',
    name: 'Metaxylem Vessels',
    swatch: '#F6ECD4',
    role: 'Wide axial water-conducting conduits; total MX area declines progressively from basal (N1) to apical (N4) nodes.',
    focusFn: (g) => g.metaxylemPositions[0] ?? { x: CX, y: CY - 16 },
  },
  {
    id: 'protoxylem',
    name: 'Protoxylem Poles',
    swatch: '#E2B85E',
    role: 'Peripheral early-maturing xylem poles arranged around the outer rim of the vascular cylinder.',
    focusFn: (g) => g.protoxylemPositions[0] ?? { x: CX + 14, y: CY - 18 },
  },
];

function detectLayerAtPoint(x: number, y: number, geom: RootGeom): LayerId {
  const dx = x - CX;
  const dy = y - CY;
  const dist = Math.hypot(dx, dy);

  for (const mx of geom.metaxylemPositions) {
    if (Math.hypot(x - mx.x, y - mx.y) <= geom.mxRadiusPx + 5) {
      return 'metaxylem';
    }
  }
  for (const px of geom.protoxylemPositions) {
    if (Math.hypot(x - px.x, y - px.y) <= 7.5) {
      return 'protoxylem';
    }
  }
  if (Math.abs(dist - geom.steleRadiusPx) <= 6.5) {
    return 'endodermis';
  }
  if (dist < geom.steleRadiusPx) {
    return 'stele';
  }
  if (dist >= geom.outerRadiusPx - 9 && dist <= geom.outerRadiusPx + 9) {
    return 'epidermis';
  }
  if (dist < geom.outerRadiusPx) {
    return 'cortex';
  }
  return 'epidermis';
}

function RootSectionArt({
  geom,
  variant,
  highlightLayer,
}: {
  geom: RootGeom;
  variant: 'raw' | 'corrected';
  highlightLayer?: LayerId | null;
}) {
  const isHl = (id: LayerId) => highlightLayer === id;
  const dim = (id: LayerId) =>
    highlightLayer && highlightLayer !== id ? 0.42 : 1;

  const isCorrected = variant === 'corrected';
  const epidermisStroke = isCorrected ? '#9AD6BA' : '#82C4A5';
  const steleStroke = isCorrected ? '#F0C971' : '#E2B85E';

  return (
    <g>
      {/* Reference common RxA dashed circle */}
      <circle
        cx={CX}
        cy={CY}
        r={REFERENCE_RADIUS_PX}
        fill="none"
        stroke="#F3F1EA"
        strokeWidth="1"
        strokeDasharray="3 5"
        opacity={isCorrected ? 0.55 : 0.25}
      />

      {/* Outer epidermis & exodermis */}
      <circle
        cx={CX}
        cy={CY}
        r={geom.outerRadiusPx}
        fill="#153226"
        stroke={epidermisStroke}
        strokeWidth={isHl('epidermis') ? 4.2 : 2.8}
        opacity={
          highlightLayer && !isHl('epidermis') && !isHl('cortex') ? 0.65 : 1
        }
        className="transition-all duration-300"
      />
      <circle
        cx={CX}
        cy={CY}
        r={Math.max(12, geom.outerRadiusPx - 6)}
        fill="none"
        stroke="#5D997E"
        strokeWidth={isHl('epidermis') ? 1.8 : 1.1}
        strokeDasharray="5 3"
        opacity={dim('epidermis')}
        className="transition-all duration-300"
      />

      {/* Cortical parenchyma guide rings */}
      <g
        fill="none"
        stroke={isHl('cortex') ? '#74BD9D' : '#3A6E59'}
        strokeWidth={isHl('cortex') ? 1.5 : 1}
        strokeDasharray="4 4"
        opacity={highlightLayer ? (isHl('cortex') ? 0.95 : 0.35) : 0.8}
      >
        {geom.ringRadii.map((r, idx) => (
          <circle
            key={idx}
            cx={CX}
            cy={CY}
            r={r}
            className="transition-all duration-300"
          />
        ))}
      </g>

      {/* Delicate radial cortical cell-file guides */}
      <g
        stroke={isHl('cortex') ? '#6FB596' : '#335E4D'}
        strokeWidth={isHl('cortex') ? 0.95 : 0.7}
        opacity={highlightLayer ? (isHl('cortex') ? 0.72 : 0.24) : 0.48}
      >
        {Array.from({ length: 24 }, (_, i) => {
          const angle = (i * 15 * Math.PI) / 180;
          const x1 = CX + Math.cos(angle) * (geom.steleRadiusPx + 2.5);
          const y1 = CY + Math.sin(angle) * (geom.steleRadiusPx + 2.5);
          const x2 = CX + Math.cos(angle) * (geom.outerRadiusPx - 7);
          const y2 = CY + Math.sin(angle) * (geom.outerRadiusPx - 7);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              className="transition-all duration-300"
            />
          );
        })}
      </g>

      {/* Endodermis & stele */}
      <circle
        cx={CX}
        cy={CY}
        r={geom.steleRadiusPx}
        fill="#1A3A2E"
        stroke={steleStroke}
        strokeWidth={isHl('endodermis') ? 4.2 : 2.6}
        opacity={
          highlightLayer &&
          !isHl('endodermis') &&
          !isHl('stele') &&
          !isHl('metaxylem') &&
          !isHl('protoxylem')
            ? 0.55
            : 1
        }
        className="transition-all duration-300"
      />
      <circle
        cx={CX}
        cy={CY}
        r={Math.max(8, geom.steleRadiusPx - 4.5)}
        fill={isHl('stele') ? '#204938' : '#11271F'}
        stroke="#B88628"
        strokeWidth={isHl('stele') ? 1.5 : 0.9}
        strokeDasharray="3 2"
        className="transition-all duration-300"
      />

      {/* Metaxylem vessels */}
      <g
        fill="#0C1411"
        stroke="#F6ECD4"
        strokeWidth={isHl('metaxylem') ? 2.8 : 1.9}
        opacity={highlightLayer ? (isHl('metaxylem') ? 1 : 0.36) : 1}
      >
        {geom.metaxylemPositions.map((pos, idx) => (
          <circle
            key={idx}
            cx={pos.x}
            cy={pos.y}
            r={geom.mxRadiusPx}
            className="transition-all duration-300"
          />
        ))}
      </g>

      {/* Protoxylem poles */}
      <g
        fill={isHl('protoxylem') ? '#FFF0C2' : '#E2B85E'}
        opacity={highlightLayer ? (isHl('protoxylem') ? 1 : 0.35) : 1}
      >
        {geom.protoxylemPositions.map((pos, idx) => (
          <circle
            key={idx}
            cx={pos.x}
            cy={pos.y}
            r={isHl('protoxylem') ? 3.5 : 2.4}
            className="transition-all duration-300"
          />
        ))}
      </g>
    </g>
  );
}

export function RootAnatomyPlayground() {
  const [nodeIdx, setNodeIdx] = useState(0); // 0..3 => N1..N4
  const [viewerMode, setViewerMode] = useState<ViewerMode>('curtain');
  const [splitPct, setSplitPct] = useState(50);
  const [draggingSplit, setDraggingSplit] = useState(false);

  const [loupePos, setLoupePos] = useState<{ x: number; y: number } | null>(
    null
  );
  const [activeLayerId, setActiveLayerId] = useState<LayerId>('metaxylem');
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const profile = nodeProfiles[nodeIdx];
  const rawGeom = useMemo(() => computeRootGeometry(profile, 'raw'), [profile]);
  const correctedGeom = useMemo(
    () => computeRootGeometry(profile, 'corrected'),
    [profile]
  );

  const activeLayer =
    anatomicalLayers.find((layer) => layer.id === activeLayerId) ??
    anatomicalLayers[0];

  const toSvgCoords = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const x = ((clientX - rect.left) / rect.width) * VIEW_SIZE;
    const y = ((clientY - rect.top) / rect.height) * VIEW_SIZE;
    return {
      x: Math.max(0, Math.min(VIEW_SIZE, x)),
      y: Math.max(0, Math.min(VIEW_SIZE, y)),
    };
  }, []);

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(4, Math.min(96, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (viewerMode === 'curtain') {
      setDraggingSplit(true);
      e.currentTarget.setPointerCapture(e.pointerId);
      updateSplitFromClientX(e.clientX);
    } else {
      const pt = toSvgCoords(e.clientX, e.clientY);
      if (pt) {
        setLoupePos(pt);
        setActiveLayerId(detectLayerAtPoint(pt.x, pt.y, rawGeom));
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (viewerMode === 'curtain') {
      if (draggingSplit) {
        updateSplitFromClientX(e.clientX);
      }
      return;
    }
    const pt = toSvgCoords(e.clientX, e.clientY);
    if (pt) {
      setLoupePos(pt);
      setActiveLayerId(detectLayerAtPoint(pt.x, pt.y, rawGeom));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (draggingSplit) {
      setDraggingSplit(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handleSelectLayer = (layer: LayerInfo) => {
    setActiveLayerId(layer.id);
    setLoupePos(layer.focusFn(rawGeom));
  };

  const splitX = (splitPct / 100) * VIEW_SIZE;
  const effectiveLoupe = loupePos ?? activeLayer.focusFn(rawGeom);

  return (
    <section
      id="anatomy-lab"
      aria-label="Interactive wheat nodal root architecture, microscope curtain, and anatomy loupe"
      className="border-b border-linen/80 py-16 transition-colors duration-200 dark:border-botanical-800 sm:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-wheat dark:text-wheat-light">
              Interactive Plate · Nodal Root Allometry
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink dark:text-ivory sm:text-[2rem]">
              Raw vs. Size-Corrected Microscope Plate
            </h2>
          </div>
          <p className="hidden max-w-md text-sm leading-relaxed text-ink-muted dark:text-ivory-muted md:block">
            {viewerMode === 'curtain'
              ? 'Slide across nodes N1–N4 to locate each whorl on the crown schematic and drag the divider between raw and size-corrected traits.'
              : 'Hover across the plate—or pick any tissue layer below—to inspect anatomical structure under the optical loupe.'}
          </p>
        </div>

        {/* Mobile Compact Summary + Expand Toggle */}
        <div className="mt-5 rounded-xl border border-linen bg-white/70 p-4 dark:border-botanical-800 dark:bg-botanical-900/50 md:hidden">
          <p className="text-sm leading-relaxed text-ink-muted dark:text-ivory-muted">
            Interactive crown schematic, split-curtain comparator, and optical
            loupe illustrating how wheat nodal root anatomy shifts from basal
            (N1) to apical (N4) whorls before and after size correction.
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setMobileExpanded((prev) => !prev)}
              aria-expanded={mobileExpanded}
              className="inline-flex items-center gap-1.5 rounded-lg border border-forest/35 bg-white px-3 py-1.5 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-forest/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:border-wheat-light/35 dark:bg-botanical-900 dark:text-wheat-light dark:hover:border-wheat-light dark:focus-visible:outline-wheat-light"
            >
              {mobileExpanded ? 'Hide interactive plate' : 'Open interactive plate'}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  mobileExpanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <span className="text-[11px] italic text-ink-muted/85 dark:text-ivory-muted/80">
              Best viewed on desktop
            </span>
          </div>
        </div>

        <div className={mobileExpanded ? 'block' : 'hidden md:block'}>
        {/* Shared Controls: Node N1-N4 & Viewer Mode Switch */}
        <div className="mt-6 rounded-2xl border border-linen bg-white/85 p-4 backdrop-blur-[2px] dark:border-botanical-700 dark:bg-botanical-900/90 md:mt-8 sm:px-6 sm:py-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <label
                htmlFor="nodal-position-slider"
                className="text-sm font-medium text-ink dark:text-ivory"
              >
                Main-culm node
              </label>
              <div
                className="flex items-center gap-1 rounded-lg border border-linen bg-parchment/70 p-1 dark:border-botanical-700 dark:bg-botanical-950/60"
                role="tablist"
                aria-label="Select wheat nodal root position"
              >
                {nodeProfiles.map((np, idx) => {
                  const active = idx === nodeIdx;
                  return (
                    <button
                      key={np.label}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setNodeIdx(idx)}
                      className={`whitespace-nowrap rounded-md px-3 py-1 font-mono text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:focus-visible:outline-wheat-light ${
                        active
                          ? 'bg-forest text-white dark:bg-wheat-bright dark:text-botanical-950'
                          : 'text-ink-muted hover:text-ink dark:text-ivory-muted dark:hover:text-ivory'
                      }`}
                    >
                      {np.label}
                    </button>
                  );
                })}
              </div>
              <span className="font-mono text-xs text-forest dark:text-wheat-light">
                {profile.position}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Curtain vs Loupe segmented switch */}
              <div
                className="flex items-center gap-1 rounded-lg border border-linen bg-parchment/70 p-1 dark:border-botanical-700 dark:bg-botanical-950/60"
                role="group"
                aria-label="Microscope viewer mode"
              >
                <button
                  type="button"
                  onClick={() => setViewerMode('curtain')}
                  aria-pressed={viewerMode === 'curtain'}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:focus-visible:outline-wheat-light ${
                    viewerMode === 'curtain'
                      ? 'bg-forest text-white dark:bg-wheat-bright dark:text-botanical-950'
                      : 'text-ink-muted hover:text-ink dark:text-ivory-muted dark:hover:text-ivory'
                  }`}
                >
                  <MoveHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  Compare Curtain
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewerMode('loupe');
                    setLoupePos(activeLayer.focusFn(rawGeom));
                  }}
                  aria-pressed={viewerMode === 'loupe'}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:focus-visible:outline-wheat-light ${
                    viewerMode === 'loupe'
                      ? 'bg-forest text-white dark:bg-wheat-bright dark:text-botanical-950'
                      : 'text-ink-muted hover:text-ink dark:text-ivory-muted dark:hover:text-ivory'
                  }`}
                >
                  <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  Anatomy Loupe
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setNodeIdx(0);
                  setSplitPct(50);
                  setLoupePos(null);
                  setActiveLayerId('metaxylem');
                }}
                aria-label="Reset microscope plate"
                className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-ink-muted transition-colors hover:text-forest dark:text-ivory-muted dark:hover:text-wheat-light"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          <input
            id="nodal-position-slider"
            type="range"
            min={0}
            max={3}
            step={1}
            value={nodeIdx}
            onChange={(e) => setNodeIdx(parseInt(e.target.value, 10))}
            className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-linen accent-forest dark:bg-botanical-700 dark:accent-wheat-bright"
          />
        </div>

        {/* 3-Column Editorial Plate: Root Crown Architecture + Microscope Field + Summary */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Interactive Wheat Crown Root Architecture Schematic */}
          <NodalArchitectureSchematic
            nodeIdx={nodeIdx}
            onSelectNode={setNodeIdx}
          />

          {/* Center: Interactive Microscope Field */}
          <figure className="flex flex-col overflow-hidden rounded-2xl border border-linen bg-botanical-950 p-4 text-ivory dark:border-botanical-700 lg:col-span-5 sm:p-5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-mono text-wheat-light">
                {viewerMode === 'curtain'
                  ? 'Raw  ⇄  Size-corrected'
                  : `Loupe · ${activeLayer.name}`}
              </span>
              <span className="font-mono tabular-nums text-ivory/70">
                {profile.label}
              </span>
            </div>

            <div className="relative my-3 flex flex-1 items-center justify-center">
              <svg
                ref={svgRef}
                viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onPointerLeave={() => {
                  setDraggingSplit(false);
                }}
                role="img"
                aria-label={
                  viewerMode === 'curtain'
                    ? `Interactive split comparison of raw and size-corrected wheat nodal root cross-section at ${profile.label}`
                    : `Interactive magnified wheat nodal root cross-section showing ${activeLayer.name}`
                }
                className={`aspect-square w-full max-w-[430px] touch-none select-none rounded-xl ${
                  viewerMode === 'curtain'
                    ? 'cursor-ew-resize'
                    : 'cursor-crosshair'
                }`}
              >
                <defs>
                  <radialGradient id="plateFieldBg" cx="50%" cy="50%" r="58%">
                    <stop offset="0%" stopColor="#1B3E31" />
                    <stop offset="68%" stopColor="#111E18" />
                    <stop offset="100%" stopColor="#0B1310" />
                  </radialGradient>

                  <clipPath id="curtainLeftClip">
                    <rect x={0} y={0} width={splitX} height={VIEW_SIZE} />
                  </clipPath>
                  <clipPath id="curtainRightClip">
                    <rect
                      x={splitX}
                      y={0}
                      width={VIEW_SIZE - splitX}
                      height={VIEW_SIZE}
                    />
                  </clipPath>

                  <clipPath id="loupeLensClip">
                    <circle
                      cx={effectiveLoupe.x}
                      cy={effectiveLoupe.y}
                      r={LOUPE_RADIUS}
                    />
                  </clipPath>
                </defs>

                {/* Darkfield UV backdrop */}
                <rect
                  width={VIEW_SIZE}
                  height={VIEW_SIZE}
                  rx="14"
                  fill="url(#plateFieldBg)"
                />

                {/* Subtle archival scale reticle */}
                <g stroke="#F3F1EA" strokeOpacity="0.07" strokeWidth="1">
                  <line x1={CX} y1="14" x2={CX} y2={VIEW_SIZE - 14} />
                  <line x1="14" y1={CY} x2={VIEW_SIZE - 14} y2={CY} />
                </g>

                {viewerMode === 'curtain' ? (
                  <>
                    {/* Left half: Raw traits */}
                    <g clipPath="url(#curtainLeftClip)">
                      <RootSectionArt geom={rawGeom} variant="raw" />
                      <text
                        x="14"
                        y="26"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="10"
                        fontWeight="600"
                        fill="#82C4A5"
                      >
                        RAW
                      </text>
                      <text
                        x="14"
                        y="39"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontSize="9"
                        fill="#F3F1EA"
                        opacity="0.72"
                      >
                        {profile.rxa.raw} RxA
                      </text>
                    </g>

                    {/* Right half: Size-corrected */}
                    <g clipPath="url(#curtainRightClip)">
                      <RootSectionArt
                        geom={correctedGeom}
                        variant="corrected"
                      />
                      <text
                        x={VIEW_SIZE - 14}
                        y="26"
                        textAnchor="end"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="10"
                        fontWeight="600"
                        fill="#E2B85E"
                      >
                        SIZE-CORRECTED
                      </text>
                      <text
                        x={VIEW_SIZE - 14}
                        y="39"
                        textAnchor="end"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontSize="9"
                        fill="#F3F1EA"
                        opacity="0.72"
                      >
                        Common ref. RxA
                      </text>
                    </g>

                    {/* Draggable split curtain hairline & brass handle */}
                    <line
                      x1={splitX}
                      y1={0}
                      x2={splitX}
                      y2={VIEW_SIZE}
                      stroke="#E2B85E"
                      strokeWidth="1.6"
                    />
                    <g transform={`translate(${splitX}, ${CY})`}>
                      <circle
                        r="16"
                        fill="#0C1411"
                        stroke="#E2B85E"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M -6 0 L -2.5 -3.5 M -6 0 L -2.5 3.5 M 6 0 L 2.5 -3.5 M 6 0 L 2.5 3.5"
                        fill="none"
                        stroke="#F6ECD4"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  </>
                ) : (
                  <>
                    {/* Base cross-section */}
                    <RootSectionArt
                      geom={rawGeom}
                      variant="raw"
                      highlightLayer={activeLayerId}
                    />

                    {/* Optical Loupe Magnifier Lens */}
                    <g clipPath="url(#loupeLensClip)">
                      <rect
                        width={VIEW_SIZE}
                        height={VIEW_SIZE}
                        fill="#0D1914"
                      />
                      <g
                        transform={`translate(${effectiveLoupe.x}, ${effectiveLoupe.y}) scale(${LOUPE_ZOOM}) translate(${-effectiveLoupe.x}, ${-effectiveLoupe.y})`}
                      >
                        <RootSectionArt
                          geom={rawGeom}
                          variant="raw"
                          highlightLayer={activeLayerId}
                        />
                      </g>
                    </g>

                    {/* Lens Brass Bezel & Precision Crosshair */}
                    <circle
                      cx={effectiveLoupe.x}
                      cy={effectiveLoupe.y}
                      r={LOUPE_RADIUS}
                      fill="none"
                      stroke="#E2B85E"
                      strokeWidth="2.2"
                    />
                    <circle
                      cx={effectiveLoupe.x}
                      cy={effectiveLoupe.y}
                      r={LOUPE_RADIUS - 3.5}
                      fill="none"
                      stroke="#F6ECD4"
                      strokeOpacity="0.35"
                      strokeWidth="0.9"
                    />
                    <g
                      stroke="#F6ECD4"
                      strokeOpacity="0.55"
                      strokeWidth="0.8"
                    >
                      <line
                        x1={effectiveLoupe.x - 9}
                        y1={effectiveLoupe.y}
                        x2={effectiveLoupe.x - 3}
                        y2={effectiveLoupe.y}
                      />
                      <line
                        x1={effectiveLoupe.x + 3}
                        y1={effectiveLoupe.y}
                        x2={effectiveLoupe.x + 9}
                        y2={effectiveLoupe.y}
                      />
                      <line
                        x1={effectiveLoupe.x}
                        y1={effectiveLoupe.y - 9}
                        x2={effectiveLoupe.x}
                        y2={effectiveLoupe.y - 3}
                      />
                      <line
                        x1={effectiveLoupe.x}
                        y1={effectiveLoupe.y + 3}
                        x2={effectiveLoupe.x}
                        y2={effectiveLoupe.y + 9}
                      />
                    </g>
                  </>
                )}

                <text
                  x={CX}
                  y={VIEW_SIZE - 12}
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8.5"
                  fill="#B6BFB8"
                  opacity="0.82"
                >
                  {viewerMode === 'curtain'
                    ? 'Dashed circle = common reference RxA'
                    : '1.85× optical detail · hover or tap any layer'}
                </text>
              </svg>
            </div>

            {viewerMode === 'curtain' ? (
              <div className="border-t border-white/10 pt-3">
                <label htmlFor="curtain-range-slider" className="sr-only">
                  Adjust split comparison divider between raw and size-corrected cross-sections
                </label>
                <div className="flex items-center gap-3 font-mono text-[11px] text-ivory/75">
                  <span className="shrink-0 text-[#82C4A5]">Raw</span>
                  <input
                    id="curtain-range-slider"
                    type="range"
                    min={4}
                    max={96}
                    value={Math.round(splitPct)}
                    onChange={(e) => setSplitPct(Number(e.target.value))}
                    className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-white/15 accent-wheat-light"
                  />
                  <span className="shrink-0 text-wheat-light">Corrected</span>
                </div>
              </div>
            ) : (
              <figcaption className="border-t border-white/10 pt-3 text-xs leading-relaxed text-ivory/80">
                <span className="font-medium text-wheat-light">
                  {activeLayer.name}:
                </span>{' '}
                {activeLayer.role}
              </figcaption>
            )}
          </figure>

          {/* Right: Directional Findings & Interactive 2x3 Tissue Layer Index */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-linen bg-white/75 p-4 dark:border-botanical-700 dark:bg-botanical-900/75 lg:col-span-4 sm:p-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-forest dark:text-wheat-light">
                {profile.label} Directional Summary
              </p>
              <table className="mt-4 w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-linen dark:border-botanical-700">
                    <th className="pb-2 pr-2 font-medium text-ink-muted dark:text-ivory-muted">
                      Trait
                    </th>
                    <th className="pb-2 px-2 font-mono text-[11px] font-medium text-ink-muted dark:text-ivory-muted">
                      Raw
                    </th>
                    <th className="pb-2 pl-2 font-mono text-[11px] font-medium text-ink-muted dark:text-ivory-muted">
                      Size-corrected
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-linen/90 dark:divide-botanical-800">
                  {[
                    { label: 'Root area (RxA)', values: profile.rxa },
                    { label: 'Stele area (SxA)', values: profile.sxa },
                    { label: 'Metaxylem area (MX)', values: profile.mx },
                    { label: 'Cortex-to-stele (CSR)', values: profile.csr },
                    { label: 'Cortical cell Ø (mCCD)', values: profile.mccd },
                  ].map((row) => (
                    <tr key={row.label}>
                      <th
                        scope="row"
                        className="py-2.5 pr-2 font-normal text-ink-muted dark:text-ivory-muted"
                      >
                        {row.label}
                      </th>
                      <td className="py-2.5 px-2 font-mono text-[11px] font-medium text-ink dark:text-ivory">
                        {row.values.raw}
                      </td>
                      <td className="py-2.5 pl-2 font-mono text-[11px] font-medium text-ink dark:text-ivory">
                        {row.values.corrected}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-[11px] leading-relaxed text-ink-muted dark:text-ivory-muted">
                Trends from the field trial. Vessel number is drawn the same at
                every node and does not represent a measured trend. Outer
                layers, endodermis and protoxylem are shown for orientation and
                were not measured.
              </p>
            </div>

            {/* Interactive 2x3 Tissue Legend (activates Loupe seamlessly) */}
            <div className="border-t border-linen pt-4 dark:border-botanical-800">
              <p className="text-xs font-medium text-ink dark:text-ivory">
                Inspect tissue layer in loupe
              </p>
              <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {anatomicalLayers.map((layer) => {
                  const active =
                    viewerMode === 'loupe' && activeLayerId === layer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => {
                        setViewerMode('loupe');
                        handleSelectLayer(layer);
                      }}
                      className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:focus-visible:outline-wheat-light ${
                        active
                          ? 'border-forest/60 bg-forest-soft text-forest dark:border-wheat-light/60 dark:bg-botanical-800 dark:text-wheat-light'
                          : 'border-linen/80 bg-transparent text-ink-muted hover:border-forest/35 hover:text-ink dark:border-botanical-800 dark:text-ivory-muted dark:hover:border-wheat-light/35 dark:hover:text-ivory'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: layer.swatch }}
                        aria-hidden="true"
                      />
                      <span className="truncate font-medium">{layer.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Unified Source Note */}
        <div className="mt-6 flex flex-col gap-4 border-y border-linen py-5 dark:border-botanical-800 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-ink-muted dark:text-ivory-muted">
            <span className="font-medium text-ink dark:text-ivory">
              Key pattern:
            </span>{' '}
            From basal (<strong>N1</strong>) to apical (<strong>N4</strong>)
            nodes, raw <strong>RxA</strong> and cortex area increase while{' '}
            <strong>metaxylem area</strong> decreases. After correcting to a
            common RxA, apical nodes still retain smaller{' '}
            <strong>stele (SxA)</strong> and metaxylem areas, while mean
            cortical cell diameter (<strong>mCCD</strong>) remains relatively
            stable.
          </p>

          <div className="flex shrink-0 flex-col items-start gap-1 text-xs lg:items-end">
            <a
              href="https://doi.org/10.64898/2026.11.16.766962"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-forest transition-colors hover:text-forest-light dark:text-wheat-light dark:hover:text-wheat-soft"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              bioRxiv 2026.11.16.766962
            </a>
            <span className="text-[11px] italic text-ink-muted dark:text-ivory-muted">
              Directional schematic · 2 cm from crown · exact values omitted
            </span>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
