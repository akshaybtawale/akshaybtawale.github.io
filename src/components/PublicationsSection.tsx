import { useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  Search,
  X,
} from 'lucide-react';
import {
  profile,
  publications as curatedPublications,
  type Publication,
  type PublicationCategory,
} from '../data/portfolio';
import {
  normalizeDoi,
  type AcademicMetricsSnapshot,
} from '../utils/academicSync';
import { copyToClipboard } from '../utils/clipboard';

interface PublicationsSectionProps {
  activeFilter: PublicationCategory | 'all';
  onFilterChange: (filter: PublicationCategory | 'all') => void;
  onNotify: (message: string) => void;
  metrics: AcademicMetricsSnapshot;
}

const filterTabs: { id: PublicationCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'peer-reviewed', label: 'Peer-Reviewed' },
  { id: 'submitted', label: 'Submitted' },
  { id: 'preprint', label: 'Preprints' },
];

export function PublicationsSection({
  activeFilter,
  onFilterChange,
  onNotify,
  metrics,
}: PublicationsSectionProps) {
  const [query, setQuery] = useState('');
  const [openBibtexIds, setOpenBibtexIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const allPublications = curatedPublications;

  const counts = useMemo(() => {
    return {
      all: allPublications.length,
      'peer-reviewed': allPublications.filter(
        (p) => p.category === 'peer-reviewed'
      ).length,
      submitted: allPublications.filter((p) => p.category === 'submitted')
        .length,
      preprint: allPublications.filter((p) => p.category === 'preprint').length,
    };
  }, [allPublications]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allPublications.filter((pub) => {
      if (activeFilter !== 'all' && pub.category !== activeFilter) return false;
      if (!q) return true;
      const authorsText = pub.authors.map((a) => a.name).join(' ').toLowerCase();
      return (
        pub.title.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        authorsText.includes(q) ||
        pub.year.includes(q) ||
        (pub.roleLabel?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [activeFilter, allPublications, query]);

  const toggleBibtex = (id: string) => {
    setOpenBibtexIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyBibtex = async (pub: Publication) => {
    const ok = await copyToClipboard(pub.bibtex);
    if (ok) {
      setCopiedId(pub.id);
      onNotify('BibTeX citation copied to clipboard.');
      setTimeout(() => {
        setCopiedId((current) => (current === pub.id ? null : current));
      }, 2000);
    } else {
      onNotify('Unable to copy automatically. Please select the citation text.');
    }
  };

  return (
    <section
      id="publications"
      className="py-16 transition-colors duration-200 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-wheat dark:text-wheat-light">
              03. Publications
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink dark:text-ivory sm:text-[2.125rem]">
              Publications &amp; Preprints
            </h2>
            <p className="mt-2 text-xs text-ink-muted dark:text-ivory-muted">
              Curated CV record with metrics synced weekly from OpenAlex &amp;
              ORCID · † indicates equal contribution.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Search Input */}
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted dark:text-ivory-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, author, venue…"
                aria-label="Search publications"
                className="h-10 w-full rounded-lg border border-linen bg-white pr-8 pl-9 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-forest focus:outline-none dark:border-botanical-700 dark:bg-botanical-900 dark:text-ivory dark:placeholder:text-ivory-muted/60 dark:focus:border-wheat-light sm:w-64"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink dark:text-ivory-muted dark:hover:text-ivory"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Interactive Segmented Filter Control */}
            <div
              role="tablist"
              aria-label="Filter publications by category"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-linen bg-parchment/70 p-1 dark:border-botanical-700 dark:bg-botanical-900"
            >
              {filterTabs.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onFilterChange(tab.id)}
                    className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:focus-visible:outline-wheat-light ${
                      active
                        ? 'bg-forest text-white dark:bg-wheat-bright dark:text-botanical-950'
                        : 'text-ink-muted hover:text-ink dark:text-ivory-muted dark:hover:text-ivory'
                    }`}
                  >
                    {tab.label}{' '}
                    <span className="ml-0.5 font-mono text-[11px] tabular-nums opacity-80">
                      ({counts[tab.id]})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quiet Scholar Metrics Band (auto-updated from OpenAlex & ORCID) */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-y border-linen py-4 dark:border-botanical-800">
          <dl className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm">
            <div className="flex items-baseline gap-2">
              <dt className="text-xs text-ink-muted dark:text-ivory-muted">
                Citations
              </dt>
              <dd className="font-serif text-2xl font-medium tabular-nums text-forest dark:text-wheat-light">
                {metrics.citedByCount}
              </dd>
            </div>
            <div className="flex items-baseline gap-2">
              <dt className="text-xs text-ink-muted dark:text-ivory-muted">
                h-index
              </dt>
              <dd className="font-serif text-2xl font-medium tabular-nums text-forest dark:text-wheat-light">
                {metrics.hIndex}
              </dd>
            </div>
            <div className="flex items-baseline gap-2">
              <dt className="text-xs text-ink-muted dark:text-ivory-muted">
                i10-index
              </dt>
              <dd className="font-serif text-2xl font-medium tabular-nums text-ink dark:text-ivory">
                {metrics.i10Index}
              </dd>
            </div>
            <div className="flex items-baseline gap-2">
              <dt className="text-xs text-ink-muted dark:text-ivory-muted">
                Listed works
              </dt>
              <dd className="font-serif text-2xl font-medium tabular-nums text-ink dark:text-ivory">
                {allPublications.length}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted dark:text-ivory-muted">
            <span>
              Synced weekly via{' '}
              <a
                href={metrics.openalexId}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline decoration-linen underline-offset-4 transition-colors hover:text-forest hover:decoration-forest dark:decoration-botanical-700 dark:hover:text-wheat-light"
              >
                OpenAlex
              </a>{' '}
              &amp;{' '}
              <a
                href={profile.links.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline decoration-linen underline-offset-4 transition-colors hover:text-forest hover:decoration-forest dark:decoration-botanical-700 dark:hover:text-wheat-light"
              >
                ORCID
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[11px] tabular-nums">
              Updated {metrics.updatedAt}
            </span>
          </div>
        </div>

        {/* Hairline-divided Publications List */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-xl border border-linen bg-parchment/40 px-6 py-12 text-center dark:border-botanical-700 dark:bg-botanical-900/60">
            <p className="font-serif text-lg text-ink dark:text-ivory">
              No matching publications found.
            </p>
            <p className="mt-1 text-sm text-ink-muted dark:text-ivory-muted">
              Try a different keyword or reset the category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onFilterChange('all');
              }}
              className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-linen bg-white px-4 py-2 text-xs font-semibold text-forest transition-colors hover:border-forest dark:border-botanical-700 dark:bg-botanical-850 dark:text-wheat-light"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <ol className="mt-10 divide-y divide-linen border-y border-linen dark:divide-botanical-800 dark:border-botanical-800">
            {filtered.map((pub) => {
              const bibOpen = openBibtexIds.includes(pub.id);
              const isCopied = copiedId === pub.id;
              const doiKey = normalizeDoi(pub.doi);
              const citationCount = doiKey
                ? metrics.citationsByDoi[doiKey] ?? 0
                : 0;
              return (
                <li key={pub.id} className="py-7">
                  {/* Unboxed quiet metadata line */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted dark:text-ivory-muted">
                    <span className="font-semibold text-forest dark:text-wheat-light">
                      {pub.statusLabel}
                    </span>
                    {pub.roleLabel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-ink dark:text-ivory">
                          {pub.roleLabel}
                        </span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{pub.year}</span>
                    {citationCount > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums text-forest dark:text-wheat-light">
                          {citationCount}{' '}
                          {citationCount === 1 ? 'citation' : 'citations'}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2 max-w-5xl font-serif text-xl font-medium leading-snug text-ink dark:text-ivory sm:text-[1.35rem]">
                    {pub.title}
                  </h3>

                  {/* Complete Author List */}
                  <p className="mt-2.5 max-w-5xl text-sm leading-relaxed text-ink-muted dark:text-ivory-muted">
                    {pub.authors.map((author, idx) => {
                      const isLast = idx === pub.authors.length - 1;
                      const isSecondLast = idx === pub.authors.length - 2;
                      return (
                        <span key={`${pub.id}-${author.name}`}>
                          <span
                            className={
                              author.isSelf
                                ? 'font-semibold text-ink underline decoration-wheat/70 underline-offset-4 dark:text-ivory dark:decoration-wheat-light/70'
                                : undefined
                            }
                          >
                            {author.name}
                            {author.coFirst ? '†' : ''}
                          </span>
                          {!isLast && (isSecondLast ? ', and ' : ', ')}
                        </span>
                      );
                    })}{' '}
                    ({pub.year}).{' '}
                    <span className="italic text-ink/90 dark:text-ivory/90">
                      {pub.venue}
                    </span>
                    {pub.volumePages ? `, ${pub.volumePages}.` : '.'}
                  </p>

                  {/* Action Links */}
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium">
                    {pub.doi && (
                      <a
                        href={pub.doi}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 whitespace-nowrap text-forest transition-colors hover:text-forest-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest dark:text-wheat-light dark:hover:text-wheat-soft"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="font-mono">
                          {pub.doi.replace('https://doi.org/', 'DOI: ')}
                        </span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleBibtex(pub.id)}
                      aria-expanded={bibOpen}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap text-ink-muted transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest dark:text-ivory-muted dark:hover:text-wheat-light"
                    >
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {bibOpen ? 'Hide BibTeX' : 'BibTeX'}
                    </button>
                  </div>

                  {bibOpen && (
                    <div className="mt-4 max-w-5xl rounded-xl border border-linen bg-parchment/70 p-4 dark:border-botanical-700 dark:bg-botanical-900">
                      <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-ink dark:text-ivory/90">
                        {pub.bibtex}
                      </pre>
                      <button
                        type="button"
                        onClick={() => handleCopyBibtex(pub)}
                        className="mt-3 inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-forest px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-forest-light dark:bg-wheat-bright dark:text-botanical-950 dark:hover:bg-wheat-light"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Copy BibTeX
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
