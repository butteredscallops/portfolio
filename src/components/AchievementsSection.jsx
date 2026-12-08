import { ArrowUpRight } from 'lucide-react';
import { achievements } from '../data/portfolio';

export function AchievementsSection() {
  if (!achievements || achievements.length === 0) return null;

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-t border-zinc-200/90 dark:border-zinc-800/90"
    >
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
              03 / Achievements
            </p>
            <h2
              id="achievements-heading"
              className="mt-3 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-2xl"
            >
              Milestones & Recognition
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              Selected honors, competitions, and milestones across computer science and engineering.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-zinc-200/80 border-y border-zinc-200/80 dark:divide-zinc-800/80 dark:border-zinc-800/80">
              {achievements.map((item) => (
                <li
                  key={item.id}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[4.5rem_1fr] sm:gap-6"
                >
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-500 sm:pt-1">
                    {item.year}
                  </span>

                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                        {item.link ? (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noreferrer"
                            className="group inline-flex items-center gap-1 hover:underline"
                          >
                            {item.title}
                            <ArrowUpRight
                              className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={1.75}
                            />
                          </a>
                        ) : (
                          item.title
                        )}
                      </h3>
                    </div>

                    <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {item.organization}
                    </p>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.summary}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
