"use client"

import type React from "react"
import { useState } from "react"
import { contact } from "@/lib/data"
import { ArrowRight, Check, MapPin, Phone, Mail, Building2 } from "lucide-react"

const details = [
  { icon: MapPin, title: "Address", value: contact.address },
  { icon: Phone, title: "Phone", value: contact.phone },
  { icon: Mail, title: "Email", value: contact.email },
]

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-primary text-primary-foreground"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary-foreground/70">
            Contact Us
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance md:text-4xl">
            Get in touch
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-primary-foreground/80">
            Have a question, want to collaborate, or interested in joining?
            We&apos;d love to hear from you.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            {details.map((d) => (
              <div key={d.title} className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-foreground/12 text-primary-foreground">
                  <d.icon className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary-foreground/60">
                    {d.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-primary-foreground">
                    {d.value}
                  </p>
                </div>
              </div>
            ))}
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-foreground/12 text-primary-foreground">
                <Building2 className="size-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary-foreground/60">
                  University
                </p>
                <a
                  href={contact.universityHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  {contact.university}
                </a>
              </div>
            </div>
          </div>

          {submitted ? (
            <div className="flex items-center justify-center rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-8 text-center">
              <div>
                <Check className="mx-auto size-8" />
                <p className="mt-3 font-heading text-lg font-semibold">
                  Thank you!
                </p>
                <p className="mt-1 text-sm text-primary-foreground/70">
                  We&apos;ll get back to you soon.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                required
                placeholder="Your name"
                aria-label="Your name"
                className="w-full rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground/60 focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Your email"
                aria-label="Your email"
                className="w-full rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground/60 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Subject"
                aria-label="Subject"
                className="w-full rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground/60 focus:outline-none"
              />
              <textarea
                placeholder="Your message..."
                aria-label="Your message"
                rows={4}
                className="w-full resize-y rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground/60 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
              >
                Send Message
                <ArrowRight className="size-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
