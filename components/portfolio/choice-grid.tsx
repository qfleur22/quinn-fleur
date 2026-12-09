import type { ReactNode } from 'react'
import { TradingChoice } from '@/models/trading'

export const ChoiceGrid = ({
  items,
  selectedIds,
  onSelect,
  renderIcon,
}: {
  items: TradingChoice[]
  selectedIds: string[]
  onSelect: ({ id }: { id: string }) => void
  renderIcon: ({ icon }: { icon: TradingChoice['icon'] }) => ReactNode
}) => {
  return (
    <ul className="choice-grid">
      {items.map((item) => {
        const isSelected = selectedIds.includes(item.id)
        return (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                onSelect({ id: item.id })
              }}
              className={`choice-tile ${isSelected ? 'choice-tile-selected' : ''}`}
            >
              <span className="choice-tile-icon" aria-hidden="true">
                {renderIcon({ icon: item.icon })}
              </span>
              <span className="choice-tile-label">{item.label}</span>
              {item.note ? <span className="choice-tile-note">{item.note}</span> : null}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
