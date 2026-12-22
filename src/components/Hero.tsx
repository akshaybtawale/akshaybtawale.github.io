import { useState } from 'react';
import { ArrowRight, ExternalLink, FileText, Mail } from 'lucide-react';
import { PROFILE_PHOTO_URL, profile } from '../data/portfolio';
import { HerbariumWatermark } from './HerbariumWatermark';

interface HeroProps {
  onOpenCvPreview: () => void;
}

export function Hero({ onOpenCvPreview }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-linen/80 pt-12 pb-14 transition-colors duration-200 dark:border-botanical-800 sm:pt-18 sm:pb-18"
    >
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Intro */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="space-y-6">
              <p className="text-sm font-medium text-forest dark:text-wheat-light">
                {profile.role}
                <span className="mx-2 text-ink-muted/60 dark:text-ivory-muted/50">
                  ·
                </span>
                <span className="text-ink-muted dark:text-ivory-muted">
                  <a
                    href={profile.externalLinks.ipk}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-linen underline-offset-4 transition-colors hover:text-forest hover:decoration-forest dark:decoration-botanical-700 dark:hover:text-wheat-light dark:hover:decoration-wheat-light"
                  >
                    IPK Gatersleben
                  </a>{' '}
                  &amp; Georg-August-Universität Göttingen
                </span>
              </p>

              <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-medium leading-[1.06] tracking-tight text-ink dark:text-ivory">
                {profile.fullName}
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-ink-muted dark:text-ivory-muted sm:text-xl">
                {profile.tagline}
              </p>

              {/* Primary CTA & Quiet Secondary Action */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#publications"
                  className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:bg-wheat-bright dark:text-botanical-950 dark:hover:bg-wheat-light dark:focus-visible:outline-wheat-light"
                >
                  View Publications
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenCvPreview}
                  className="hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-linen bg-white/90 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-forest/50 hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:border-botanical-700 dark:bg-botanical-900/90 dark:text-ivory dark:hover:border-wheat-light/60 dark:hover:text-wheat-light sm:inline-flex"
                >
                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Preview CV
                </button>
              </div>
            </div>

            {/* Quiet Unboxed Academic Profile Links & Theme Toggle */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-linen pt-5 text-sm dark:border-botanical-800">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-ink-muted dark:text-ivory-muted">
                <a
                  href={profile.links.scholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap font-medium transition-colors hover:text-forest dark:hover:text-wheat-light"
                >
                  Google Scholar
                  <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-linen dark:text-botanical-700">
                  ·
                </span>
                <a
                  href={profile.links.orcid}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap font-medium transition-colors hover:text-forest dark:hover:text-wheat-light"
                >
                  ORCID
                  <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-linen dark:text-botanical-700">
                  ·
                </span>
                <a
                  href={profile.links.researchgate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap font-medium transition-colors hover:text-forest dark:hover:text-wheat-light"
                >
                  ResearchGate
                  <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-linen dark:text-botanical-700">
                  ·
                </span>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap font-medium transition-colors hover:text-forest dark:hover:text-wheat-light"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true" className="text-linen dark:text-botanical-700">
                  ·
                </span>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap font-medium transition-colors hover:text-forest dark:hover:text-wheat-light"
                >
                  GitHub
                </a>
                <span aria-hidden="true" className="text-linen dark:text-botanical-700">
                  ·
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1 whitespace-nowrap font-medium transition-colors hover:text-forest dark:hover:text-wheat-light"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Profile Portrait with peeking herbarium plate */}
          <div className="relative flex justify-center lg:col-span-5 lg:justify-center lg:pr-12 xl:pr-16">
            <div className="relative w-full max-w-[280px] sm:max-w-[300px] lg:max-w-[310px]">
              <HerbariumWatermark />
              <figure className="relative z-10 w-full overflow-hidden rounded-2xl border border-linen bg-parchment/90 p-2.5 backdrop-blur-[1px] transition-colors duration-200 dark:border-botanical-700 dark:bg-botanical-900/95">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-linen/50 dark:bg-botanical-800">
                {imgFailed ? (
                  <div className="flex h-full w-full items-center justify-center bg-parchment text-forest dark:bg-botanical-850 dark:text-wheat-light">
                    <span className="font-serif text-5xl font-medium tracking-tight">
                      AT
                    </span>
                  </div>
                ) : (
                  <>
                    <img
                      src={PROFILE_PHOTO_URL}
                      alt={`Portrait of ${profile.fullName}, PhD Researcher at IPK Gatersleben`}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                    <div aria-hidden="true" data-image-shield className="absolute inset-0" />
                  </>
                )}
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-1 pt-2.5 text-xs text-ink-muted dark:text-ivory-muted">
                <span className="font-medium text-ink dark:text-ivory">
                  {profile.shortName}
                </span>
                <span>Gatersleben, Germany</span>
              </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
