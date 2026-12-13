import { Moon, Sun } from 'lucide-react';
import { navigation, profile } from '../data/portfolio';

export function Navbar({ isDark, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#FAF9F6]/85 backdrop-blur-md transition-colors duration-200 dark:border-zinc-800/80 dark:bg-[#111113]/85">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 sm:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-zinc-900 dark:text-zinc-100"
          aria-label={`${profile.name} — Back to top`}
        >
          <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-md border border-zinc-300 bg-white px-1.5 font-mono text-[11px] font-medium tracking-tighter text-zinc-900 transition-colors duration-150 group-hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:group-hover:border-zinc-300">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.shortName}</span>
        </a>

        <div className="flex items-center gap-0.5 sm:gap-2">
          <nav aria-label="Primary navigation" className="flex items-center gap-0.5 sm:gap-2">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-md px-2 py-1.5 text-xs text-zinc-600 transition-colors duration-150 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 sm:px-3 sm:text-sm ${
                  item.mobile === false ? 'hidden md:inline-block' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <span
            aria-hidden="true"
            className="mx-1 h-4 w-px bg-zinc-200 dark:bg-zinc-800 sm:mx-1.5"
          />

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 transition-colors duration-150 hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
          >
            {isDark ? <Sun className="h-4 w-4" strokeWidth={1.75} /> : <Moon className="h-4 w-4" strokeWidth={1.75} />}
          </button>
        </div>
      </div>
    </header>
  );
}
