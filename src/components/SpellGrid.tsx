import type { Spell } from '../models/Spell'
import { SpellCard } from './SpellCard'

interface SpellGridProps {
  spells: Spell[]
  onSelect?: (spell: Spell) => void
}

export function SpellGrid({ spells, onSelect }: SpellGridProps) {
  return (
    <div className="spell-grid">
      {spells.map((spell) => (
        <button
          type="button"
          className="card-button"
          key={spell.id}
          onClick={() => onSelect?.(spell)}
          aria-label={`Edit ${spell.spellName}`}
        >
          <SpellCard spell={spell} />
        </button>
      ))}
    </div>
  )
}

