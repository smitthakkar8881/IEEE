import { awards } from "@/lib/data"
import { Award } from "lucide-react"

export function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-20 bg-primary text-primary-foreground"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary-foreground/70">
            Our Legacy
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance md:text-4xl">
            Awards &amp; Recognitions
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-primary-foreground/80">
            A trail of excellence recognised at every level — from Gujarat to
            the global IEEE stage.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((a) => (
            <article
              key={a.title}
              className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-6 transition-colors hover:bg-primary-foreground/10"
            >
              <Award className="size-7 text-primary-foreground/80" />
              <h3 className="mt-4 font-heading text-base font-semibold leading-snug">
                {a.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">
                {a.sub}
              </p>
              <span className="mt-4 inline-block rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-bold tracking-wide text-primary-foreground">
                {a.year}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
