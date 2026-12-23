import { profile } from '../data/portfolio';
import type { AcademicMetricsSnapshot } from '../utils/academicSync';

interface AboutSectionProps {
  metrics: AcademicMetricsSnapshot;
}

const inlineLinkClass =
  'underline decoration-linen underline-offset-4 transition-colors hover:text-forest hover:decoration-forest dark:decoration-botanical-700 dark:hover:text-wheat-light dark:hover:decoration-wheat-light';

function ExternalBioLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={inlineLinkClass}
    >
      {children}
    </a>
  );
}

export function AboutSection({ metrics }: AboutSectionProps) {
  const { ipk, rootDevLab, iiserTirupati, cmiRoullier, supervisors } =
    profile.externalLinks;

  return (
    <section
      id="about"
      className="py-16 transition-colors duration-200 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-wheat dark:text-wheat-light">
              About
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium leading-tight tracking-tight text-ink dark:text-ivory sm:text-[2.125rem]">
              How cereal roots build their tissues, and what those tissues do.
            </h2>
            <p className="mt-4 text-sm text-ink-muted dark:text-ivory-muted">
              <ExternalBioLink href={rootDevLab}>{profile.labName}</ExternalBioLink>
              <br />
              ORCID{' '}
              <a
                href={profile.links.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className={`font-mono text-xs ${inlineLinkClass}`}
              >
                {profile.links.orcidId}
              </a>
            </p>
          </div>

          <div className="space-y-8 lg:col-span-8">
            <div className="max-w-[68ch] space-y-5 text-base leading-[1.7] text-ink/90 dark:text-ivory/90">
              <p>
                I am a plant biologist studying how cereal roots develop, and
                how their anatomy relates to nutrient uptake and stress
                resilience. In my PhD at IPK Gatersleben, supervised by{' '}
                <ExternalBioLink href={supervisors.hannahSchneider}>
                  Prof. Dr. Hannah Schneider
                </ExternalBioLink>{' '}
                and{' '}
                <ExternalBioLink href={supervisors.dylanJones}>
                  Dr. Dylan H. Jones
                </ExternalBioLink>
                , I combine root anatomy, physiology and quantitative genetics
                to understand how wheat root systems vary across genotypes and
                environments. My PhD is funded by the{' '}
                <ExternalBioLink href={cmiRoullier}>
                  Centre Mondial de l&apos;Innovation Roullier
                </ExternalBioLink>{' '}
                (Saint-Malo, France).
              </p>
              <p>
                Earlier, I completed an integrated BS–MS in Biology at{' '}
                <ExternalBioLink href={iiserTirupati}>
                  IISER Tirupati
                </ExternalBioLink>
                , carrying out my master’s thesis at{' '}
                <ExternalBioLink href={ipk}>IPK Gatersleben</ExternalBioLink> with{' '}
                <ExternalBioLink href={supervisors.thorstenSchnurbusch}>
                  Prof. Dr. Thorsten Schnurbusch
                </ExternalBioLink>{' '}
                and{' '}
                <ExternalBioLink href={supervisors.guyGolan}>
                  Dr. Guy Golan
                </ExternalBioLink>{' '}
                on durum wheat spike morphogenesis and transcriptomics.
              </p>
            </div>

            {/* Quiet inline research scope & citation line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-linen py-3.5 text-sm text-ink-muted dark:border-botanical-800 dark:text-ivory-muted">
              <span className="font-medium text-ink dark:text-ivory">
                Profile scope:
              </span>
              <span className="tabular-nums">
                ~4,200 wheat nodal root cross-sections
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">190 genotypes phenotyped</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-forest dark:text-wheat-light">
                {metrics.citedByCount} citations
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-forest dark:text-wheat-light">
                h-index {metrics.hIndex}
              </span>
            </div>

            <div className="rounded-xl border border-linen bg-parchment/60 p-6 dark:border-botanical-700 dark:bg-botanical-900">
              <h3 className="font-serif text-lg font-medium text-forest dark:text-wheat-light">
                Research Direction
              </h3>
              <p className="mt-2 max-w-[68ch] text-sm leading-[1.7] text-ink-muted dark:text-ivory-muted sm:text-[0.9375rem]">
                {profile.postdocNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
