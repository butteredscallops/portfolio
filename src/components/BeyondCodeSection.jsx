import { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export function BeyondCodeSection() {
  const beyondCode = portfolio.beyondCode;
  const [activePhoto, setActivePhoto] = useState(null);

  useEffect(() => {
    if (!activePhoto) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActivePhoto(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePhoto]);

  const items = beyondCode?.items ?? [];
  if (items.length === 0) return null;

  return (
    <section
      id="beyond-code"
      aria-labelledby="beyond-code-heading"
      className="border-t border-zinc-200/90 dark:border-zinc-800/90"
    >
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
            04 / Beyond Code
          </p>
          <h2
            id="beyond-code-heading"
            className="mt-3 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-2xl"
          >
            {beyondCode.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
            {beyondCode.intro}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white transition-colors duration-150 hover:border-zinc-400 dark:border-zinc-800/90 dark:bg-zinc-900/50 dark:hover:border-zinc-600"
            >
              {item.image && (
                <button
                  type="button"
                  onClick={() => setActivePhoto(item)}
                  aria-label={`View full photo for ${item.title}`}
                  className="group/img relative aspect-[16/9] w-full cursor-pointer overflow-hidden border-b border-zinc-200/90 bg-[#ECEAE4] dark:border-zinc-800/90 dark:bg-zinc-900"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover/img:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 right-3 inline-flex h-7 w-7 items-center justify-center rounded-md border border-zinc-900/15 bg-[#FAF9F6]/90 text-zinc-800 opacity-0 transition-opacity duration-150 group-hover/img:opacity-100 dark:border-zinc-100/15 dark:bg-zinc-950/85 dark:text-zinc-200"
                  >
                    <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </span>
                </button>
              )}

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <span className="uppercase tracking-wider">{item.organization}</span>
                  <span>{item.period}</span>
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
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

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.summary}
                </p>

                {item.skills?.length > 0 && (
                  <ul
                    className="mt-5 flex flex-wrap gap-1.5 pt-1"
                    aria-label={`Skills from ${item.title}`}
                  >
                    {item.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-zinc-200/80 bg-[#FAF9F6] px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-[#111113] dark:text-zinc-300"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-zinc-200 bg-[#FAF9F6] shadow-2xl dark:border-zinc-800 dark:bg-[#111113]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-zinc-200/90 px-4 py-3 dark:border-zinc-800/90 sm:px-5">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  {activePhoto.title}
                </p>
                <p className="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {activePhoto.period} · {activePhoto.organization}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo preview"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
            <div className="flex items-center justify-center bg-zinc-100 p-3 dark:bg-zinc-950 sm:p-4">
              <img
                src={activePhoto.image}
                alt={activePhoto.imageAlt || activePhoto.title}
                className="max-h-[75vh] w-auto max-w-full rounded-md object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
