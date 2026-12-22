import { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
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
                    id: 'scholar',
                    label: 'Google Scholar',
                    href: profile.links.scholar,
                    external: true,
                  },
                  {
                    id: 'researchgate',
                    label: 'ResearchGate',
                    href: profile.links.researchgate,
                    external: true,
                  },
                  {
                    id: 'orcid',
                    label: 'ORCID',
                    href: profile.links.orcid,
                    external: true,
                  },
                  {
                    id: 'linkedin',
                    label: 'LinkedIn',
                    href: profile.links.linkedin,
                    external: true,
                  },
                  {
                    id: 'github',
                    label: 'GitHub',
                    href: profile.links.github,
                    external: true,
                  },
                  {
                    id: 'email',
                    label: 'Email',
                    href: `mailto:${profile.email}`,
                    external: false,
                  },
                ].map((link, index) => (
                  <span key={link.id} className="inline-flex items-center gap-4">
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
                      className="group relative inline-flex items-center gap-1.5 whitespace-nowrap pb-0.5 font-medium transition-colors duration-200 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:rounded-full after:bg-gradient-to-r after:from-forest after:to-wheat after:transition-transform after:duration-300 after:ease-out hover:text-forest hover:after:scale-x-100 focus-visible:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest focus-visible:after:scale-x-100 motion-reduce:after:transition-none dark:after:from-wheat-light dark:after:to-wheat-bright dark:hover:text-wheat-light dark:focus-visible:text-wheat-light dark:focus-visible:outline-wheat-light"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center transition-transform duration-200 group-hover:-translate-y-px group-focus-visible:-translate-y-px motion-reduce:transition-none"
                      >
                        {link.id === 'scholar' && (
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-[#4285F4] dark:fill-[#6EA8FF]">
                            <path d="M5.242 13.769 0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269ZM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z" />
                          </svg>
                        )}
                        {link.id === 'researchgate' && (
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-[#00A899] dark:fill-[#00CCBB]">
                            <text
                              x="1"
                              y="20.5"
                              fontFamily="Georgia, Cambria, serif"
                              fontWeight="700"
                              fontSize="19.5"
                            >
                              R
                            </text>
                            <text
                              x="14.5"
                              y="10.5"
                              fontFamily="Georgia, Cambria, serif"
                              fontWeight="700"
                              fontSize="10.5"
                            >
                              G
                            </text>
                          </svg>
                        )}
                        {link.id === 'orcid' && (
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-[#A6CE39]">
                            <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z" />
                          </svg>
                        )}
                        {link.id === 'linkedin' && (
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-[#0A66C2] dark:fill-[#4F9DF0]">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                          </svg>
                        )}
                        {link.id === 'github' && (
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-[#181717] dark:fill-ivory">
                            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                          </svg>
                        )}
                        {link.id === 'email' && (
                          <Mail className="h-3.5 w-3.5 text-forest dark:text-wheat-light" aria-hidden="true" />
                        )}
                      </span>
                      {link.label}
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
