import type { Spell } from '../models/Spell'
import { SpellCard } from './SpellCard'

interface SpellGridProps {
  spells: Spell[]
  updateSpell: (id: string, patch: Partial<Spell>) => void
  moveSpell: (id: string, direction: -1 | 1) => void
  showMoveControls: boolean
  favoritesFirst: boolean
  preparedFirst: boolean
}

export function SpellGrid({
  spells,
  updateSpell,
  moveSpell,
  showMoveControls,
  favoritesFirst,
  preparedFirst,
}: SpellGridProps) {
  const samePriorityGroup = (a: Spell, b: Spell) =>
    (!favoritesFirst || a.favorite === b.favorite) &&
    (!preparedFirst || a.prepared === b.prepared)

  return (
    <div className="spell-grid">
      {spells.map((spell, index) => (
        <SpellCard
          spell={spell}
          key={spell.id}
          onUpdate={(patch) => updateSpell(spell.id, patch)}
          onMove={showMoveControls ? (direction) => moveSpell(spell.id, direction) : undefined}
          canMoveUp={index > 0 && samePriorityGroup(spells[index - 1], spell)}
          canMoveDown={
            index < spells.length - 1 &&
            samePriorityGroup(spells[index + 1], spell)
          }
        />
      ))}
    </div>
  )
}
