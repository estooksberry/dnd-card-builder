import type { Spell } from '../models/Spell'

interface SpellTableProps {
  spells: Spell[]
  updateSpell: (id: string, patch: Partial<Spell>) => void
}

export function SpellTable({ spells, updateSpell }: SpellTableProps) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>Order</th><th>Spell</th><th>Level</th><th>Prepared</th><th>Known</th><th>Favorite</th></tr>
        </thead>
        <tbody>
          {spells.map((spell) => (
            <tr key={spell.id}>
              <td><input className="order-input" type="number" value={spell.manualOrder} onChange={(e) => updateSpell(spell.id, { manualOrder: Number(e.target.value) || 0 })} /></td>
              <td><strong>{spell.spellName}</strong><small>{spell.school}</small></td>
              <td>{spell.spellLevel}</td>
              <td><input type="checkbox" checked={spell.prepared} onChange={(e) => updateSpell(spell.id, { prepared: e.target.checked })} /></td>
              <td><input type="checkbox" checked={spell.characterKnown} onChange={(e) => updateSpell(spell.id, { characterKnown: e.target.checked })} /></td>
              <td><input type="checkbox" checked={spell.favorite} onChange={(e) => updateSpell(spell.id, { favorite: e.target.checked })} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

