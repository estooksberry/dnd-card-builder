import type { Spell } from '../models/Spell'

interface SpellTableProps {
  spells: Spell[]
  updateSpell: (id: string, patch: Partial<Spell>) => void
  onAdd: () => void
  onEdit: (spell: Spell) => void
  onDelete: (spell: Spell) => void
}

export function SpellTable({
  spells,
  updateSpell,
  onAdd,
  onEdit,
  onDelete,
}: SpellTableProps) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="m-0 text-sm text-slate-600">{spells.length} spells in storage</p>
        <button
          type="button"
          onClick={onAdd}
          className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-200"
        >
          + Add new spell
        </button>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Order</th><th>Spell</th><th>Level</th><th>Class</th><th>Prepared</th><th>Favorite</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {spells.map((spell) => (
              <tr key={spell.id}>
                <td>{spell.manualOrder}</td>
                <td><strong>{spell.spellName}</strong><small>{spell.school}</small></td>
                <td>{spell.spellType === 'Cantrip' ? `Cantrip ${spell.spellLevel}` : spell.spellLevel}</td>
                <td>{spell.classes.join(', ') || '—'}</td>
                <td><input type="checkbox" checked={spell.prepared} onChange={(e) => updateSpell(spell.id, { prepared: e.target.checked })} /></td>
                <td><input type="checkbox" checked={spell.favorite} onChange={(e) => updateSpell(spell.id, { favorite: e.target.checked })} /></td>
                <td>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`${spell.inSpellset ? 'Hide' : 'Show'} ${spell.spellName}`}
                      title={spell.inSpellset ? 'Hide from cards and preview' : 'Show in cards and preview'}
                      className={`grid h-8 w-8 place-items-center rounded-lg border text-sm ${spell.inSpellset ? 'border-slate-200 bg-white text-slate-700' : 'border-amber-300 bg-amber-50 text-amber-800'}`}
                      onClick={() => updateSpell(spell.id, { inSpellset: !spell.inSpellset })}
                    >
                      {spell.inSpellset ? '◉' : '○'}
                    </button>
                    <button
                      type="button"
                      aria-label={`Edit ${spell.spellName}`}
                      title="Edit"
                      className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white text-sm text-slate-700"
                      onClick={() => onEdit(spell)}
                    >
                      ✎
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${spell.spellName}`}
                      title="Delete from storage"
                      className="grid h-8 w-8 place-items-center rounded-lg border border-red-200 bg-white text-sm text-red-700"
                      onClick={() => onDelete(spell)}
                    >
                      ×
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

