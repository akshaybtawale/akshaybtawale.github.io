import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface PipelineStep {
  id: string;
  number: string;
  title: string;
  shortMeta: string;
  detail: string;
  outputLabel: string;
}

const pipelineSteps: PipelineStep[] = [
  {
    id: 'growth',
    number: '01',
    title: 'Growth',
    shortMeta: '190 wheat genotypes',
    detail:
      'Diverse winter and spring wheat panels grown under controlled conditions to resolve genotypic variation in root system and nodal crown development.',
    outputLabel: 'Whole-plant & developmental staging',
  },
  {
    id: 'excision',
    number: '02',
    title: 'N1–N4 Excision',
    shortMeta: '2 cm distal to crown',
    detail:
      'Main-culm nodal roots are harvested sequentially from basal (N1) to apical (N4) positions at a standardized 2 cm segment below the root–shoot junction.',
    outputLabel: 'Node-resolved sampling framework',
  },
  {
    id: 'imaging',
    number: '03',
    title: 'Cross-Section Imaging',
    shortMeta: '~4,200 transverse sections',
    detail:
      'High-throughput anatomical sectioning paired with stain-free UV autofluorescence microscopy to resolve epidermis, cortex, endodermis, stele, and metaxylem.',
    outputLabel: 'Cell-wall lignin & suberin contrast',
  },
  {
    id: 'analysis',
    number: '04',
    title: 'Allometric Analysis',
    shortMeta: 'Common reference RxA',
    detail:
      'Standardized major axis (SMA) allometry separates intrinsic nodal patterning in stele, metaxylem, and cortical traits from variation in total root cross-sectional area.',
    outputLabel: 'Size-corrected trait comparison',
  },
];

function StepIcon({ id }: { id: string }) {
  if (id === 'growth') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="6" y1="22" x2="30" y2="22" opacity="0.45" strokeDasharray="2 3" />
        <path d="M18 22 V10" />
        <path d="M18 16 C14 13 11 12 8 13" />
        <path d="M18 13 C22 10 25 9 28 10" />
        <ellipse cx="18" cy="25" rx="2.6" ry="1.8" opacity="0.7" />
        <path d="M16.5 26.5 C15 29 14 31 13.5 32.5" />
        <path d="M19.5 26.5 C21 29 22 31 22.5 32.5" />
      </svg>
    );
  }
  if (id === 'excision') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 6 V28" />
        <path d="M18 10 C13 12 10 16 8 24" />
        <path d="M18 10 C23 12 26 16 28 24" />
        <line x1="12" y1="18" x2="24" y2="18" strokeDasharray="2 2" />
        <circle cx="18" cy="18" r="2.2" />
        <path d="M11 22 V25 M25 22 V25" opacity="0.65" />
        <line x1="11" y1="23.5" x2="25" y2="23.5" opacity="0.65" />
      </svg>
    );
  }
  if (id === 'imaging') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="18" cy="18" r="11" />
        <circle cx="18" cy="18" r="5.5" opacity="0.85" />
        <circle cx="18" cy="14.5" r="1.1" />
        <circle cx="21" cy="19.5" r="1.1" />
        <circle cx="15" cy="19.5" r="1.1" />
        <line x1="18" y1="4" x2="18" y2="7" opacity="0.45" />
        <line x1="18" y1="29" x2="18" y2="32" opacity="0.45" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="6" y1="28" x2="30" y2="28" />
      <line x1="8" y1="8" x2="8" y2="28" />
      <line x1="10" y1="25" x2="28" y2="10" />
      <line x1="19" y1="8" x2="19" y2="28" strokeDasharray="2 3" opacity="0.55" />
      <circle cx="14" cy="21" r="1.4" />
      <circle cx="19" cy="17.5" r="1.6" />
      <circle cx="24" cy="13.5" r="1.4" />
    </svg>
  );
}

