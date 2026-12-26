import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';

function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-zinc-200/90 dark:border-zinc-800/90"
    >
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
              02 / Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-3 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-2xl"
            >
              Selected Work
            </h2>
          </div>
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {String(projects.length).padStart(2, '0')} featured repositories
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <article
              key={project.id}
              className={`group flex flex-col justify-between rounded-xl border bg-white p-6 transition-colors duration-150 dark:bg-zinc-900/50 sm:p-7 ${
                project.featured
                  ? 'border-zinc-300 hover:border-zinc-500 dark:border-zinc-700 dark:hover:border-zinc-500 md:col-span-2'
                  : 'border-zinc-200/90 hover:border-zinc-400 dark:border-zinc-800/90 dark:hover:border-zinc-600'
              }`}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                  <span className="inline-flex items-center gap-2">
                    {String(i + 1).padStart(2, '0')}
                    {project.featured && (
                      <span className="rounded-full border border-zinc-900 px-2 py-0.5 text-[10px] uppercase tracking-wider text-zinc-900 dark:border-zinc-200 dark:text-zinc-100">
                        Featured
                      </span>
                    )}
                  </span>
                  <span>{project.year}</span>
                </div>

                <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {project.title}
                </h3>

                <p
                  className={`mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 ${
                    project.featured ? 'max-w-3xl' : 'line-clamp-2'
                  }`}
                >
                  {project.description}
                </p>

                {project.highlights?.length > 0 && (
                  <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                    {project.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2.5 text-[13px] leading-snug text-zinc-700 dark:text-zinc-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}

                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-zinc-200/80 bg-[#FAF9F6] px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-[#111113] dark:text-zinc-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex items-center gap-5 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 transition-colors duration-150 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group/link inline-flex items-center gap-1 text-xs font-medium text-zinc-600 transition-colors duration-150 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                  >
                    {project.demoLabel || 'Live Demo'}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
