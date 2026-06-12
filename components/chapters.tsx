import { chapters } from "@/lib/data"

export function Chapters() {
  return (
    <section
      id="chapters"
      className="scroll-mt-20 border-y border-border bg-secondary/40"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
              Our Sub-Chapters
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-foreground md:text-4xl">
              Specialized communities under one branch
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Each group runs its own events, projects and collaborations — giving
            every student a place to dive deep into what excites them.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {chapters.map((c) => (
            <article
              key={c.abbr}
              className="relative overflow-hidden rounded-2xl border border-border bg-card p-7"
            >
              <span
                className="absolute inset-x-0 top-0 h-1"
                style={{ backgroundColor: c.accent }}
              />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading text-2xl font-bold tracking-tight text-card-foreground">
                    {c.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {c.type}
                  </p>
                </div>
                <span
                  className="shrink-0 rounded-lg px-3 py-1.5 font-heading text-sm font-bold"
                  style={{ backgroundColor: `${c.accent}1f`, color: c.accent }}
                >
                  {c.abbr}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {c.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
