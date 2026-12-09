'use client'

import { useState, type MouseEvent } from 'react'
import { Menu, X } from 'lucide-react'

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { label: 'Home', href: '/#home' },
    { label: 'About', href: '/about' },
    { label: 'Resume', href: '/resume' },
    { label: 'Projects', href: '/projects' },
    { label: 'Booking', href: '/booking' },
    { label: 'Gifts', href: '/gifts' },
    { label: 'Trading', href: '/trading' },
    { label: 'Contact', href: '/about#contact' },
  ]

  const handleNavClick = ({
    event,
    href,
  }: {
    event: MouseEvent<HTMLAnchorElement>
    href: string
  }) => {
    if (href === '/about' && window.location.pathname === '/about') {
      event.preventDefault()
      window.history.pushState(null, '', '/about')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      setIsMenuOpen(false)
      return
    }

    if (href === '/about#contact' && window.location.pathname === '/about') {
      event.preventDefault()
      window.history.pushState(null, '', '/about#contact')
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-neon-cyan/20">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a 
            href="/#home" 
            className="text-2xl font-bold text-gradient hover:opacity-80 transition-opacity"
          >
            Quinn Fleur
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 lg:flex xl:gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => {
                  handleNavClick({ event, href: item.href })
                }}
                className="text-white hover:text-neon-green transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => { setIsMenuOpen(!isMenuOpen) }}
            className="text-white hover:text-neon-green transition-colors lg:hidden"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="mt-4 pb-4 lg:hidden">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    handleNavClick({ event, href: item.href })
                    setIsMenuOpen(false)
                  }}
                  className="text-white hover:text-neon-green transition-colors duration-300 py-2"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
