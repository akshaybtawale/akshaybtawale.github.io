import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import {
  projectStories,
  type ProjectFigureKind,
  type ProjectStory,
  type PublicationCategory,
} from '../data/portfolio';

interface ResearchThemesProps {
  onJumpToPublications: (filter: PublicationCategory | 'all') => void;
}

function ProjectFigure({
  kind,
  caption,
  figureUrl,
  figureAlt,
  figureCredit,
  compact = false,
}: {
  kind: ProjectFigureKind;
  caption: string;
  figureUrl?: string;
  figureAlt?: string;
  figureCredit?: string;
  compact?: boolean;
}) {
  if (figureUrl) {
    return (
      <figure className="overflow-hidden rounded-lg border border-linen bg-parchment/60 dark:border-botanical-700 dark:bg-botanical-950/60">
        <div
          className={`relative w-full overflow-hidden ${
            compact ? 'aspect-[16/10]' : 'aspect-[16/9]'
          }`}
        >
          <img
            src={figureUrl}
            alt={figureAlt ?? caption}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover"
          />
          <div aria-hidden="true" data-image-shield className="absolute inset-0" />
        </div>
        <figcaption className="border-t border-linen/70 px-3 py-1.5 font-mono text-[10px] leading-snug text-ink-muted dark:border-botanical-800 dark:text-ivory-muted">
          {caption}
          {figureCredit ? ` · ${figureCredit}` : ''}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="overflow-hidden rounded-lg border border-linen/90 bg-parchment/55 dark:border-botanical-700/80 dark:bg-botanical-950/55">
      <div
        className={`flex w-full items-center justify-center px-4 py-3 text-forest dark:text-wheat-light ${
          compact ? 'aspect-[16/10]' : 'aspect-[16/9]'
        }`}
      >
        {kind === 'anatomy-allometry' && (
          <svg
            viewBox="0 0 280 140"
            className="h-full w-full max-w-[260px]"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {/* Basal N1 cross-section: smaller outer, proportionally larger stele */}
            <circle cx="72" cy="68" r="34" strokeWidth="1.5" opacity="0.9" />
            <circle cx="72" cy="68" r="24" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.45" />
            <circle cx="72" cy="68" r="15" strokeWidth="1.6" className="fill-forest/10 dark:fill-wheat-light/12" />
            <circle cx="67" cy="63" r="4.2" strokeWidth="1.3" />
            <circle cx="78" cy="64" r="4.2" strokeWidth="1.3" />
            <circle cx="72" cy="75" r="4.2" strokeWidth="1.3" />
            <text
              x="72"
              y="120"
              textAnchor="middle"
              className="fill-ink-muted font-mono text-[10px] dark:fill-ivory-muted"
              stroke="none"
            >
              N1 basal
            </text>

            {/* Arrow */}
            <path d="M120 68 H152 M146 62 L152 68 L146 74" strokeWidth="1.3" opacity="0.65" />

            {/* Apical N4 cross-section: larger cortex, proportionally smaller stele & MX */}
            <circle cx="204" cy="68" r="44" strokeWidth="1.5" opacity="0.9" />
            <circle cx="204" cy="68" r="32" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.4" />
            <circle cx="204" cy="68" r="21" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.35" />
            <circle cx="204" cy="68" r="12" strokeWidth="1.6" className="fill-forest/10 dark:fill-wheat-light/12" />
            <circle cx="200" cy="66" r="2.6" strokeWidth="1.2" />
            <circle cx="208" cy="66" r="2.6" strokeWidth="1.2" />
            <circle cx="204" cy="73" r="2.6" strokeWidth="1.2" />
            <text
              x="204"
              y="126"
              textAnchor="middle"
              className="fill-ink-muted font-mono text-[10px] dark:fill-ivory-muted"
              stroke="none"
            >
              N4 apical
            </text>
          </svg>
        )}

        {kind === 'thermal-time' && (
          <svg
            viewBox="0 0 280 140"
            className="h-full w-full max-w-[260px]"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {/* Axis */}
            <line x1="26" y1="108" x2="256" y2="108" strokeWidth="1.2" opacity="0.6" />
            <path d="M250 103 L256 108 L250 113" strokeWidth="1.2" opacity="0.6" />
            <line x1="26" y1="22" x2="26" y2="108" strokeWidth="1.2" opacity="0.4" />
            {/* Shoot / canopy line */}
            <path d="M30 100 C95 88, 155 46, 246 28" strokeWidth="1.8" opacity="0.95" />
            {/* Sequential root class arcs */}
            <path d="M30 108 C58 68, 92 72, 132 108" strokeWidth="1.3" strokeDasharray="4 3" opacity="0.65" />
            <path d="M78 108 C114 58, 154 58, 198 108" strokeWidth="1.5" opacity="0.82" />
            <path d="M132 108 C170 46, 212 46, 248 104" strokeWidth="1.5" className="stroke-wheat dark:stroke-wheat-light" />
            <text
              x="252"
              y="124"
              textAnchor="end"
              className="fill-ink-muted font-mono text-[10px] dark:fill-ivory-muted"
              stroke="none"
            >
              Thermal time (°Cd)
            </text>
          </svg>
        )}

        {kind === 'root-plasticity' && (
          <svg
            viewBox="0 0 280 140"
            className="h-full w-full max-w-[260px]"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {/* Stability band */}
            <rect
              x="28"
              y="44"
              width="224"
              height="34"
              rx="6"
              stroke="none"
              className="fill-forest/10 dark:fill-wheat-light/10"
            />
            <line x1="28" y1="61" x2="252" y2="61" strokeWidth="1" strokeDasharray="3 3" opacity="0.45" />
            {/* Integrated phenotype (stable) */}
            <path
              d="M32 63 C82 54, 132 68, 182 58 C212 52, 232 60, 248 56"
              strokeWidth="2"
              opacity="0.95"
            />
            {/* Uncoordinated plasticity (volatile) */}
            <path
              d="M32 76 L72 34 L118 96 L166 28 L212 102 L248 70"
              strokeWidth="1.3"
              strokeDasharray="4 3"
              opacity="0.55"
            />
            <circle cx="32" cy="63" r="3" fill="currentColor" stroke="none" />
            <circle cx="248" cy="56" r="3" fill="currentColor" stroke="none" />
            <text
              x="248"
              y="122"
              textAnchor="end"
              className="fill-ink-muted font-mono text-[10px] dark:fill-ivory-muted"
              stroke="none"
            >
              Environments · yield stability band
            </text>
          </svg>
        )}

        {kind === 'ancestral-spike' && (
          <svg
            viewBox="0 0 280 140"
            className="h-full w-full max-w-[240px]"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {/* Central wheat rachis */}
            <line x1="74" y1="118" x2="74" y2="24" strokeWidth="1.5" />
            {/* Spikelets along rachis */}
            {[98, 82, 66, 50, 36].map((y) => (
              <g key={y}>
                <path d={`M74 ${y} C62 ${y - 3}, 56 ${y - 12}, 58 ${y - 18}`} strokeWidth="1.3" />
                <path d={`M74 ${y} C86 ${y - 3}, 92 ${y - 12}, 90 ${y - 18}`} strokeWidth="1.3" />
              </g>
            ))}
            {/* Stage connectors to transcript profile */}
            <line x1="104" y1="68" x2="128" y2="68" strokeWidth="1" strokeDasharray="2 3" opacity="0.55" />
            <rect x="134" y="34" width="118" height="68" rx="6" strokeWidth="1" opacity="0.4" />
            <path
              d="M144 82 C164 80, 178 46, 200 54 C216 60, 228 42, 242 46"
              strokeWidth="1.8"
              opacity="0.9"
            />
            <path
              d="M144 74 C166 78, 184 86, 204 70 C218 58, 228 76, 242 74"
              strokeWidth="1.3"
              strokeDasharray="3 3"
              opacity="0.55"
            />
            <text
              x="193"
              y="120"
              textAnchor="middle"
              className="fill-ink-muted font-mono text-[10px] dark:fill-ivory-muted"
              stroke="none"
            >
              4 spike stages · rachis RNA-seq
            </text>
          </svg>
        )}
      </div>
      <figcaption className="border-t border-linen/70 px-3 py-1.5 font-mono text-[10px] leading-snug text-ink-muted dark:border-botanical-800 dark:text-ivory-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

function StoryLinks({
  story,
  onJumpToPublications,
}: {
  story: ProjectStory;
  onJumpToPublications: (filter: PublicationCategory | 'all') => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {story.paperLinks.map((link) =>
        link.href ? (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-forest transition-colors hover:text-forest-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest dark:text-wheat-light dark:hover:text-wheat-soft dark:focus-visible:outline-wheat-light"
          >
            {link.label}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-normal text-ink-muted dark:text-ivory-muted">
              ({link.tag})
            </span>
          </a>
        ) : (
          <button
            key={link.label}
            type="button"
            onClick={() => onJumpToPublications(link.filterCategory ?? 'all')}
            className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-forest transition-colors hover:text-forest-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest dark:text-wheat-light dark:hover:text-wheat-soft dark:focus-visible:outline-wheat-light"
          >
            {link.label}
            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-normal text-ink-muted dark:text-ivory-muted">
              ({link.tag})
            </span>
          </button>
        )
      )}

      {story.plateAnchor && (
        <a
          href={story.plateAnchor}
          className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-ink-muted underline decoration-linen underline-offset-4 transition-colors hover:text-forest hover:decoration-forest dark:text-ivory-muted dark:decoration-botanical-700 dark:hover:text-wheat-light dark:hover:decoration-wheat-light"
        >
          Interactive plate
        </a>
      )}

      {story.note && (
        <span className="text-xs text-ink-muted dark:text-ivory-muted">
          {story.note}
        </span>
      )}
    </div>
  );
}

export function ResearchThemes({ onJumpToPublications }: ResearchThemesProps) {
  const featuredStories = projectStories.filter((s) => s.featured);
  const pastStories = projectStories.filter((s) => !s.featured);

  return (
    <section
      id="research"
      className="border-y border-linen/80 bg-parchment/45 py-16 transition-colors duration-200 dark:border-botanical-800 dark:bg-botanical-900/50 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-wheat dark:text-wheat-light">
              Project Stories
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink dark:text-ivory sm:text-[2.125rem]">
              From question to finding
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-muted dark:text-ivory-muted">
            Key lines of work across wheat root anatomy, developmental timing,
            and spike genetics. Schematics are directional with exact values
            omitted.
          </p>
        </div>

        {/* 3 Featured PhD Project Stories */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {featuredStories.map((story) => (
            <article
              key={story.id}
              className="flex flex-col rounded-xl border border-linen bg-white p-6 transition-colors duration-200 hover:border-forest/35 dark:border-botanical-700 dark:bg-botanical-900 dark:hover:border-wheat-light/35"
            >
              <p className="font-mono text-[11px] font-medium text-wheat dark:text-wheat-light">
                {story.statusLabel}
              </p>
              <h3 className="mt-2 font-serif text-xl font-medium leading-snug text-ink dark:text-ivory">
                {story.title}
              </h3>

              <div className="mt-4">
                <ProjectFigure
                  kind={story.figureKind}
                  caption={story.figureCaption}
                  figureUrl={story.figureUrl}
                  figureAlt={story.figureAlt}
                  figureCredit={story.figureCredit}
                />
              </div>

              <dl className="mt-5 flex-1 space-y-3 text-sm leading-relaxed">
                <div>
                  <dt className="font-mono text-[11px] font-semibold tracking-wide text-ink uppercase dark:text-ivory">
                    Question
                  </dt>
                  <dd className="mt-0.5 text-ink-muted dark:text-ivory-muted">
                    {story.question}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] font-semibold tracking-wide text-ink uppercase dark:text-ivory">
                    Approach
                  </dt>
                  <dd className="mt-0.5 text-ink-muted dark:text-ivory-muted">
                    {story.approach}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] font-semibold tracking-wide text-forest uppercase dark:text-wheat-light">
                    Finding
                  </dt>
                  <dd className="mt-0.5 text-ink/90 dark:text-ivory/90">
                    {story.finding}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-linen/75 pt-4 dark:border-botanical-800">
                <StoryLinks
                  story={story}
                  onJumpToPublications={onJumpToPublications}
                />
              </div>
            </article>
          ))}
        </div>

        {/* Past Project (Master's Thesis) — Compact Horizontal Strip */}
        {pastStories.map((story) => (
          <article
            key={story.id}
            className="mt-6 grid grid-cols-1 gap-6 rounded-xl border border-linen bg-white/85 p-5 dark:border-botanical-700 dark:bg-botanical-900/80 md:grid-cols-[260px_1fr] md:items-center md:p-6"
          >
            <ProjectFigure
              kind={story.figureKind}
              caption={story.figureCaption}
              figureUrl={story.figureUrl}
              figureAlt={story.figureAlt}
              figureCredit={story.figureCredit}
              compact
            />

            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-lg font-medium text-ink dark:text-ivory sm:text-xl">
                  {story.title}
                </h3>
                <span className="font-mono text-[11px] font-medium text-ink-muted dark:text-ivory-muted">
                  {story.statusLabel}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 text-sm leading-relaxed sm:grid-cols-3 sm:gap-5">
                <div>
                  <span className="block font-mono text-[11px] font-semibold tracking-wide text-ink uppercase dark:text-ivory">
                    Question
                  </span>
                  <span className="mt-0.5 block text-ink-muted dark:text-ivory-muted">
                    {story.question}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[11px] font-semibold tracking-wide text-ink uppercase dark:text-ivory">
                    Approach
                  </span>
                  <span className="mt-0.5 block text-ink-muted dark:text-ivory-muted">
                    {story.approach}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[11px] font-semibold tracking-wide text-forest uppercase dark:text-wheat-light">
                    Finding
                  </span>
                  <span className="mt-0.5 block text-ink/90 dark:text-ivory/90">
                    {story.finding}
                  </span>
                </div>
              </div>

              <div className="mt-4 border-t border-linen/70 pt-3 dark:border-botanical-800">
                <StoryLinks
                  story={story}
                  onJumpToPublications={onJumpToPublications}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
