import { useState } from 'react';
import { ArrowUp, Check, Copy, ExternalLink, FileText, Mail, Moon, Sun } from 'lucide-react';
import { profile } from '../data/portfolio';
import { copyToClipboard } from '../utils/clipboard';

interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenCvPreview: () => void;
  onNotify: (message: string) => void;
}

export function Footer({
  isDark,
  onToggleTheme,
  onOpenCvPreview,
  onNotify,
}: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(profile.email);
    if (ok) {
      setCopied(true);
      onNotify('Email address copied to clipboard.');
      setTimeout(() => setCopied(false), 2000);
    } else {
      onNotify('Unable to copy automatically. Please copy the address manually.');
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-forest-dark bg-forest text-ivory transition-colors duration-200 dark:border-botanical-700 dark:bg-botanical-900"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
          <div className="space-y-5 md:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-wheat-light">
              Contact
            </p>
            <h2 className="font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
              Open to postdoctoral opportunities &amp; research collaborations.
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-base">
              Whether you are exploring cereal root phenomics, quantitative
              genetics, or collaborative crop physiology projects, I would be
              glad to connect.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-wheat-bright px-5 py-2.5 text-sm font-semibold text-botanical-950 transition-colors hover:bg-wheat-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wheat-light"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                Get in Touch
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenCvPreview}
                className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-ivory/90 transition-colors hover:border-white/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                Preview CV
              </button>

              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap px-2 text-sm font-medium text-ivory/85 underline decoration-white/30 underline-offset-4 transition-colors hover:text-wheat-light hover:decoration-wheat-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wheat-light"
              >
                Message on LinkedIn
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-4 text-sm text-ivory/80 md:col-span-5 md:text-right">
            <div>
              <p className="font-medium text-white">
                <a
                  href={profile.externalLinks.ipk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-wheat-light hover:decoration-wheat-light"
                >
                  {profile.instituteFull}
                </a>
              </p>
              <p className="mt-1">{profile.address}</p>
              <p className="mt-1 font-mono text-xs text-wheat-light">
                {profile.email}
              </p>
            </div>

            <div className="border-t border-white/15 pt-4 text-xs leading-relaxed text-ivory/75">
              <p>
                <a
                  href={profile.externalLinks.ipk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/20 underline-offset-4 transition-colors hover:text-wheat-light hover:decoration-wheat-light"
                >
                  IPK Gatersleben
                </a>{' '}
                &amp; Georg-August-Universität Göttingen
              </p>
              <p className="mt-1">
                <a
                  href={profile.externalLinks.rootDevLab}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/20 underline-offset-4 transition-colors hover:text-wheat-light hover:decoration-wheat-light"
                >
                  {profile.labName}
                </a>
              </p>
              <p className="mt-3 text-ivory/90">
                Academic references are available upon request.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-ivory/75 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {profile.fullName}
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-wheat-light"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  Light mode
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  Dark mode
                </>
              )}
            </button>

            <a
              href="#top"
              className="inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-wheat-light"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
