import { Check } from 'lucide-react';

export function Toast({ visible, message }) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast-in fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5 font-mono text-xs font-medium text-[#FAF9F6] shadow-lg dark:border-zinc-200 dark:bg-zinc-100 dark:text-zinc-950"
    >
      <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" strokeWidth={2.25} />
      <span>{message}</span>
    </div>
  );
}
