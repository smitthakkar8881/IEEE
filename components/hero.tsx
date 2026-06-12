import { stats } from "@/lib/data"
import { ArrowRight, Zap } from "lucide-react"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/hero-tech.png"
          alt=""
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-36 md:pt-44">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
          <Zap className="size-3.5 text-primary" />
          IEEE Gujarat Section · India Council · Region 10
        </div>

        <h1 className="mt-6 max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-balance text-foreground sm:text-5xl md:text-7xl">
          Silver Oak University{" "}
          <span className="text-primary">IEEE Student Branch</span>
        </h1>

        <p className="mt-5 font-heading text-xl font-semibold tracking-tight text-accent md:text-2xl">
          &ldquo;Engage and Educate&rdquo;
        </p>

        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          Fostering technical excellence, professional growth and meaningful
          connections since 2017 — the largest student branch in the IEEE
          Gujarat Section.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Explore the Branch
            <ArrowRight className="size-4" />
          </a>
          <a
            href="#events"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:bg-card"
          >
            Explore Events
          </a>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-card/80 px-5 py-6 backdrop-blur">
              <dt className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {s.value}
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