export function PhenotypingStrip() {
  const [activeId, setActiveId] = useState<string>('excision');
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const activeStep =
    pipelineSteps.find((step) => step.id === activeId) ?? pipelineSteps[0];

  return (
    <section
      aria-label="Experimental phenotyping workflow from crown to trait"
      className="border-t border-linen/80 py-14 transition-colors duration-200 dark:border-botanical-800 sm:py-16"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-wheat dark:text-wheat-light">
              Experimental Workflow · From Crown to Trait
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-ink dark:text-ivory sm:text-[1.75rem]">
              High-Throughput Root Anatomy Pipeline
            </h2>
          </div>
          <p className="hidden text-xs text-ink-muted dark:text-ivory-muted md:block">
            Select a stage to inspect sampling &amp; analytical focus.
          </p>
        </div>

        {/* Mobile Compact Summary + Expand Toggle */}
        <div className="mt-5 rounded-xl border border-linen bg-white/70 p-4 dark:border-botanical-800 dark:bg-botanical-900/50 md:hidden">
          <p className="text-sm leading-relaxed text-ink-muted dark:text-ivory-muted">
            Four stages from wheat growth across 190 genotypes to N1–N4 root
            excision, ~4,200 UV cross-sections, and size-corrected allometric
            analysis.
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setMobileExpanded((prev) => !prev)}
              aria-expanded={mobileExpanded}
              className="inline-flex items-center gap-1.5 rounded-lg border border-forest/35 bg-white px-3 py-1.5 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-forest/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:border-wheat-light/35 dark:bg-botanical-900 dark:text-wheat-light dark:hover:border-wheat-light dark:focus-visible:outline-wheat-light"
            >
              {mobileExpanded ? 'Hide 4-step workflow' : 'Explore 4-step workflow'}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  mobileExpanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <span className="text-[11px] italic text-ink-muted/85 dark:text-ivory-muted/80">
              Best viewed on desktop
            </span>
          </div>
        </div>

        <div className={mobileExpanded ? 'block' : 'hidden md:block'}>
        {/* 4-Step Minimal Horizontal Strip */}
        <div className="mt-6 grid grid-cols-1 gap-3 md:mt-8 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-stretch md:gap-2">
          {pipelineSteps.map((step, index) => {
            const isActive = step.id === activeId;
            return (
              <div key={step.id} className="contents">
                <button
                  type="button"
                  onClick={() => setActiveId(step.id)}
                  aria-pressed={isActive}
                  className={`group flex flex-col items-start rounded-xl border px-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:focus-visible:outline-wheat-light ${
                    isActive
                      ? 'border-forest/60 bg-white/85 text-ink dark:border-wheat-light/55 dark:bg-botanical-900/90 dark:text-ivory'
                      : 'border-linen/90 bg-white/35 text-ink-muted hover:border-forest/35 hover:bg-white/65 hover:text-ink dark:border-botanical-800 dark:bg-botanical-900/35 dark:text-ivory-muted dark:hover:border-wheat-light/30 dark:hover:text-ivory'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-medium tabular-nums ${
                        isActive
                          ? 'text-forest dark:text-wheat-light'
                          : 'text-ink-muted/75 dark:text-ivory-muted/70'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`transition-colors ${
                        isActive
                          ? 'text-forest dark:text-wheat-light'
                          : 'text-ink-muted/65 group-hover:text-forest/80 dark:text-ivory-muted/55 dark:group-hover:text-wheat-light/80'
                      }`}
                    >
                      <StepIcon id={step.id} />
                    </span>
                  </div>

                  <span className="mt-3 font-serif text-base font-medium leading-snug text-ink dark:text-ivory">
                    {step.title}
                  </span>
                  <span className="mt-1 font-mono text-[11px] tabular-nums text-ink-muted dark:text-ivory-muted">
                    {step.shortMeta}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`mt-3 block h-0.5 w-full rounded-full transition-colors ${
                      isActive
                        ? 'bg-forest dark:bg-wheat-light'
                        : 'bg-transparent'
                    }`}
                  />
                </button>

                {index < pipelineSteps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden items-center justify-center text-ink-muted/40 dark:text-ivory-muted/35 md:flex"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Calm Single-Band Detail Readout */}
        <div className="mt-5 flex flex-col gap-2 border-y border-linen/90 py-4 text-sm dark:border-botanical-800 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
          <p className="max-w-[70ch] leading-relaxed text-ink/90 dark:text-ivory/90">
            <span className="mr-2 font-mono text-xs font-medium text-forest dark:text-wheat-light">
              {activeStep.number}. {activeStep.title}:
            </span>
            {activeStep.detail}
          </p>
          <span className="shrink-0 font-mono text-[11px] text-ink-muted dark:text-ivory-muted">
            {activeStep.outputLabel}
          </span>
        </div>
        </div>
      </div>
    </section>
  );
}
