import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Code, HeartHandshake, Sparkles } from 'lucide-react'
import { ContactForm } from '@/components/portfolio/contact-form'
import { ContactMethods } from '@/components/portfolio/contact-methods'
import { ContentPanel, PageIntro, PageShell } from '@/components/portfolio/page-shell'

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Quinn Fleur — full-stack developer focused on accessible, community-centered web experiences.',
}

export default function AboutPage() {
  return (
    <PageShell>
      <AboutContent />
    </PageShell>
  )
}

const AboutContent = () => {
  return (
    <div>
      <PageIntro title="About Quinn">
        <p className="text-xl text-neon-cyan">Full-Stack Developer & Community Builder</p>
      </PageIntro>

      <section className="mb-16 grid items-center gap-10 md:grid-cols-[220px_1fr]">
        <div className="relative mx-auto h-64 w-48 overflow-hidden rounded-lg border border-neon-cyan/40 md:mx-0 md:h-72 md:w-56">
          <Image
            src="/gallery/quinn-portrait.png"
            alt="Portrait of Quinn Fleur"
            fill
            className="object-cover object-[center_20%]"
          />
        </div>
        <ContentPanel>
          <p className="text-lg leading-relaxed text-white/90">
            I&apos;m Quinn Fleur, a Charlotte-based full-stack developer who builds accessible,
            high-impact web applications. I currently develop live on-air tools at Gray Media, and
            previously spent years at Vanguard improving global navigation, accessibility, and
            client-facing microservices.
          </p>
        </ContentPanel>
      </section>

      <section className="mb-16">
        <h2 className="mb-6 flex items-center gap-3 text-3xl font-bold text-neon-green">
          <Code className="h-8 w-8" />
          How I work
        </h2>
        <div className="space-y-5 text-lg leading-relaxed text-white/90">
          <p>
            I care about software that is usable under real constraints — keyboard-first navigation,
            screen readers, and interfaces that stay clear when someone is tired, in pain, or in a
            hurry. That shows up in WCAG-minded UI, maintainable TypeScript, and collaboration with
            design, product, and operations.
          </p>
          <p>
            Outside client work I ship community platforms and wellness tools, including{' '}
            <Link href="/projects" className="content-link">
              T4TCLT
            </Link>
            ,{' '}
            <Link href="/projects" className="content-link">
              Neuroqueer Apothecary
            </Link>
            , and an interactive{' '}
            <a
              href="https://dbt.quinnfleur.com"
              target="_blank"
              rel="noopener noreferrer"
              className="content-link"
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
        <ContentPanel>
          <p className="text-lg leading-relaxed text-white/90">
            I am a food insecurity activist, cooking and distributing meals for unhoused neighbors
            and folks who are food insecure with dietary restrictions in mind. I also advocate for
            disability and trans community resources, and I share what I learn as someone living
            with Ehlers-Danlos syndrome and AuDHD through the{' '}
            <a
              href="https://neuroqueerapothecary.com"
              target="_blank"
              rel="noopener noreferrer"
              className="content-link"
            >
              Neuroqueer Apothecary
            </a>
            .
          </p>
        </ContentPanel>
      </section>

      <section className="mb-8">
        <h2 className="mb-6 flex items-center gap-3 text-3xl font-bold text-neon-green">
          <Sparkles className="h-8 w-8" />
          Beyond the keyboard
        </h2>
        <p className="text-lg leading-relaxed text-white/90">
          When I&apos;m not shipping code, I garden, cook, make drag as Quinnty Fresh, and work on
          art, poetry, and battle jackets. The through-line is the same: make space for people to
          feel at home.
        </p>
      </section>

      <section id="contact" className="scroll-mt-24 border-t border-neon-cyan/20 pt-16">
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
  )
}
