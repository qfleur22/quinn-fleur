'use client'

import { toggleListValue } from '@/utils/toggle-list-value'

export const MultiChip = ({
  options,
  values,
  onChange,
}: {
  options: string[]
  values: string[]
  onChange: ({ values }: { values: string[] }) => void
}) => {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isSelected = values.includes(option)
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isSelected}
            onClick={() => {
              onChange({ values: toggleListValue({ values, value: option }) })
            }}
            className={`quiz-chip ${
              isSelected
                ? 'border-neon-green bg-neon-green/20 text-neon-green'
                : 'border-neon-cyan/30 text-white/85'
            }`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
