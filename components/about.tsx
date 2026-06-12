import { benefits } from "@/lib/data"
import { Cpu, Globe, Briefcase, FlaskConical, Trophy, HeartHandshake } from "lucide-react"

const icons = { Cpu, Globe, Briefcase, FlaskConical, Trophy, HeartHandshake }

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            About Us
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-foreground md:text-4xl">
            Building tomorrow&apos;s engineers, today
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            IEEE SOU Student Branch was inaugurated in 2017 with just 17
            founding members. Within five years it grew past 183 members — and
            today stands as the largest student branch in the entire IEEE
            Gujarat Section with 225+ active members.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            With the motto <strong className="text-foreground">&ldquo;Engage and Educate&rdquo;</strong>, we
            bridge the gap between industry professionals and young academicians,
            creating an environment where students, faculty and specialists
            connect and learn from one another.
          </p>
          <div className="mt-6 rounded-r-xl border-l-4 border-primary bg-secondary/60 px-5 py-4">
            <p className="text-pretty text-sm italic leading-relaxed text-muted-foreground">
              &ldquo;Here you will experience 360° Development — 180° Comprehensive
              Development and 180° Personal Inner Development. You will stay
              up-to-date with various new inventions and research emerging
              worldwide.&rdquo;
            </p>
            <cite className="mt-2 block text-xs font-semibold not-italic text-primary">
              — Dr. Satvik Khara, Founding Member, IEEE SOU SB
            </cite>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {benefits.map((b) => {
            const Icon = icons[b.icon as keyof typeof icons]
            return (
              <div
                key={b.title}
                className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold text-card-foreground">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {b.body}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
