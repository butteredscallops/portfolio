import { ArrowDownRight, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';
import { CursorPortrait } from './CursorPortrait';

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-5xl px-6 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-16"
    >
      <div className="flex flex-col items-center text-center">
        {/* Centered interactive cursor-tracking portrait for full 360° gaze tracking */}
        <CursorPortrait />

        {/* Editorial introduction */}
        <div className="mt-10 flex max-w-2xl flex-col items-center">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
            {profile.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="mt-3.5 text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
          >
            {profile.name}
          </h1>

          <p className="mt-3 text-lg font-medium tracking-tight text-zinc-700 dark:text-zinc-300 sm:text-xl">
            {profile.headline}
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base sm:leading-7">
            {profile.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg border border-zinc-950 bg-zinc-950 px-5 py-2.5 text-sm font-medium text-[#FAF9F6] transition-colors duration-150 hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              View Projects
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={1.75}
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-transparent px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:border-zinc-900 hover:bg-zinc-900/[0.03] dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-400 dark:hover:bg-zinc-100/[0.04]"
            >
              <Mail className="h-4 w-4 text-zinc-500 dark:text-zinc-400" strokeWidth={1.75} />
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
