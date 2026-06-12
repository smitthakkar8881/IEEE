import { flagshipEvent, speakers, pastEvents } from "@/lib/data"
import { ArrowUpRight, Calendar, MapPin } from "lucide-react"

export function Events() {
  return (
    <section id="events" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:py-28">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
          Events & Activities
        </p>
        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-foreground md:text-4xl">
          Where ideas turn into experiences
        </h2>
      </div>

      {/* Flagship event */}
      <div className="mt-12 grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-2">
        <div className="relative min-h-64 lg:min-h-full">
          <img
            src={flagshipEvent.image || "/placeholder.svg"}
            alt="AI Conclave 2.0 stage"
            className="absolute size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent lg:bg-gradient-to-r" />
        </div>
        <div className="p-8 md:p-10">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {flagshipEvent.tag}
          </span>
          <h3 className="mt-4 font-heading text-3xl font-bold tracking-tight text-card-foreground md:text-4xl">
            {flagshipEvent.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-primary">
            {flagshipEvent.subtitle}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {flagshipEvent.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {flagshipEvent.topics.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" /> Ahmedabad, Gujarat
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="size-3.5" /> In collaboration with GDG on Campus SOU
            </span>
          </div>
        </div>
      </div>

      {/* Speakers */}
      <h3 className="mt-16 font-heading text-xl font-semibold text-foreground">
        Featured speakers
      </h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {speakers.map((s) => (
          <div
            key={s.name}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <p className="font-heading text-base font-semibold text-card-foreground">
              {s.name}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {s.role}
            </p>
            <p className="mt-3 border-t border-border pt-3 text-sm font-medium text-primary">
              {s.topic}
            </p>
          </div>
        ))}
      </div>

      {/* Past events */}
      <h3 className="mt-16 font-heading text-xl font-semibold text-foreground">
        Past events & workshops
      </h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pastEvents.map((e) => (
          <article
            key={e.title}
            className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary">
                {e.cat}
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
            </div>
            <h4 className="mt-3 font-heading text-base font-semibold leading-snug text-card-foreground">
              {e.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {e.blurb}
            </p>
            <p className="mt-3 border-t border-border pt-3 text-xs font-medium text-muted-foreground">
              {e.org}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
