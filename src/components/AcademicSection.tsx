import { useCallback, useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import {
  conferences,
  education,
  honors,
  labPhotoBunch,
  outreach,
  researchExperience,
  toolkitCategories,
  type ConferenceItem,
  type ConferencePhoto,
  type ExperienceItem,
} from '../data/portfolio';
import { useModalFocus } from '../utils/useModalFocus';
import { LabPhotoBunch } from './LabPhotoBunch';

interface LightboxPhoto {
  url: string;
  title: string;
  meta: string;
  caption?: string;
}

export function AcademicSection() {
  const [selectedPhoto, setSelectedPhoto] = useState<LightboxPhoto | null>(
    null
  );
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closePhoto = useCallback(() => setSelectedPhoto(null), []);

  useModalFocus(selectedPhoto !== null, lightboxRef, closePhoto);

  const openLabPhoto = (item: ExperienceItem) => {
    if (!item.groupPhotoUrl) return;
    setSelectedPhoto({
      url: item.groupPhotoUrl,
      title: item.group,
      meta: `${item.period} · ${item.institution}`,
      caption: item.groupPhotoCaption,
    });
  };

  const openConfPhoto = (conf: ConferenceItem, photo: ConferencePhoto) => {
    setSelectedPhoto({
      url: photo.url,
      title: photo.label ? `${conf.event} — ${photo.label}` : conf.event,
      meta: `${conf.date} · ${conf.location}`,
      caption: photo.caption ?? conf.title,
    });
  };

  return (
    <div id="academic">
      {/* Education & Experience */}
      <section className="border-t border-linen/80 bg-parchment/45 py-16 transition-colors duration-200 dark:border-botanical-800 dark:bg-botanical-900/50 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-wheat dark:text-wheat-light">
                Academic Trajectory
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink dark:text-ivory sm:text-[2.125rem]">
                Education &amp; Research Experience
              </h2>
            </div>

            <div className="space-y-12 lg:col-span-8">
              {/* Education */}
              <div>
                <h3 className="border-b border-linen pb-2.5 text-xs font-semibold tracking-wide text-ink-muted dark:border-botanical-700 dark:text-ivory-muted">
                  Education
                </h3>
                <div className="divide-y divide-linen/80 dark:divide-botanical-800">
                  {education.map((edu) => (
                    <article key={edu.degree} className="py-6 first:pt-5 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-xl font-medium text-ink dark:text-ivory">
                          {edu.degree}
                        </h4>
                        <span className="font-mono text-xs tabular-nums text-ink-muted dark:text-ivory-muted">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-forest dark:text-wheat-light">
                        {edu.institution}
                        {edu.hostNote ? ` · ${edu.hostNote}` : ''}
                      </p>
                      <p className="mt-1 text-xs text-ink-muted dark:text-ivory-muted">
                        {edu.location}
                        {edu.grade ? ` · ${edu.grade}` : ''}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink/90 dark:text-ivory/85">
                        <span className="font-semibold text-ink dark:text-ivory">
                          {edu.thesisLabel}:
                        </span>{' '}
                        <span className="italic">{edu.thesisTitle}</span>
                      </p>
                      <p className="mt-1.5 text-xs text-ink-muted dark:text-ivory-muted">
                        Supervisors: {edu.supervisors}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              {/* Research Appointments */}
              <div>
                <h3 className="border-b border-linen pb-2.5 text-xs font-semibold tracking-wide text-ink-muted dark:border-botanical-700 dark:text-ivory-muted">
                  Research Appointments
                </h3>
                <div className="divide-y divide-linen/80 dark:divide-botanical-800">
                  {researchExperience.map((item) => (
                    <div
                      key={`${item.role}-${item.period}`}
                      className="grid grid-cols-1 gap-3 py-5 first:pt-5 last:pb-0 sm:grid-cols-12 sm:gap-4"
                    >
                      <div className="font-mono text-xs tabular-nums text-ink-muted dark:text-ivory-muted sm:col-span-3 sm:pt-0.5">
                        {item.period}
                      </div>
                      <div
                        className={
                          item.groupPhotoUrl
                            ? 'flex flex-col gap-4 sm:col-span-9 md:flex-row md:items-start md:justify-between'
                            : 'sm:col-span-9'
                        }
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-ink dark:text-ivory">
                            {item.role}
                            <span className="mx-1.5 font-normal text-ink-muted dark:text-ivory-muted">
                              ·
                            </span>
                            <span className="font-normal text-forest dark:text-wheat-light">
                              {item.institution}
                            </span>
                          </p>
                          <p className="mt-0.5 text-xs text-ink-muted dark:text-ivory-muted">
                            {item.group}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted dark:text-ivory-muted">
                            {item.summary}
                          </p>
                        </div>

                        {item.groupPhotoUrl && (
                          <button
                            type="button"
                            onClick={() => openLabPhoto(item)}
                            aria-label={`Enlarge group photo for ${item.group}`}
                            className="group relative aspect-[3/2] w-full shrink-0 cursor-zoom-in overflow-hidden rounded-xl border border-linen bg-parchment/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:border-botanical-700 dark:bg-botanical-900 dark:focus-visible:outline-wheat-light md:w-48 lg:w-52"
                          >
                            <img
                              src={item.groupPhotoUrl}
                              alt={
                                item.groupPhotoCaption ??
                                `${item.group} group photo at ${item.institution}`
                              }
                              loading="lazy"
                              decoding="async"
                              draggable={false}
                              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <div aria-hidden="true" data-image-shield className="absolute inset-0" />
                            <span className="pointer-events-none absolute right-2 bottom-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-botanical-950/70 text-ivory opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                              <Maximize2 className="h-3 w-3" aria-hidden="true" />
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Honors, Fellowships, Conferences & Outreach */}
      <section className="border-t border-linen/80 py-16 transition-colors duration-200 dark:border-botanical-800 sm:py-24">
        <div className="mx-auto max-w-[1400px] space-y-20 px-5 sm:px-8 lg:px-12">
          {/* Conferences & Talks */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-wheat dark:text-wheat-light">
                Conferences &amp; Talks
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink dark:text-ivory sm:text-[2.125rem]">
                Symposia &amp; presentations
              </h2>
            </div>

            <div className="divide-y divide-linen border-y border-linen dark:divide-botanical-800 dark:border-botanical-800 lg:col-span-8">
              {conferences.map((conf) => (
                <article
                  key={`${conf.event}-${conf.date}`}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-5"
                >
                  <div className="sm:col-span-3">
                    <p
                      className={`font-mono text-xs font-medium tabular-nums ${
                        conf.upcoming
                          ? 'text-wheat dark:text-wheat-light'
                          : 'text-forest dark:text-emerald-300'
                      }`}
                    >
                      {conf.date}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted dark:text-ivory-muted">
                      {conf.format}
                    </p>
                  </div>
                  <div
                    className={
                      conf.photos?.length
                        ? 'flex flex-col gap-4 sm:col-span-9 md:flex-row md:items-start md:justify-between'
                        : 'sm:col-span-9'
                    }
                  >
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-lg font-medium leading-snug text-ink dark:text-ivory">
                        {conf.event}
                      </h3>
                      <p className="mt-0.5 text-xs text-ink-muted dark:text-ivory-muted">
                        {conf.location}
                      </p>
                      {conf.title && (
                        <p className="mt-2 text-sm text-ink/90 dark:text-ivory/85">
                          <span className="italic">{conf.title}</span>
                          {conf.authors ? (
                            <span className="block text-xs text-ink-muted dark:text-ivory-muted">
                              {conf.authors}
                            </span>
                          ) : null}
                        </p>
                      )}
                    </div>

                    {conf.photos && conf.photos.length > 0 && (
                      <div
                        className={
                          conf.photos.length > 1
                            ? 'grid shrink-0 grid-cols-2 gap-2.5 md:w-[310px] lg:w-[340px]'
                            : 'shrink-0 md:w-48 lg:w-52'
                        }
                      >
                        {conf.photos.map((photo) => (
                          <button
                            key={photo.url}
                            type="button"
                            onClick={() => openConfPhoto(conf, photo)}
                            aria-label={`Enlarge ${photo.label ?? 'photo'} for ${conf.event}`}
                            className="group relative aspect-[3/2] w-full cursor-zoom-in overflow-hidden rounded-xl border border-linen bg-parchment/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:border-botanical-700 dark:bg-botanical-900 dark:focus-visible:outline-wheat-light"
                          >
                            <img
                              src={photo.url}
                              alt={photo.caption ?? `${conf.event} photo`}
                              loading="lazy"
                              decoding="async"
                              draggable={false}
                              className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                                photo.objectPosition === 'top'
                                  ? 'object-[50%_20%]'
                                  : 'object-center'
                              }`}
                            />
                            <div aria-hidden="true" data-image-shield className="absolute inset-0" />
                            {photo.label && conf.photos && conf.photos.length > 1 && (
                              <span className="pointer-events-none absolute bottom-1.5 left-1.5 rounded bg-botanical-950/75 px-1.5 py-0.5 font-mono text-[10px] font-medium text-ivory backdrop-blur-xs">
                                {photo.label}
                              </span>
                            )}
                            <span className="pointer-events-none absolute right-2 bottom-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-botanical-950/70 text-ivory opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                              <Maximize2 className="h-3 w-3" aria-hidden="true" />
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Honors & Outreach two-column editorial split */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-14">
            {/* Honors & Fellowships */}
            <div>
              <p className="text-xs font-semibold tracking-wider text-wheat dark:text-wheat-light">
                Honors &amp; Fellowships
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-ink dark:text-ivory sm:text-3xl">
                Awards &amp; recognition
              </h2>
              <div className="mt-6 divide-y divide-linen border-y border-linen dark:divide-botanical-800 dark:border-botanical-800">
                {honors.map((honor) => (
                  <article key={honor.title} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-lg font-medium text-ink dark:text-ivory">
                        {honor.title}
                      </h3>
                      <span className="font-mono text-xs tabular-nums text-forest dark:text-wheat-light">
                        {honor.year}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-ink-muted dark:text-ivory-muted">
                      {honor.organization} · {honor.location}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted dark:text-ivory-muted">
                      {honor.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Outreach & Academic Service */}
            <div>
              <p className="text-xs font-semibold tracking-wider text-wheat dark:text-wheat-light">
                Outreach &amp; Service
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-ink dark:text-ivory sm:text-3xl">
                Science communication
              </h2>
              <div className="mt-6 divide-y divide-linen border-y border-linen dark:divide-botanical-800 dark:border-botanical-800">
                {outreach.map((item) => (
                  <article key={item.organization} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-lg font-medium text-ink dark:text-ivory">
                        {item.role} — {item.organization}
                      </h3>
                      <span className="font-mono text-xs tabular-nums text-forest dark:text-wheat-light">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-ink-muted dark:text-ivory-muted">
                      {item.location}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted dark:text-ivory-muted">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <LabPhotoBunch photos={labPhotoBunch} />
        </div>
      </section>

      {/* Methods & Technical Toolkit (Hairline-ruled quiet prose grid) */}
      <section className="border-t border-linen/80 bg-parchment/45 py-16 transition-colors duration-200 dark:border-botanical-800 dark:bg-botanical-900/50 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-wheat dark:text-wheat-light">
              Technical Toolkit
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink dark:text-ivory sm:text-[2.125rem]">
              Methods, software &amp; experimental workflows
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-linen pt-8 dark:border-botanical-700 sm:grid-cols-2">
            {toolkitCategories.map((cat) => (
              <div
                key={cat.title}
                className="border-b border-linen/80 pb-6 dark:border-botanical-800"
              >
                <h3 className="font-serif text-lg font-medium text-forest dark:text-wheat-light">
                  {cat.title}
                </h3>
                <p className="mt-1 text-xs text-ink-muted dark:text-ivory-muted">
                  {cat.description}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/90 dark:text-ivory/85">
                  {cat.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shared Academic & Conference Photo Lightbox */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="academic-photo-lightbox-title"
          onClick={() => setSelectedPhoto(null)}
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
