import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import {
  projectStories,
  type ProjectFigureKind,
  type ProjectStory,
  type PublicationCategory,
} from '../data/portfolio';

interface ResearchThemesProps {
  onJumpToPublications: (filter: PublicationCategory | 'all') => void;
}

interface LightboxFigure {
  url: string;
  alt: string;
  caption: string;
  credit?: string;
  bg?: 'black' | 'white';
}

function ProjectFigure({
  kind,
  caption,
  figureUrl,
  figureAlt,
  figureCredit,
  figureFit = 'cover',
  figureBg = 'black',
  compact = false,
  onExpand,
}: {
  kind: ProjectFigureKind;
  caption: string;
  figureUrl?: string;
  figureAlt?: string;
  figureCredit?: string;
  figureFit?: 'cover' | 'contain';
  figureBg?: 'black' | 'white';
  compact?: boolean;
  onExpand?: (figure: LightboxFigure, trigger?: HTMLElement | null) => void;
}) {
  if (figureUrl) {
    const isContain = figureFit === 'contain';
    const isWhite = figureBg === 'white';
    const alt = figureAlt ?? caption;
    const figurePayload: LightboxFigure = {
      url: figureUrl,
      alt,
      caption,
      credit: figureCredit,
      bg: figureBg,
    };

    return (
      <figure className="overflow-hidden rounded-lg border border-linen bg-parchment/60 dark:border-botanical-700 dark:bg-botanical-950/60">
        <button
          type="button"
          onClick={(e) => onExpand?.(figurePayload, e.currentTarget)}
          className={`group relative block w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forest dark:focus-visible:outline-wheat-light ${
            compact ? 'aspect-[16/10]' : 'aspect-[16/9]'
          } ${isContain ? (isWhite ? 'bg-white p-1.5' : 'bg-black p-1.5') : ''}`}
          aria-label={`Enlarge figure: ${caption}`}
        >
          <img
            src={figureUrl}
            alt={alt}
            loading="lazy"
            draggable={false}
            className={`h-full w-full ${
              isContain ? 'object-contain' : 'object-cover'
            }`}
          />
          <div aria-hidden="true" data-image-shield className="absolute inset-0" />
        </button>
        <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-linen/70 px-3 py-1.5 font-mono text-[10px] leading-snug text-ink-muted dark:border-botanical-800 dark:text-ivory-muted">
          <span>
            {caption}
            {figureCredit ? ` · ${figureCredit}` : ''}
          </span>
          <button
            type="button"
            onClick={(e) => onExpand?.(figurePayload, e.currentTarget)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap font-medium text-forest transition-colors hover:text-forest-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:text-wheat-light dark:hover:text-wheat-soft dark:focus-visible:outline-wheat-light"
          >
            <Maximize2 className="h-3 w-3 shrink-0" aria-hidden="true" />
            Click to enlarge
          </button>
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

            {/* Apical N4 cross-section: larger cortex, similar raw stele & smaller MX */}
            <circle cx="204" cy="68" r="44" strokeWidth="1.5" opacity="0.9" />
            <circle cx="204" cy="68" r="32" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.4" />
            <circle cx="204" cy="68" r="21" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.35" />
            <circle cx="204" cy="68" r="15" strokeWidth="1.6" className="fill-forest/10 dark:fill-wheat-light/12" />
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
              x="140"
              y="131"
              textAnchor="middle"
              className="fill-ink-muted font-mono text-[9.5px] dark:fill-ivory-muted"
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
            className="inline-flex flex-wrap items-center gap-1 text-left text-xs font-semibold text-forest transition-colors hover:text-forest-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest dark:text-wheat-light dark:hover:text-wheat-soft dark:focus-visible:outline-wheat-light"
          >
            {link.label}
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="font-normal text-ink-muted dark:text-ivory-muted">
              ({link.tag})
            </span>
          </a>
        ) : (
          <button
            key={link.label}
            type="button"
            onClick={() => onJumpToPublications(link.filterCategory ?? 'all')}
            className="inline-flex flex-wrap items-center gap-1 text-left text-xs font-semibold text-forest transition-colors hover:text-forest-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest dark:text-wheat-light dark:hover:text-wheat-soft dark:focus-visible:outline-wheat-light"
          >
            {link.label}
            <ArrowDownRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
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
  const [expandedFigure, setExpandedFigure] = useState<LightboxFigure | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const handleExpand = (figure: LightboxFigure, trigger?: HTMLElement | null) => {
    lastTriggerRef.current = trigger ?? null;
    setExpandedFigure(figure);
  };

  useEffect(() => {
    if (!expandedFigure) return;
    const triggerEl = lastTriggerRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpandedFigure(null);
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (e.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      triggerEl?.focus();
    };
  }, [expandedFigure]);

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
            and spike genetics. Schematics are directional.
          </p>
        </div>

        {/* 2 Featured PhD Project Stories */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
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
                  figureFit={story.figureFit}
                  figureBg={story.figureBg}
                  onExpand={handleExpand}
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
              figureFit={story.figureFit}
              figureBg={story.figureBg}
              compact
              onExpand={handleExpand}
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

      {expandedFigure && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={expandedFigure.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setExpandedFigure(null)}
        >
          <div
            ref={dialogRef}
            className={`relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border shadow-2xl ${
              expandedFigure.bg === 'white'
                ? 'border-linen bg-white'
                : 'border-white/15 bg-black'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b px-4 py-2.5 ${
                expandedFigure.bg === 'white'
                  ? 'border-linen bg-parchment/70'
                  : 'border-white/10'
              }`}
            >
              <p
                className={`min-w-0 flex-1 font-mono text-[11px] leading-snug ${
                  expandedFigure.bg === 'white' ? 'text-ink-muted' : 'text-white/80'
                }`}
              >
                {expandedFigure.caption}
                {expandedFigure.credit ? ` · ${expandedFigure.credit}` : ''}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={expandedFigure.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 ${
                    expandedFigure.bg === 'white'
                      ? 'border-linen bg-white text-forest hover:border-forest/40 hover:bg-parchment focus-visible:outline-forest'
                      : 'border-white/20 bg-white/5 text-white/90 hover:border-white/35 hover:bg-white/10 focus-visible:outline-wheat-light'
                  }`}
                >
                  Open full size
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setExpandedFigure(null)}
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors focus-visible:outline-2 ${
                    expandedFigure.bg === 'white'
                      ? 'text-ink-muted hover:bg-ink/10 hover:text-ink focus-visible:outline-forest'
                      : 'text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-wheat-light'
                  }`}
                  aria-label="Close figure preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center p-2 sm:p-4">
              <img
                src={expandedFigure.url}
                alt={expandedFigure.alt}
                draggable={false}
                className="max-h-[78vh] w-auto max-w-full object-contain"
              />
              <div aria-hidden="true" data-image-shield className="absolute inset-0" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
