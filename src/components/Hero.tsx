import { useState } from 'react';
import { ArrowRight, ExternalLink, Mail } from 'lucide-react';
import { PROFILE_PHOTO_URL, profile } from '../data/portfolio';
import { HerbariumWatermark } from './HerbariumWatermark';

export function Hero() {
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

              {/* Primary CTA */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#publications"
                  className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:bg-wheat-bright dark:text-botanical-950 dark:hover:bg-wheat-light dark:focus-visible:outline-wheat-light"
                >
                  View Publications
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quiet Unboxed Academic Profile Links */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-linen pt-5 text-sm dark:border-botanical-800">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-ink-muted dark:text-ivory-muted">
                {[
                  {
                    label: 'Google Scholar',
                    href: profile.links.scholar,
                    external: true,
                    kind: 'external' as const,
                  },
                  {
                    label: 'ResearchGate',
                    href: profile.links.researchgate,
                    external: true,
                    kind: 'external' as const,
                  },
                  {
                    label: 'ORCID',
                    href: profile.links.orcid,
                    external: true,
                    kind: 'external' as const,
                  },
                  {
                    label: 'LinkedIn',
                    href: profile.links.linkedin,
                    external: true,
                    kind: 'plain' as const,
                  },
                  {
                    label: 'GitHub',
                    href: profile.links.github,
                    external: true,
                    kind: 'plain' as const,
                  },
                  {
                    label: 'Email',
                    href: `mailto:${profile.email}`,
                    external: false,
                    kind: 'mail' as const,
                  },
                ].map((link, index) => (
                  <span key={link.label} className="inline-flex items-center gap-4">
                    {index > 0 && (
                      <span
                        aria-hidden="true"
                        className="text-linen dark:text-botanical-700"
                      >
                        ·
                      </span>
                    )}
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="group relative inline-flex items-center gap-1 whitespace-nowrap pb-0.5 font-medium transition-colors duration-200 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:rounded-full after:bg-gradient-to-r after:from-forest after:to-wheat after:transition-transform after:duration-300 after:ease-out hover:text-forest hover:after:scale-x-100 focus-visible:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest focus-visible:after:scale-x-100 motion-reduce:after:transition-none dark:after:from-wheat-light dark:after:to-wheat-bright dark:hover:text-wheat-light dark:focus-visible:text-wheat-light dark:focus-visible:outline-wheat-light"
                    >
                      {link.kind === 'mail' && (
                        <Mail
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-px group-focus-visible:-translate-y-px motion-reduce:transition-none"
                          aria-hidden="true"
                        />
                      )}
                      {link.label}
                      {link.kind === 'external' && (
                        <ExternalLink
                          className="h-3 w-3 opacity-65 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:opacity-100 motion-reduce:transition-none"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Profile Portrait with peeking herbarium plate */}
          <div className="relative flex justify-center pr-20 sm:pr-0 lg:col-span-5 lg:justify-center lg:pr-12 xl:pr-16">
            <div className="relative w-full max-w-[205px] sm:max-w-[300px] lg:max-w-[310px]">
              <HerbariumWatermark />
              <figure className="relative z-10 w-full overflow-hidden rounded-2xl border border-linen bg-parchment/90 p-2 backdrop-blur-[1px] transition-colors duration-200 dark:border-botanical-700 dark:bg-botanical-900/95 sm:p-2.5">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-linen/50 dark:bg-botanical-800">
                {imgFailed ? (
                  <div className="flex h-full w-full items-center justify-center bg-parchment text-forest dark:bg-botanical-850 dark:text-wheat-light">
                    <span className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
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
              <figcaption className="flex flex-col items-start gap-0.5 px-1 pt-2 text-[11px] leading-snug text-ink-muted dark:text-ivory-muted sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-2.5 sm:text-xs">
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
