import { navLinks, socials, contact } from "@/lib/data"
import { Globe, AtSign, Mail } from "lucide-react"
import { LinkedinIcon, YoutubeIcon } from "@/components/brand-icons"

const icons = { Globe, AtSign, Mail, Linkedin: LinkedinIcon, Youtube: YoutubeIcon }

export function Footer() {
  return (
    <footer className="border-t border-border bg-[oklch(0.18_0.05_255)] text-[oklch(0.85_0.02_255)]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-md bg-primary font-heading text-sm font-bold text-primary-foreground">
                IEEE
              </span>
              <span className="font-heading text-base font-semibold text-[oklch(0.97_0.01_255)]">
                SOU Student Branch
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[oklch(0.75_0.02_255)]">
              Silver Oak University IEEE Student Branch — advancing technology
              for the benefit of humanity, one student at a time.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {socials.map((s) => {
                const Icon = icons[s.icon as keyof typeof icons]
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noreferrer"
                    className="grid size-10 place-items-center rounded-full border border-[oklch(0.35_0.04_255)] text-[oklch(0.8_0.02_255)] transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon className="size-4" />
                  </a>
                )
              })}
            </div>
          </div>

          <div>
            <p className="font-heading text-sm font-semibold text-[oklch(0.97_0.01_255)]">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-[oklch(0.75_0.02_255)] transition-colors hover:text-[oklch(0.97_0.01_255)]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading text-sm font-semibold text-[oklch(0.97_0.01_255)]">
              Reach Us
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[oklch(0.75_0.02_255)]">
              Silver Oak University, S.G. Highway
              <br />
              Ahmedabad, Gujarat 382481, India
            </p>
            <p className="mt-3 text-sm text-[oklch(0.75_0.02_255)]">
              {contact.phone}
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="text-sm text-accent transition-colors hover:underline"
            >
              {contact.email}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[oklch(0.3_0.04_255)] pt-6 text-xs text-[oklch(0.65_0.02_255)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} IEEE SOU Student Branch. All rights reserved.</p>
          <p>IEEE Gujarat Section · India Council · Region 10</p>
        </div>
      </div>
    </footer>
  )
}
