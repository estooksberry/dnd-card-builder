import { getSchoolColor } from '../constants/schoolColors'
import { formatPageReference } from '../constants/pageReference'
import type { Spell } from '../models/Spell'

interface SpellCardProps {
  spell: Spell
  compact?: boolean
  onUpdate?: (patch: Partial<Spell>) => void
  onMove?: (direction: -1 | 1) => void
  canMoveUp?: boolean
  canMoveDown?: boolean
  cardFontSize?: number
  showPageReference?: boolean
  showPreparedStatus?: boolean
}

export function SpellCard({
  spell,
  compact = false,
  onUpdate,
  onMove,
  canMoveUp = false,
  canMoveDown = false,
  cardFontSize,
  showPageReference = true,
  showPreparedStatus = true,
}: SpellCardProps) {
  const level = spell.spellType === 'Cantrip'
    ? `Cantrip · Level ${spell.spellLevel}`
    : `Level ${spell.spellLevel}`
  const pageReference = showPageReference
    ? formatPageReference(spell.phbPage)
    : ''

  return (
    <article
      className={`spell-card ${compact ? 'compact' : ''}`}
      style={{
        '--school-color': getSchoolColor(spell.school),
        ...(cardFontSize ? { fontSize: `${cardFontSize}px` } : {}),
      } as React.CSSProperties}
    >
      <header className="card-banner">
        <div>
          <h2>{spell.spellName}</h2>
          <p>{level} · {spell.school}</p>
        </div>
      </header>
      <div className="card-body">
        <dl className="details-grid">
          <div><dt>Casting</dt><dd>{spell.castingTime || '—'}</dd></div>
          <div><dt>Range</dt><dd>{spell.range || '—'}</dd></div>
          <div><dt>Duration</dt><dd>{spell.duration || '—'}</dd></div>
          <div><dt>Components</dt><dd>{spell.components || '—'}{spell.materialComponent ? ` (${spell.materialComponent})` : ''}</dd></div>
          {spell.saveType && <div><dt>Save</dt><dd>{spell.saveType}</dd></div>}
          {spell.attackType && <div><dt>Attack</dt><dd>{spell.attackType}</dd></div>}
        </dl>
        {(spell.damage || spell.damageType || spell.higherLevelScaling) && (
          <section className="damage-section">
            <strong>{spell.damage || 'Damage'}</strong>
            {spell.damageType && <span> · {spell.damageType}</span>}
            {spell.higherLevelScaling && <p><b>Higher levels:</b> {spell.higherLevelScaling}</p>}
          </section>
        )}
        <p className="description">
          {spell.description || 'No description provided.'}
        </p>
        {spell.notes && <p className="notes"><b>Notes:</b> {spell.notes}</p>}
      </div>
      <footer>
        {pageReference && <span>{pageReference}</span>}
        {onUpdate ? (
          <span className="flex items-center gap-2">
            {onMove && (
              <span className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label={`Move ${spell.spellName} up`}
                  title="Move up"
                  disabled={!canMoveUp}
                  className="grid h-7 w-7 place-items-center rounded-full text-sm font-bold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  onClick={() => onMove(-1)}
                >
                  ↑
                </button>
                <button
                  type="button"
                  aria-label={`Move ${spell.spellName} down`}
                  title="Move down"
                  disabled={!canMoveDown}
                  className="grid h-7 w-7 place-items-center rounded-full text-sm font-bold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  onClick={() => onMove(1)}
                >
                  ↓
                </button>
              </span>
            )}
            <button
              type="button"
              role="switch"
              aria-checked={spell.prepared}
              aria-label={`${spell.prepared ? 'Unprepare' : 'Prepare'} ${spell.spellName}`}
              className="flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-bold text-slate-600 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              onClick={() => onUpdate({ prepared: !spell.prepared })}
            >
              <span
                aria-hidden="true"
                className={`relative h-4 w-7 rounded-full p-0.5 transition-colors ${spell.prepared ? 'bg-emerald-500' : 'bg-slate-300'}`}
              >
                <span className={`block h-3 w-3 rounded-full bg-white shadow-sm transition-transform ${spell.prepared ? 'translate-x-3' : 'translate-x-0'}`} />
              </span>
              Prepare
            </button>
            <button
              type="button"
              role="switch"
              aria-checked={spell.favorite}
              aria-label={`${spell.favorite ? 'Remove' : 'Add'} ${spell.spellName} ${spell.favorite ? 'from' : 'to'} favorites`}
              className={`flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold transition focus:outline-none focus:ring-2 focus:ring-amber-200 ${spell.favorite ? 'bg-amber-100 text-amber-800' : 'text-slate-600 hover:bg-slate-100'}`}
              onClick={() => onUpdate({ favorite: !spell.favorite })}
            >
              <span aria-hidden="true">{spell.favorite ? '★' : '☆'}</span>
              Favorite
            </button>
          </span>
        ) : showPreparedStatus && spell.prepared ? (
          <span>Prepared</span>
        ) : null}
      </footer>
    </article>
  )
}
