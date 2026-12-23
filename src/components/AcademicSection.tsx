import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import {
  labPhotoBunch,
  timelineItems,
  toolkitSummary,
  type TimelineCategory,
  type TimelineEntry,
  type TimelinePhoto,
} from '../data/portfolio';
import { useModalFocus } from '../utils/useModalFocus';
import { LabPhotoBunch } from './LabPhotoBunch';

interface LightboxPhoto {
  url: string;
  title: string;
  meta: string;
  caption?: string;
}

type FilterOption = 'all' | TimelineCategory;

const FILTER_OPTIONS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'roles', label: 'Roles & Degrees' },
  { id: 'conferences', label: 'Conferences' },
  { id: 'honors', label: 'Awards & Outreach' },
];

/** Organic lateral root branch connecting each milestone to the growing primary root. */
function LateralBranch({
  reached,
  isCurrent,
  isUpcoming,
}: {
  reached: boolean;
  isCurrent: boolean;
  isUpcoming: boolean;
}) {
  return (
    <svg
      viewBox="0 0 54 38"
      aria-hidden="true"
      className={`pointer-events-none absolute top-1/2 -left-10 h-[38px] w-[54px] -translate-y-1/2 overflow-visible sm:-left-14 sm:w-14 ${
        isCurrent
          ? 'text-wheat dark:text-wheat-light'
          : 'text-forest dark:text-wheat-light'
      }`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Subtle emergence node centered strictly on the primary root (x=10) */}
      <circle
        cx="10"
        cy="17"
        r={isCurrent ? 3.2 : 2.3}
        fill="currentColor"
        stroke="none"
        className={`origin-[10px_17px] transition-all duration-500 ${
          reached ? 'scale-100 opacity-100' : 'scale-75 opacity-25'
        }`}
      />

      {/* Curved gravitropic lateral root branch (longer on desktop) */}
      <path
        d={
          isCurrent
            ? 'M10 17 C20 17, 29 21, 47 18'
            : 'M10 17 C19 17, 28 24, 46 22'
        }
        strokeWidth={isCurrent ? '1.75' : '1.3'}
        strokeDasharray={isUpcoming ? '2.5 3.5' : undefined}
        className={`hidden transition-opacity duration-500 sm:block ${
          reached
            ? isUpcoming
              ? 'opacity-65'
              : 'opacity-85'
            : isUpcoming
              ? 'opacity-45'
              : 'opacity-20'
        }`}
      />
      <path
        d={
          isCurrent
            ? 'M10 17 C17 17, 23 20, 35 18'
            : 'M10 17 C17 17, 23 22, 34 21'
        }
        strokeWidth={isCurrent ? '1.75' : '1.3'}
        strokeDasharray={isUpcoming ? '2.5 3.5' : undefined}
        className={`block transition-opacity duration-500 sm:hidden ${
          reached
            ? isUpcoming
              ? 'opacity-65'
              : 'opacity-85'
            : isUpcoming
              ? 'opacity-45'
              : 'opacity-20'
        }`}
      />

      {/* Fine root hairs forming the root-hair zone behind the active tip */}
      {isCurrent && (
        <g
          strokeWidth="0.9"
          className={`transition-opacity duration-700 delay-150 ${
            reached ? 'opacity-85' : 'opacity-0'
          }`}
        >
          <path d="M16 17.5 L18 11" />
          <path d="M20.5 18.2 L23 11.5" />
          <path d="M25.5 18.8 L28.5 12" />
          <path d="M30.5 19 L33.5 12.5" />
          <path d="M17.5 19 L20 24.5" />
          <path d="M22.5 19.6 L25 25.5" />
          <path d="M28 20 L31 26" />
          <path d="M34 19.5 L37 25" className="hidden sm:block" />
          <path d="M39.5 19 L42.5 24" className="hidden sm:block" />
        </g>
      )}
    </svg>
  );
}

