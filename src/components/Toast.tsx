import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={`pointer-events-none fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-lg border border-forest-dark bg-ink px-4 py-2.5 text-sm font-medium text-ivory shadow-lg transition-all duration-200 dark:border-wheat-light/40 dark:bg-wheat-bright dark:text-botanical-950 ${
        message
          ? 'translate-y-0 opacity-100'
          : 'translate-y-4 opacity-0'
      }`}
    >
      <Check
        className="h-4 w-4 shrink-0 text-wheat-light dark:text-botanical-950"
        aria-hidden="true"
      />
      <span>{message ?? ''}</span>
    </div>
  );
}
