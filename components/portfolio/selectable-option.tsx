'use client'

import type { ReactNode } from 'react'
import { OptionHelp, OptionHelpPanel } from '@/components/portfolio/option-help'
import { QuizOption } from '@/models/gifts-quiz'

export const SelectableOption = ({
  option,
  isSelected,
  onSelect,
  isHelpOpen,
  onToggleHelp,
  accentClassName,
  prefix,
}: {
  option: QuizOption
  isSelected: boolean
  onSelect: () => void
  isHelpOpen: boolean
  onToggleHelp: () => void
  accentClassName?: string
  prefix?: ReactNode
}) => {
  return (
    <div>
      <div className="flex items-start gap-2">
        {prefix}
        <button
          type="button"
          onClick={onSelect}
          aria-pressed={isSelected}
          className={`quiz-chip min-w-0 flex-1 justify-start text-left ${
            isSelected
              ? accentClassName ?? 'border-neon-green bg-neon-green/20 text-neon-green'
              : 'border-neon-cyan/30 text-white/85 hover:border-neon-cyan'
          }`}
        >
          {option.label}
        </button>
        <OptionHelp option={option} isOpen={isHelpOpen} onToggle={onToggleHelp} />
      </div>
      {isHelpOpen ? <OptionHelpPanel option={option} /> : null}
    </div>
  )
}
