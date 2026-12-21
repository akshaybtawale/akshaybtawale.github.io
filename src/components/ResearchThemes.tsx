import { useState } from 'react';
import { ArrowDownRight, ChevronDown } from 'lucide-react';
import { researchThemes, type PublicationCategory } from '../data/portfolio';

interface ResearchThemesProps {
  onJumpToPublications: (filter: PublicationCategory | 'all') => void;
}

export function ResearchThemes({ onJumpToPublications }: ResearchThemesProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    researchThemes[0].id
  );

  const toggleTheme = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="research"
      className="border-y border-linen/80 bg-parchment/45 py-16 transition-colors duration-200 dark:border-botanical-800 dark:bg-botanical-900/50 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-wheat dark:text-wheat-light">
            Research Themes
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink dark:text-ivory sm:text-[2.125rem]">
            Three pillars of cereal root and crop biology
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted dark:text-ivory-muted sm:text-base">
            Select a theme to inspect core methodologies and jump directly to
            related publications.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-6 md:grid-cols-3">
          {researchThemes.map((theme) => {
            const isOpen = expandedId === theme.id;
            return (
              <article
                key={theme.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-6 transition-colors duration-200 dark:bg-botanical-900 ${
                  isOpen
                    ? 'border-forest/45 dark:border-wheat-light/45'
                    : 'border-linen hover:border-forest/30 dark:border-botanical-700 dark:hover:border-wheat-light/35'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium tabular-nums text-wheat dark:text-wheat-light">
                      {theme.index}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleTheme(theme.id)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-ink-muted transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest dark:text-ivory-muted dark:hover:text-wheat-light"
                    >
                      {isOpen ? 'Hide methods' : 'Methods'}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-medium leading-snug text-ink dark:text-ivory">
                    {theme.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted dark:text-ivory-muted">
                    {theme.summary}
                  </p>

                  {isOpen && (
                    <div className="mt-5 border-t border-linen pt-4 dark:border-botanical-700">
                      <p className="text-xs font-semibold text-ink dark:text-ivory">
                        Key approaches
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-ink-muted dark:text-ivory-muted">
                        {theme.methods.map((method) => (
                          <li key={method} className="leading-relaxed">
                            {method}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 border-t border-linen/70 pt-4 dark:border-botanical-800">
                  <button
                    type="button"
                    onClick={() =>
                      onJumpToPublications(theme.filterCategory ?? 'all')
                    }
                    className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-forest transition-colors hover:text-forest-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest dark:text-wheat-light dark:hover:text-wheat-soft"
                  >
                    See related papers
                    <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
