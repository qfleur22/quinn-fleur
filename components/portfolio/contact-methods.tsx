import { Mail, Github, type LucideIcon } from 'lucide-react'
import { ContactMethod } from '@/models/contact-method'

const methods: Array<ContactMethod & { icon: LucideIcon }> = [
  {
    label: 'Email',
    handle: 'quinndelafleur@gmail.com',
    href: 'mailto:quinndelafleur@gmail.com',
    icon: Mail,
  },
  {
    label: 'GitHub',
    handle: 'qfleur22',
    href: 'https://github.com/qfleur22',
    icon: Github,
  },
]

export const ContactMethods = () => {
  return (
    <ul className="mx-auto grid max-w-md grid-cols-2 gap-4">
      {methods.map((method) => {
        const Icon = method.icon
        const isExternal = method.href.startsWith('http')

        return (
          <li key={method.label}>
            <a
              href={method.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="group flex flex-col items-center gap-2 rounded-lg border border-neon-cyan/30 bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 p-4 text-center transition hover:-translate-y-1 hover:border-neon-green/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-neon-cyan/50 text-neon-cyan transition group-hover:border-neon-green group-hover:text-neon-green">
                <Icon size={22} aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-white">{method.label}</span>
              <span className="break-all text-xs text-white/60">{method.handle}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
