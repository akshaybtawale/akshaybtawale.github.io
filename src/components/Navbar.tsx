import { useState } from 'react';
import { Download, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { CV_PDF_URL, profile } from '../data/portfolio';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#research', label: 'Research' },
  { href: '#publications', label: 'Publications' },
  { href: '#academic', label: 'Timeline' },
  { href: '#contact', label: 'Contact' },
];

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenCvPreview: () => void;
}

export function Navbar({
  isDark,
  onToggleTheme,
  onOpenCvPreview,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-linen/90 bg-alabaster/90 backdrop-blur-md transition-colors duration-200 dark:border-botanical-700/80 dark:bg-botanical-950/90">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-4 sm:gap-8 sm:px-8 lg:px-12">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="min-w-0 shrink truncate whitespace-nowrap font-serif text-lg font-medium tracking-tight text-ink transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest dark:text-ivory dark:hover:text-wheat-light dark:focus-visible:outline-wheat-light"
        >
          {profile.shortName}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-ink-muted underline-offset-8 transition-colors hover:text-forest hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest dark:text-ivory-muted dark:hover:text-wheat-light dark:focus-visible:outline-wheat-light"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme toggle (sm+), CV action (Preview on mobile, Download on sm+), mobile menu */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-linen text-ink-muted transition-colors hover:border-forest/45 hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:border-botanical-700 dark:text-ivory-muted dark:hover:border-wheat-light/55 dark:hover:text-wheat-light dark:focus-visible:outline-wheat-light sm:inline-flex"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Mobile: Preview CV only (download lives inside the preview modal) */}
          <button
            type="button"
            onClick={onOpenCvPreview}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-forest px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:bg-wheat-bright dark:text-botanical-950 dark:hover:bg-wheat-light dark:focus-visible:outline-wheat-light sm:hidden"
          >
            <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Preview CV
          </button>

          {/* Tablet / Desktop: Direct Download CV */}
          <a
            href={CV_PDF_URL}
            download="Akshay_B_Tawale_CV.pdf"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-forest px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-forest-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:bg-wheat-bright dark:text-botanical-950 dark:hover:bg-wheat-light dark:focus-visible:outline-wheat-light sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Download CV
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-linen text-ink transition-colors hover:border-forest/40 hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:border-botanical-700 dark:text-ivory dark:hover:border-wheat-light/50 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-linen bg-alabaster px-4 py-3 dark:border-botanical-700 dark:bg-botanical-900 md:hidden"
        >
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center border-b border-linen/60 text-sm font-medium text-ink transition-colors hover:text-forest dark:border-botanical-700/60 dark:text-ivory dark:hover:text-wheat-light"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex min-h-11 items-center gap-2 text-left text-sm font-medium text-ink-muted transition-colors hover:text-forest dark:text-ivory-muted dark:hover:text-wheat-light"
            >
              {isDark ? (
                <>
                  <Sun className="h-4 w-4" aria-hidden="true" />
                  Switch to light mode
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4" aria-hidden="true" />
                  Switch to dark mode
                </>
              )}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
