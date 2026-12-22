import { useRef } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { CV_LAST_UPDATED, CV_PDF_URL, profile } from '../data/portfolio';
import { useModalFocus } from '../utils/useModalFocus';

interface CvPreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvPreviewModal({ open, onClose }: CvPreviewModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useModalFocus(open, dialogRef, onClose);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-botanical-950/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-linen bg-alabaster shadow-2xl dark:border-botanical-700 dark:bg-botanical-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-linen px-5 py-3.5 dark:border-botanical-700 sm:px-6">
          <div>
            <h2
              id="cv-modal-title"
              className="font-serif text-lg font-medium text-ink dark:text-ivory"
            >
              {profile.fullName} — Curriculum Vitae
            </h2>
            <p className="text-xs text-ink-muted dark:text-ivory-muted">
              Updated {CV_LAST_UPDATED} · PDF Document
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={CV_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-linen px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-forest hover:text-forest dark:border-botanical-700 dark:text-ivory dark:hover:border-wheat-light dark:hover:text-wheat-light"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Open tab
            </a>
            <a
              href={CV_PDF_URL}
              download="Akshay_B_Tawale_CV.pdf"
              className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-forest px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-forest-light dark:bg-wheat-bright dark:text-botanical-950 dark:hover:bg-wheat-light"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download
            </a>
            <button
              type="button"
              data-modal-initial-focus
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-linen text-ink-muted transition-colors hover:border-forest hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest dark:border-botanical-700 dark:text-ivory-muted dark:hover:text-ivory dark:focus-visible:outline-wheat-light"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-parchment/50 dark:bg-botanical-950">
          <iframe
            src={CV_PDF_URL}
            title={`${profile.fullName} CV (${CV_LAST_UPDATED})`}
            tabIndex={-1}
            className="h-full w-full border-0"
          />
          <noscript>
            <div className="flex h-full items-center justify-center p-8 text-center text-sm text-ink-muted dark:text-ivory-muted">
              <a href={CV_PDF_URL} download className="underline">
                Download CV PDF
              </a>
            </div>
          </noscript>
        </div>

        <p className="border-t border-linen px-5 py-2.5 text-center text-xs text-ink-muted dark:border-botanical-700 dark:text-ivory-muted sm:hidden">
          On mobile browsers, tap{' '}
          <a
            href={CV_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline"
          >
            Open tab
          </a>{' '}
          or Download to view all pages.
        </p>
      </div>
    </div>
  );
}
