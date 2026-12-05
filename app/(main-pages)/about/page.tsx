import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Code, HeartHandshake, Sparkles } from 'lucide-react'
import { Header } from '@/components/portfolio/header'
import { Footer } from '@/components/portfolio/footer'
import { ContactForm } from '@/components/portfolio/contact-form'
import { ContactMethods } from '@/components/portfolio/contact-methods'

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Quinn Fleur — full-stack developer focused on accessible, community-centered web experiences.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <div className="pt-20">
        <AboutContent />
      </div>
      <Footer />
    </main>
  )
}

const AboutContent = () => {
  return (
    <div className="bg-black py-12">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gradient md:text-5xl">About Quinn</h1>
          <p className="text-xl text-neon-cyan">Full-Stack Developer & Community Builder</p>
        </div>

        <section className="mb-16 grid items-center gap-10 md:grid-cols-[220px_1fr]">
          <div className="relative mx-auto h-64 w-48 overflow-hidden rounded-lg border border-neon-cyan/40 md:mx-0 md:h-72 md:w-56">
            <Image
              src="/gallery/quinn-portrait.png"
              alt="Portrait of Quinn Fleur"
              fill
              className="object-cover object-[center_20%]"
            />
          </div>
          <div className="bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 rounded-lg border border-neon-cyan/30 p-6">
            <p className="text-lg leading-relaxed text-white/90">
              I&apos;m Quinn Fleur, a Charlotte-based full-stack developer who builds accessible,
              high-impact web applications. I currently develop live on-air tools at Gray Media, and
              previously spent years at Vanguard improving global navigation, accessibility, and
              client-facing microservices.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-6 flex items-center gap-3 text-3xl font-bold text-neon-green">
            <Code className="h-8 w-8" />
            How I work
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-white/90">
            <p>
              I care about software that is usable under real constraints — keyboard-first
              navigation, screen readers, and interfaces that stay clear when someone is tired,
              in pain, or in a hurry. That shows up in WCAG-minded UI, maintainable TypeScript, and
              collaboration with design, product, and operations.
            </p>
            <p>
              Outside client work I ship community platforms and wellness tools, including{' '}
              <Link href="/#projects" className="text-neon-cyan underline underline-offset-4">
                T4TCLT
              </Link>
              ,{' '}
              <Link href="/#projects" className="text-neon-cyan underline underline-offset-4">
                Neuroqueer Apothecary
              </Link>
              , and an interactive{' '}
              <a
                href="https://dbt.quinnfleur.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neon-cyan underline underline-offset-4"
              >
                DBT skills
              </a>{' '}
              flowchart for crisis support.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-6 flex items-center gap-3 text-3xl font-bold text-neon-green">
            <HeartHandshake className="h-8 w-8" />
            Community
          </h2>
          <div className="bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 rounded-lg border border-neon-cyan/30 p-6 text-lg leading-relaxed text-white/90">
            <p>
              I am a food insecurity activist, cooking and distributing meals for unhoused
              neighbors and folks who are food insecure with dietary restrictions in mind. I also advocate for disability and trans
              community resources, and I share what I learn as someone living with Ehlers-Danlos
              syndrome and AuDHD through the <Link href="nueroqueerapothecary.com" className="text-neon-cyan underline underline-offset-4">Neueroqueer Apothecary</Link>. 
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="mb-6 flex items-center gap-3 text-3xl font-bold text-neon-green">
            <Sparkles className="h-8 w-8" />
            Beyond the keyboard
          </h2>
          <p className="text-lg leading-relaxed text-white/90">
            When I&apos;m not shipping code, I garden, cook, make drag as Quinnty Fresh, and
            work on art, poetry, and battle jackets. The through-line is the same: make space for
            people to feel at home.
          </p>
        </section>

        <section
          id="contact"
          className="scroll-mt-24 border-t border-neon-cyan/20 pt-16"
        >
          <h2 className="mb-4 text-3xl font-bold text-neon-green md:text-4xl">Get in touch</h2>
          <p className="mb-8 max-w-2xl text-lg text-white/80">
            For collaboration, speaking, or project work, reach me through any of these channels or
            send a note with the form. Messages go to quinndelafleur@gmail.com.
          </p>
          <div className="mb-10">
            <ContactMethods />
          </div>
          <div className="rounded-lg border-2 border-neon-green bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 p-6 shadow-[0_0_24px_rgba(0,255,159,0.25)]">
            <h3 className="mb-4 text-2xl font-bold text-neon-green">Send a message</h3>
            <ContactForm />
          </div>
        </section>
      </div>
    </div>
  )
}
