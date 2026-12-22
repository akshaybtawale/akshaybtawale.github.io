import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Sparkles,
  X,
} from 'lucide-react';
import type { LabPhotoCategory, LabPhotoItem } from '../data/portfolio';
import { useModalFocus } from '../utils/useModalFocus';

interface LabPhotoBunchProps {
  photos: LabPhotoItem[];
}

type FilterOption = 'all' | LabPhotoCategory;

const FILTER_OPTIONS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'lab', label: 'Lab & Greenhouse' },
  { id: 'field', label: 'Fieldwork' },
];

const ASPECT_CLASSES: Record<LabPhotoItem['aspect'], string> = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  wide: 'aspect-[16/10]',
};

const OBJECT_POS_CLASSES: Record<
  NonNullable<LabPhotoItem['objectPosition']>,
  string
> = {
  top: 'object-[50%_18%]',
  upper: 'object-[50%_28%]',
  center: 'object-center',
};

const TILT_CLASSES = [
  '-rotate-[1.4deg] translate-y-1',
  'rotate-[1.1deg] -translate-y-0.5',
  '-rotate-[0.8deg] translate-y-0.5',
  'rotate-[1.6deg] translate-y-1.5',
  '-rotate-[1.2deg] -translate-y-0.5',
  'rotate-[0.9deg] translate-y-1',
  'rotate-[1.3deg] -translate-y-1',
  '-rotate-[1.6deg] translate-y-0.5',
];

