import { useCallback, useMemo, useRef, useState } from 'react';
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

export function AcademicSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<LightboxPhoto | null>(
    null
  );
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closePhoto = useCallback(() => setSelectedPhoto(null), []);

  useModalFocus(selectedPhoto !== null, lightboxRef, closePhoto);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'all') return timelineItems;
    return timelineItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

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
      {/* Compact Unified Academic Timeline */}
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

          <ol className="divide-y divide-linen/80 border-b border-linen dark:divide-botanical-800 dark:border-botanical-800">
            {visibleItems.map((entry) => (
              <li
                key={entry.id}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
              >
                <div className="flex items-baseline gap-2.5 sm:col-span-3 lg:col-span-2">
                  <span
                    className={`font-mono text-xs font-medium tabular-nums ${
                      entry.upcoming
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
                            src={photo.url}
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
                          <div aria-hidden="true" data-image-shield className="absolute inset-0" />
                          {photo.label && entry.photos && entry.photos.length > 1 && (
                            <span className="pointer-events-none absolute bottom-1 left-1 rounded bg-botanical-950/75 px-1 py-0.5 font-mono text-[9px] font-medium leading-none text-ivory backdrop-blur-xs">
                              {photo.label}
                            </span>
                          )}
                          <span className="pointer-events-none absolute right-1 bottom-1 inline-flex h-5 w-5 items-center justify-center rounded bg-botanical-950/70 text-ivory opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                            <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>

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
              <div aria-hidden="true" data-image-shield className="absolute inset-0" />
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
