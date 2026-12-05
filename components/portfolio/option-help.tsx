'use client'

import { HelpCircle } from 'lucide-react'
import { QuizOption } from '@/models/gifts-quiz'

export const OptionHelp = ({
  option,
  isOpen,
  onToggle,
}: {
  option: QuizOption
  isOpen: boolean
  onToggle: () => void
}) => {
  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-label={`More about ${option.label}`}
        aria-expanded={isOpen}
        onClick={(event) => {
          event.preventDefault()
          event.stopPropagation()
          onToggle()
        }}
        className="group/help shrink-0 rounded-full p-1 text-neon-cyan hover:text-neon-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
      >
        <HelpCircle size={16} aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden w-64 -translate-x-1/2 rounded-lg border border-neon-cyan/40 bg-black/95 p-3 text-left text-xs leading-relaxed text-white/80 shadow-lg md:w-72 md:group-hover/help:block md:group-focus-visible/help:block">
          <span className="mb-1 block font-semibold text-neon-cyan">{option.label}</span>
          {option.description}
          {option.examples.length > 0 ? (
            <span className="mt-2 block text-white/60">e.g. {option.examples.join(', ')}</span>
          ) : null}
        </span>
      </button>
    </span>
  )
}

export const OptionHelpPanel = ({ option }: { option: QuizOption }) => {
  return (
    <div className="mt-2 rounded-lg border border-neon-cyan/20 bg-neon-blue/10 px-3 py-3 text-sm leading-relaxed text-white/80 md:hidden">
      <p>{option.description}</p>
      {option.examples.length > 0 ? (
        <p className="mt-2 text-white/60">e.g. {option.examples.join(', ')}</p>
      ) : null}
    </div>
  )
}
