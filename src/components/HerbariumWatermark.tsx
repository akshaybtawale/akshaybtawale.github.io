/**
 * Delicate pressed-herbarium botanical ink plate etched into the hero margin.
 * Pure atmosphere (no controls): wheat culm & awned spike rise above the
 * soil-surface hairline, buried caryopsis (seed) rests below, and fine nodal
 * and seminal roots fan downward. Draws once gently on load, then rests.
 */
export function HerbariumWatermark() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 -right-[112px] block h-[300px] w-[210px] -translate-y-1/2 overflow-visible opacity-[0.38] dark:opacity-[0.34] sm:-right-28 sm:h-[520px] sm:w-[320px] sm:opacity-[0.4] sm:dark:opacity-[0.36] lg:-right-40 lg:h-[560px] lg:w-[360px] xl:-right-40"
    >
      <svg
        viewBox="0 0 360 540"
        fill="none"
        className="h-full w-full text-forest dark:text-wheat-light"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Fine soil-surface hairline */}
        <line
          x1="28"
          y1="274"
          x2="360"
          y2="274"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="4 6"
          opacity="0.7"
        />

        {/* Above-ground main culm & leaves */}
        <g
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {/* Main stem curving upward toward spike */}
          <path
            d="M214 282 C214 226 218 168 232 108"
            strokeWidth="1.95"
            pathLength={1}
            className="herbarium-stroke"
          />
          {/* Secondary slender tiller */}
          <path
            d="M209 282 C192 232 174 176 168 126"
            strokeWidth="1.45"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-1"
          />
          {/* Arched wheat leaves */}
          <path
            d="M216 232 C246 196 286 184 318 190"
            strokeWidth="1.05"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-1"
          />
          <path
            d="M219 194 C188 166 150 162 122 170"
            strokeWidth="1"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-1"
          />
          <path
            d="M224 154 C252 128 282 124 304 132"
            strokeWidth="0.9"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-2"
          />

          {/* Pressed-ink wheat spike (spikelets + awns) */}
          <path
            d="M228 118 C221 108 220 96 226 88 C231 96 232 108 228 118 Z"
            strokeWidth="0.95"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-2"
          />
          <path
            d="M236 116 C243 106 244 94 238 86 C233 94 232 106 236 116 Z"
            strokeWidth="0.95"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-2"
          />
          <path
            d="M230 99 C223 88 222 76 228 68 C233 76 234 88 230 99 Z"
            strokeWidth="0.9"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-2"
          />
          <path
            d="M238 97 C245 86 246 74 240 66 C235 74 234 86 238 97 Z"
            strokeWidth="0.9"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-2"
          />
          <path
            d="M234 80 C230 68 232 56 238 48 C242 58 240 70 234 80 Z"
            strokeWidth="0.85"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-2"
          />

          {/* Delicate awns */}
          <path
            d="M226 88 L208 42 M238 86 L258 38 M228 68 L216 26 M240 66 L254 24 M238 48 L239 14"
            strokeWidth="0.7"
            opacity="0.85"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-3"
          />

          {/* Below-ground buried seed (caryopsis) resting beneath the soil line */}
          <path
            d="M212 292 C202 292 197 301 200 309 C203 316 213 318 220 314 C226 309 227 298 221 293 C218 291 215 292 212 292 Z"
            strokeWidth="1.55"
            fill="currentColor"
            fillOpacity="0.22"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-1"
          />
          {/* Embryo crease line */}
          <path
            d="M210 296 C214 301 214 309 210 314"
            strokeWidth="0.7"
            opacity="0.7"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-2"
          />

          {/* Nodal crown roots emerging from crown/sub-surface node */}
          <path
            d="M206 286 C172 308 134 352 104 416"
            strokeWidth="1.25"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-1"
          />
          <path
            d="M220 286 C256 308 294 350 324 412"
            strokeWidth="1.2"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-1"
          />
          <path
            d="M210 290 C186 330 162 390 144 468"
            strokeWidth="1.1"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-2"
          />
          <path
            d="M218 290 C244 328 268 386 288 462"
            strokeWidth="1.1"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-2"
          />

          {/* Primary seminal axes radiating beneath buried seed */}
          <path
            d="M212 316 C206 364 198 424 188 506"
            strokeWidth="1.05"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-2"
          />
          <path
            d="M215 316 C220 368 228 428 238 512"
            strokeWidth="1"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-2"
          />

          {/* Fine secondary lateral branches */}
          <path
            d="M168 318 C144 328 124 342 108 358 M142 350 C118 364 100 384 86 404 M176 368 C156 382 140 400 128 420 M162 414 C144 430 130 450 122 472 M258 316 C280 328 300 344 316 362 M282 348 C306 362 324 382 338 402 M250 366 C268 382 284 402 296 424 M264 410 C282 426 296 446 304 468 M204 378 C186 392 174 410 166 432 M224 386 C242 400 254 418 262 440 M196 438 C180 452 170 470 164 488 M232 446 C246 460 256 476 262 496"
            strokeWidth="0.95"
            opacity="0.88"
            pathLength={1}
            className="herbarium-stroke herbarium-stroke-delay-3"
          />
        </g>

        {/* Quiet archival plate mark */}
        <text
          x="336"
          y="266"
          textAnchor="end"
          fontFamily="JetBrains Mono, monospace"
          fontSize="7.5"
          letterSpacing="0.12em"
          fill="currentColor"
          opacity="0.65"
        >
          SOIL LINE
        </text>
      </svg>
    </div>
  );
}
