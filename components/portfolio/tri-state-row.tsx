'use client'

import { cycleInterest, interestClassName, interestLabel } from '@/utils/cycle-interest'
import { FlavorItem } from '@/models/gifts-quiz'
import { InterestLevel } from '@/models/interest-level'

export const TriStateRow = ({
  items,
  values,
  onChange,
}: {
  items: FlavorItem[]
  values: Record<string, InterestLevel>
  onChange: ({ id, level }: { id: string; level: InterestLevel }) => void
}) => {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const level = values[item.id] ?? 'none'
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onChange({ id: item.id, level: cycleInterest({ current: level }) })
            }}
            aria-label={`${item.label}, ${interestLabel({ level })}`}
            className={`quiz-chip ${interestClassName({ level })}`}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