export function LabPhotoBunch({ photos }: LabPhotoBunchProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [layoutMode, setLayoutMode] = useState<'bunch' | 'grid'>('bunch');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [colCount, setColCount] = useState<number>(4);

  // Use real column stacks instead of CSS multi-column (`columns-*`) to prevent
  // Safari/WebKit from slicing or misplacing rotated/transformed cards across breaks.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const xl = window.matchMedia('(min-width: 1280px)');
    const lg = window.matchMedia('(min-width: 1024px)');
    const sm = window.matchMedia('(min-width: 640px)');
    const sync = () => {
      if (xl.matches) setColCount(4);
      else if (lg.matches) setColCount(3);
      else if (sm.matches) setColCount(2);
      else setColCount(1);
    };
    sync();
    xl.addEventListener('change', sync);
    lg.addEventListener('change', sync);
    sm.addEventListener('change', sync);
    return () => {
      xl.removeEventListener('change', sync);
      lg.removeEventListener('change', sync);
      sm.removeEventListener('change', sync);
    };
  }, []);

  const filteredPhotos = useMemo(() => {
    if (activeFilter === 'all') return photos;
    return photos.filter((photo) => photo.category === activeFilter);
  }, [activeFilter, photos]);

  // Chunk filtered photos into balanced column buckets while keeping original indices
  const columns = useMemo(() => {
    const safeCols = Math.max(1, Math.min(colCount, filteredPhotos.length || 1));
    const buckets: Array<Array<{ photo: LabPhotoItem; index: number }>> =
      Array.from({ length: safeCols }, () => []);
    const chunkSize = Math.ceil(filteredPhotos.length / safeCols);
    filteredPhotos.forEach((photo, index) => {
      const col = Math.min(safeCols - 1, Math.floor(index / chunkSize));
      buckets[col].push({ photo, index });
    });
    return buckets;
  }, [colCount, filteredPhotos]);

  const counts = useMemo(() => {
    const map: Record<FilterOption, number> = {
      all: photos.length,
      lab: 0,
      field: 0,
    };
    for (const p of photos) {
      map[p.category] += 1;
    }
    return map;
  }, [photos]);

  const activePhoto =
    activeIndex !== null ? filteredPhotos[activeIndex] ?? null : null;

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const lightboxRef = useRef<HTMLDivElement>(null);

  const handleExtraKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    },
    [showNext, showPrev]
  );

  useModalFocus(activeIndex !== null, lightboxRef, closeLightbox, handleExtraKey);

  const handleFilterChange = (next: FilterOption) => {
    setActiveFilter(next);
    setActiveIndex(null);
  };

  return (
    <div id="lab-snapshots" className="pt-4">
      {/* Header + Quiet Controls */}
      <div className="flex flex-col gap-6 border-b border-linen pb-6 dark:border-botanical-800 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-wheat dark:text-wheat-light">
            Behind the Research
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink dark:text-ivory sm:text-[2.125rem]">
            Lab, greenhouse &amp; field snapshots
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted dark:text-ivory-muted">
            Candid moments from greenhouse trials, root excavations, and bench
            work. Click any print to view full size.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {/* Underline filter tabs */}
          <div
            role="tablist"
            aria-label="Filter snapshots by setting"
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
                  onClick={() => handleFilterChange(opt.id)}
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

          <span
            className="hidden h-4 w-px bg-linen dark:bg-botanical-700 sm:block"
            aria-hidden="true"
          />

          {/* Bunch / Neat Grid switch */}
          <div
            role="group"
            aria-label="Photo layout style"
            className="inline-flex items-center rounded-lg border border-linen bg-parchment/60 p-0.5 dark:border-botanical-700 dark:bg-botanical-900/70"
          >
            <button
              type="button"
              onClick={() => setLayoutMode('bunch')}
              aria-pressed={layoutMode === 'bunch'}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                layoutMode === 'bunch'
                  ? 'bg-alabaster text-ink shadow-xs dark:bg-botanical-800 dark:text-ivory'
                  : 'text-ink-muted hover:text-ink dark:text-ivory-muted dark:hover:text-ivory'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Bunch
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('grid')}
              aria-pressed={layoutMode === 'grid'}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                layoutMode === 'grid'
                  ? 'bg-alabaster text-ink shadow-xs dark:bg-botanical-800 dark:text-ivory'
                  : 'text-ink-muted hover:text-ink dark:text-ivory-muted dark:hover:text-ivory'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              Grid
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Masonry Photo Bunch (real columns for Safari stability) / Neat CSS Grid */}
      {layoutMode === 'bunch' ? (
        <div
          className="mt-9 grid grid-cols-1 items-start gap-5 px-1 sm:grid-cols-2 sm:gap-6 sm:px-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {columns.map((bucket, colIdx) => (
            <div key={colIdx} className="flex min-w-0 flex-col gap-6 sm:gap-7">
              {bucket.map(({ photo, index }) => {
                const tiltClass = TILT_CLASSES[index % TILT_CLASSES.length];
                const objectPos =
                  OBJECT_POS_CLASSES[photo.objectPosition ?? 'center'];

                return (
                  <figure
                    key={photo.id}
                    className={`relative min-w-0 transition-transform duration-300 ease-out hover:z-20 ${tiltClass} hover:translate-y-0 hover:rotate-0 hover:scale-[1.02]`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="group block w-full cursor-zoom-in rounded-sm border border-linen/90 bg-white p-2 pb-3 text-left shadow-[0_10px_28px_-14px_rgba(24,42,35,0.28)] transition-shadow duration-300 hover:shadow-[0_20px_38px_-16px_rgba(24,42,35,0.38)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest dark:border-botanical-700/90 dark:bg-botanical-900 dark:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.65)] dark:focus-visible:outline-wheat-light"
                    >
                      <div
                        className={`relative w-full overflow-hidden rounded-[2px] bg-parchment/80 dark:bg-botanical-950 ${ASPECT_CLASSES[photo.aspect]}`}
                      >
                        <img
                          src={photo.thumbUrl ?? photo.url}
                          alt={photo.caption}
                          loading="lazy"
                          draggable={false}
                          className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${objectPos}`}
                        />
                        <div
                          aria-hidden="true"
                          data-image-shield
                          className="absolute inset-0"
                        />
                        <span className="pointer-events-none absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-md bg-botanical-950/70 text-ivory opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>

                      <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-0.5">
                        <span className="truncate font-serif text-[0.95rem] font-medium leading-tight text-ink dark:text-ivory">
                          {photo.title}
                        </span>
                        <span className="shrink-0 font-mono text-[10px] tracking-wide text-ink-muted/85 uppercase dark:text-ivory-muted/80">
                          {photo.categoryLabel}
                        </span>
                        <span className="sr-only"> — open full size</span>
                      </figcaption>
                    </button>
                  </figure>
                );
              })}
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-9 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPhotos.map((photo, index) => {
            const objectPos =
              OBJECT_POS_CLASSES[photo.objectPosition ?? 'center'];

            return (
              <figure key={photo.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group block w-full cursor-zoom-in overflow-hidden rounded-xl border border-linen bg-white/80 p-1.5 text-left shadow-xs transition-colors duration-200 hover:border-forest/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest dark:border-botanical-700 dark:bg-botanical-900/70 dark:hover:border-wheat-light/40 dark:focus-visible:outline-wheat-light"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-parchment/80 dark:bg-botanical-950">
                    <img
                      src={photo.thumbUrl ?? photo.url}
                      alt={photo.caption}
                      loading="lazy"
                      draggable={false}
                      className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${objectPos}`}
                    />
                    <div
                      aria-hidden="true"
                      data-image-shield
                      className="absolute inset-0"
                    />
                    <span className="pointer-events-none absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-md bg-botanical-950/70 text-ivory opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-0.5 pb-1">
                    <span className="truncate font-serif text-[0.95rem] font-medium leading-tight text-ink dark:text-ivory">
                      {photo.title}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] tracking-wide text-ink-muted/85 uppercase dark:text-ivory-muted/80">
                      {photo.categoryLabel}
                    </span>
                    <span className="sr-only"> — open full size</span>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>
      )}

      {/* Keyboard-Navigable Fullscreen Lightbox */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lab-photo-lightbox-title"
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-botanical-950/90 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            ref={lightboxRef}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-linen bg-alabaster shadow-2xl dark:border-botanical-700 dark:bg-botanical-900"
          >
            {/* Top Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-linen px-5 py-3.5 dark:border-botanical-700 sm:px-6">
              <div className="min-w-0">
                <p className="font-mono text-xs text-forest dark:text-wheat-light">
                  {activePhoto.categoryLabel}
                  <span className="mx-2 text-ink-muted/50 dark:text-ivory-muted/40">
                    ·
                  </span>
                  <span className="tabular-nums text-ink-muted dark:text-ivory-muted">
                    {activeIndex + 1} / {filteredPhotos.length}
                  </span>
                </p>
                <h3
                  id="lab-photo-lightbox-title"
                  className="mt-0.5 truncate font-serif text-xl font-medium text-ink dark:text-ivory"
                >
                  {activePhoto.title}
                </h3>
              </div>

              <button
                type="button"
                data-modal-initial-focus
                onClick={closeLightbox}
                aria-label="Close photo preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-linen text-ink-muted transition-colors hover:border-forest hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:border-botanical-700 dark:text-ivory-muted dark:hover:border-wheat-light dark:hover:text-ivory dark:focus-visible:outline-wheat-light"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-botanical-950">
              <img
                src={activePhoto.url}
                alt={activePhoto.caption}
                draggable={false}
                className="max-h-[68vh] w-full object-contain"
              />
              <div aria-hidden="true" data-image-shield className="absolute inset-0" />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute top-1/2 left-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/20 bg-botanical-950/65 text-ivory backdrop-blur-xs transition-colors hover:bg-botanical-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wheat-light"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute top-1/2 right-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/20 bg-botanical-950/65 text-ivory backdrop-blur-xs transition-colors hover:bg-botanical-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wheat-light"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <p className="border-t border-linen px-5 py-3.5 text-sm leading-relaxed text-ink-muted dark:border-botanical-700 dark:text-ivory-muted sm:px-6">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
