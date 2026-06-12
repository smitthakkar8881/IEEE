import { founder } from "@/lib/data"
import { Quote } from "lucide-react"

export function Founder() {
  return (
    <section
      id="founder"
      className="scroll-mt-20 border-y border-border bg-secondary/40"
    >
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <div className="text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            Leadership &amp; Guidance
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            A message from our founder
          </h2>
        </div>

        <div className="mt-12 grid gap-8 rounded-3xl border border-border bg-card p-8 md:grid-cols-[auto_1fr] md:items-start md:p-12">
          <div className="flex flex-col items-center gap-4 md:items-start">
            <div className="grid size-24 place-items-center rounded-full bg-primary font-heading text-3xl font-bold text-primary-foreground">
              {founder.initials}
            </div>
            <Quote className="hidden size-8 text-primary md:block" />
          </div>
          <div>
            <blockquote className="text-pretty font-heading text-lg font-medium leading-relaxed text-card-foreground md:text-xl">
              &ldquo;{founder.quote}&rdquo;
            </blockquote>
            <footer className="mt-6 border-t border-border pt-5">
              <p className="font-heading text-lg font-semibold text-card-foreground">
                {founder.name}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {founder.title}
              </p>
            </footer>
          </div>
        </div>
      </div>
    </section>
  )
}