export function AcademicSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<LightboxPhoto | null>(
    null
  );
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const listRef = useRef<HTMLOListElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closePhoto = useCallback(() => setSelectedPhoto(null), []);

  useModalFocus(selectedPhoto !== null, lightboxRef, closePhoto);

  // Respect prefers-reduced-motion: show the primary root fully grown immediately
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Scroll-driven primary root growth synced to the timeline list position
  useEffect(() => {
    if (reducedMotion) {
      setScrollProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = listRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Begin growing as the top enters ~78% down the viewport, finish near ~78% at the bottom
      const anchor = vh * 0.78;
      const total = Math.max(rect.height, 1);
      const raw = (anchor - rect.top) / total;
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress((prev) =>
        Math.abs(prev - clamped) < 0.002 ? prev : clamped
      );
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    const ro =
      typeof ResizeObserver !== 'undefined' && listRef.current
        ? new ResizeObserver(schedule)
        : null;
    if (ro && listRef.current) ro.observe(listRef.current);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      ro?.disconnect();
    };
  }, [activeFilter, reducedMotion]);

  const effectiveProgress = reducedMotion ? 1 : scrollProgress;

  const visibleItems = useMemo(() => {
    if (activeFilter === 'all') return timelineItems;
    return timelineItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  // If the final entry is an upcoming milestone (Sep 2027), stop the solid growing
  // primary root right before it so future milestones read as unemerged laterals.
  const hasTrailingUpcoming = Boolean(
    visibleItems.length > 1 && visibleItems[visibleItems.length - 1].upcoming
  );
  const maxActiveProgress = hasTrailingUpcoming
    ? (visibleItems.length - 0.9) / visibleItems.length
    : 1;
  const tipProgress = Math.min(effectiveProgress, maxActiveProgress);

  const counts = useMemo(() => {
    const map: Record<FilterOption, number> = {
      all: timelineItems.length,
      roles: 0,
      conferences: 0,
      honors: 0,
    };
    for (const item of timelineItems) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const openPhoto = (entry: TimelineEntry, photo: TimelinePhoto) => {
    setSelectedPhoto({
      url: photo.url,
      title: photo.label ? `${entry.title} — ${photo.label}` : entry.title,
      meta: `${entry.date} · ${entry.place}`,
      caption: photo.caption ?? entry.detail,
    });
  };

  return (
    <div id="academic">
      {/* Compact Unified Academic Timeline with Growing Primary Root */}
      <section className="border-t border-linen/80 bg-parchment/45 py-16 transition-colors duration-200 dark:border-botanical-800 dark:bg-botanical-900/50 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-5 border-b border-linen pb-6 dark:border-botanical-700 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-wheat dark:text-wheat-light">
                Timeline
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink dark:text-ivory sm:text-[2.125rem]">
                Selected milestones
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted dark:text-ivory-muted">
                Degrees, roles, conferences, awards, and outreach at a glance.
                Supervisors, grades, and full thesis titles are in the CV PDF.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter timeline entries"
              className="flex flex-wrap items-center gap-4"
            >
              {FILTER_OPTIONS.map((opt) => {
                const isSelected = activeFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(opt.id)}
                    className={`border-b-2 pb-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest dark:focus-visible:outline-wheat-light ${
                      isSelected
                        ? 'border-forest text-ink dark:border-wheat-light dark:text-ivory'
                        : 'border-transparent text-ink-muted hover:text-ink dark:text-ivory-muted dark:hover:text-ivory'
                    }`}
                  >
                    {opt.label}
                    <span className="ml-1 font-mono text-[11px] tabular-nums opacity-70">
                      {counts[opt.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative pl-10 sm:pl-14">
            {/* Primary Root Track & Scroll-Driven Tapered Seminal/Primary Root */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-0 w-5"
            >
              {/* Faint archival guide path (solid through realized, dashed into future) */}
              <svg
                viewBox="0 0 20 1000"
                preserveAspectRatio="none"
                className="h-full w-full text-forest dark:text-wheat-light"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
              >
                <path
                  d="M10 0 C9.4 125, 10.6 250, 10 375 C9.4 500, 10.6 625, 10 750 C9.4 875, 10.6 940, 10 1000"
                  strokeWidth="1.2"
                  opacity="0.16"
                  strokeDasharray={hasTrailingUpcoming ? '4 5' : undefined}
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Tapered growing primary root clipped to the exact same % as the root cap */}
              <svg
                viewBox="0 0 20 1000"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full text-forest dark:text-wheat-light"
                style={{
                  clipPath: `inset(0 0 ${(1 - tipProgress) * 100}% 0)`,
                }}
              >
                <path
                  d="M7.6 0 Q8.4 300 8.9 620 T9.3 1000 L10.7 1000 Q11.1 620 11.6 300 T12.4 0 Z"
                  fill="currentColor"
                  opacity="0.86"
                />
              </svg>

              {/* Pointed botanical root cap (calyptra) locked to tipProgress */}
              <svg
                viewBox="0 0 12 16"
                className="absolute left-[10px] h-4 w-3 -translate-x-1/2 -translate-y-[3px] text-forest transition-opacity duration-200 dark:text-wheat-light"
                style={{
                  top: `${tipProgress * 100}%`,
                  opacity: tipProgress > 0.01 ? 1 : 0,
                }}
              >
                <path
                  d="M6 15 C3.2 12 2.2 7.5 3.6 3.5 C4.3 1.8 5.2 1 6 1 C6.8 1 7.7 1.8 8.4 3.5 C9.8 7.5 8.8 12 6 15 Z"
                  fill="currentColor"
                />
              </svg>
            </div>

            <ol
              ref={listRef}
              className="divide-y divide-linen/80 border-b border-linen dark:divide-botanical-800 dark:border-botanical-800"
            >
              {visibleItems.map((entry, idx) => {
                const threshold =
                  visibleItems.length > 1
                    ? (idx + 0.35) / visibleItems.length
                    : 0.1;
                const reached = entry.upcoming
                  ? false
                  : tipProgress >= threshold;
                const isCurrent = entry.id === 'phd-ipk';

                return (
                  <li
                    key={entry.id}
                    className={`relative grid grid-cols-1 gap-2 py-4 transition-colors sm:grid-cols-12 sm:items-center sm:gap-4 ${
                      isCurrent ? 'bg-forest/[0.03] dark:bg-wheat-light/[0.03]' : ''
                    }`}
                  >
                    <LateralBranch
                      reached={reached}
                      isCurrent={isCurrent}
                      isUpcoming={Boolean(entry.upcoming)}
                    />

                    <div className="flex items-baseline gap-2.5 sm:col-span-3 lg:col-span-2">
                      <span
                        className={`font-mono text-xs font-medium tabular-nums ${
                          entry.upcoming || isCurrent
                            ? 'text-wheat dark:text-wheat-light'
                            : 'text-forest dark:text-wheat-light'
                        }`}
                      >
                        {entry.date}
                      </span>
                      <span className="font-mono text-[10px] tracking-wide text-ink-muted uppercase dark:text-ivory-muted">
                        {entry.kindLabel}
                      </span>
                    </div>

                    <div
                      className={
                        entry.photos?.length
                          ? 'flex flex-col gap-3 sm:col-span-9 sm:flex-row sm:items-center sm:justify-between lg:col-span-10'
                          : 'sm:col-span-9 lg:col-span-10'
                      }
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium leading-snug text-ink dark:text-ivory">
                          {entry.titleUrl ? (
                            <a
                              href={entry.titleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline decoration-linen underline-offset-4 transition-colors hover:text-forest hover:decoration-forest dark:decoration-botanical-700 dark:hover:text-wheat-light dark:hover:decoration-wheat-light"
                            >
                              {entry.title}
                            </a>
                          ) : (
                            entry.title
                          )}
                          <span className="mx-1.5 font-normal text-ink-muted/70 dark:text-ivory-muted/60">
                            ·
                          </span>
                          {entry.placeUrl ? (
                            <a
                              href={entry.placeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-normal text-ink-muted underline decoration-linen underline-offset-4 transition-colors hover:text-forest hover:decoration-forest dark:text-ivory-muted dark:decoration-botanical-700 dark:hover:text-wheat-light dark:hover:decoration-wheat-light"
                            >
                              {entry.place}
                            </a>
                          ) : (
                            <span className="font-normal text-ink-muted dark:text-ivory-muted">
                              {entry.place}
                            </span>
                          )}
                        </p>
                        {entry.detail && (
                          <p className="mt-0.5 text-xs italic text-ink-muted dark:text-ivory-muted">
                            {entry.detailUrl ? (
                              <a
                                href={entry.detailUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-linen underline-offset-4 transition-colors hover:text-forest hover:decoration-forest dark:decoration-botanical-700 dark:hover:text-wheat-light dark:hover:decoration-wheat-light"
                              >
                                {entry.detail}
                              </a>
                            ) : (
                              entry.detail
                            )}
                            {entry.detailNote && (
                              <>
                                <span
                                  aria-hidden="true"
                                  className="mx-1.5 not-italic text-ink-muted/70 dark:text-ivory-muted/60"
                                >
                                  ·
                                </span>
                                <span className="not-italic">
                                  {entry.detailNoteUrl ? (
                                    <a
                                      href={entry.detailNoteUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="underline decoration-linen underline-offset-4 transition-colors hover:text-forest hover:decoration-forest dark:decoration-botanical-700 dark:hover:text-wheat-light dark:hover:decoration-wheat-light"
                                    >
                                      {entry.detailNote}
                                    </a>
                                  ) : (
                                    entry.detailNote
                                  )}
                                </span>
                              </>
                            )}
                          </p>
                        )}
                      </div>

                      {entry.photos && entry.photos.length > 0 && (
                        <div className="flex shrink-0 items-center gap-2">
                          {entry.photos.map((photo) => (
                            <button
                              key={photo.url}
                              type="button"
                              onClick={() => openPhoto(entry, photo)}
                              aria-label={`Enlarge ${photo.label ?? 'photo'} for ${entry.title}`}
                              className="group relative aspect-[3/2] w-24 shrink-0 cursor-zoom-in overflow-hidden rounded-lg border border-linen bg-parchment/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:border-botanical-700 dark:bg-botanical-900 dark:focus-visible:outline-wheat-light sm:w-28"
                            >
                              <img
                                src={photo.thumbUrl ?? photo.url}
                                alt={photo.caption ?? entry.title}
                                loading="lazy"
                                decoding="async"
                                draggable={false}
                                className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04] ${
                                  photo.objectPosition === 'top'
                                    ? 'object-[50%_20%]'
                                    : 'object-center'
                                }`}
                              />
                              <div
                                aria-hidden="true"
                                data-image-shield
                                className="absolute inset-0"
                              />
                              {photo.label &&
                                entry.photos &&
                                entry.photos.length > 1 && (
                                  <span className="pointer-events-none absolute bottom-1 left-1 rounded bg-botanical-950/75 px-1 py-0.5 font-mono text-[9px] font-medium leading-none text-ivory backdrop-blur-xs">
                                    {photo.label}
                                  </span>
                                )}
                              <span className="pointer-events-none absolute right-1 bottom-1 inline-flex h-5 w-5 items-center justify-center rounded bg-botanical-950/70 text-ivory opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                                <Maximize2
                                  className="h-2.5 w-2.5"
                                  aria-hidden="true"
                                />
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Compact 1-line Tools & Software strip */}
          <div className="mt-8 flex flex-col gap-1.5 text-xs sm:flex-row sm:items-baseline sm:gap-4">
            <span className="shrink-0 font-mono font-semibold tracking-wider text-wheat uppercase dark:text-wheat-light">
              Toolkit
            </span>
            <p className="leading-relaxed text-ink-muted dark:text-ivory-muted">
              {toolkitSummary.join(' · ')}
            </p>
          </div>
        </div>
      </section>

      {/* Lab, greenhouse & field snapshots */}
      <section className="border-t border-linen/80 py-14 transition-colors duration-200 dark:border-botanical-800 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <LabPhotoBunch photos={labPhotoBunch} />
        </div>
      </section>

      {/* Shared Timeline Photo Lightbox */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="academic-photo-lightbox-title"
          onClick={closePhoto}
          className="fixed inset-0 z-50 flex items-center justify-center bg-botanical-950/88 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            ref={lightboxRef}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-linen bg-alabaster shadow-2xl dark:border-botanical-700 dark:bg-botanical-900"
          >
            <div className="flex items-start justify-between gap-4 border-b border-linen px-5 py-4 dark:border-botanical-700 sm:px-6">
              <div>
                <p className="font-mono text-xs text-forest dark:text-wheat-light">
                  {selectedPhoto.meta}
                </p>
                <h3
                  id="academic-photo-lightbox-title"
                  className="mt-0.5 font-serif text-xl font-medium text-ink dark:text-ivory"
                >
                  {selectedPhoto.title}
                </h3>
              </div>
              <button
                type="button"
                data-modal-initial-focus
                onClick={closePhoto}
                aria-label="Close photo preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-linen text-ink-muted transition-colors hover:border-forest hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:border-botanical-700 dark:text-ivory-muted dark:hover:text-ivory dark:focus-visible:outline-wheat-light"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative bg-botanical-950">
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.caption ?? selectedPhoto.title}
                draggable={false}
                className="max-h-[70vh] w-full object-contain"
              />
              <div
                aria-hidden="true"
                data-image-shield
                className="absolute inset-0"
              />
            </div>
            {selectedPhoto.caption && (
              <p className="border-t border-linen px-5 py-3.5 text-sm text-ink-muted dark:border-botanical-700 dark:text-ivory-muted sm:px-6">
                {selectedPhoto.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
