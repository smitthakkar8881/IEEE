import { socials } from "@/lib/data"
import { Globe, AtSign, Mail } from "lucide-react"
import { LinkedinIcon, YoutubeIcon } from "@/components/brand-icons"

const icons = { Globe, AtSign, Mail, Linkedin: LinkedinIcon, Youtube: YoutubeIcon }

export function Connect() {
  return (
    <section id="connect" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:py-28">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
          Stay Connected
        </p>
        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-foreground md:text-4xl">
          Find us everywhere
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          Follow, subscribe and engage with IEEE SOU SB across all platforms for
          the latest updates.
        </p>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {socials.map((s) => {
          const Icon = icons[s.icon as keyof typeof icons]
          return (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center transition-colors hover:border-primary"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-5" />
              </span>
              <span className="font-heading text-sm font-semibold text-card-foreground">
                {s.label}
              </span>
              <span className="break-all text-xs text-muted-foreground">
                {s.handle}
              </span>
            </a>
          )
        })}
      </div>
    </section>
  )
}
