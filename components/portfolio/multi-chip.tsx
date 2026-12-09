'use client'

import { toggleListValue } from '@/utils/toggle-list-value'

export const OptionChips = ({
  options,
  selectedIds,
  onChange,
}: {
  options: Array<{ id: string; label: string }>
  selectedIds: string[]
  onChange: ({ selectedIds }: { selectedIds: string[] }) => void
}) => {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isSelected = selectedIds.includes(option.id)
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => {
              onChange({
                selectedIds: toggleListValue({ values: selectedIds, value: option.id }),
              })
            }}
            className={`quiz-chip ${
              isSelected
                ? 'border-neon-green bg-neon-green/20 text-neon-green'
                : 'border-neon-cyan/30 text-white/85'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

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
