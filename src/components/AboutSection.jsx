import { about } from '../data/portfolio';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-zinc-200/90 dark:border-zinc-800/90"
    >
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Section metadata column */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
              01 / About
            </p>
            <h2
              id="about-heading"
              className="mt-3 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-2xl"
            >
              Background & Stack
            </h2>

            <dl className="mt-8 space-y-4 border-t border-zinc-200/80 pt-6 dark:border-zinc-800/80">
              {about.focusAreas.map((item) => (
                <div key={item.label} className="flex flex-col gap-0.5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Editorial narrative & tech stack badges */}
          <div className="lg:col-span-8">
            <p className="text-lg font-medium leading-snug tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-xl">
              {about.heading}
            </p>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base sm:leading-7">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 border-t border-zinc-200/80 pt-7 dark:border-zinc-800/80">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                Core Technologies
              </p>

              <ul className="mt-4 flex flex-wrap gap-2.5" aria-label="Technical skills">
                {about.techStack.map((tech) => (
                  <li key={tech.name}>
                    <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 font-mono text-xs text-zinc-800 transition-colors duration-150 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-zinc-600">
                      <span className="font-medium">{tech.name}</span>
                      <span
                        aria-hidden="true"
                        className="text-zinc-300 dark:text-zinc-700"
                      >
                        /
                      </span>
                      <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                        {tech.role}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
