import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Achievements } from "@/components/achievements"
import { Chapters } from "@/components/chapters"
import { Events } from "@/components/events"
import { Founder } from "@/components/founder"
import { Connect } from "@/components/connect"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Achievements />
      <Chapters />
      <Events />
      <Founder />
      <Connect />
      <Contact />
      <Footer />
    </main>
  )
}
