import { getDamageIcon } from '../constants/damageTypeIcons'
import { getSchoolColor } from '../constants/schoolColors'
import type { Spell } from '../models/Spell'

interface SpellCardProps {
  spell: Spell
  compact?: boolean
}

export function SpellCard({ spell, compact = false }: SpellCardProps) {
  const level = spell.spellLevel === 'Cantrip' ? 'Cantrip' : `Level ${spell.spellLevel}`
  const damageTypes = spell.damageType.split(',').map((item) => item.trim()).filter(Boolean)
  const textSize = spell.description.length > 360 ? 'small' : spell.description.length > 260 ? 'medium' : 'normal'

  return (
    <article
      className={`spell-card ${compact ? 'compact' : ''} text-${textSize}`}
      style={{ '--school-color': getSchoolColor(spell.school) } as React.CSSProperties}
    >
      <header className="card-banner">
        <div>
          <h2>{spell.spellName}</h2>
          <p>{level} · {spell.school}</p>
        </div>
        <div className="card-icons" aria-label="Spell properties">
          {damageTypes.map((type) => (
            <span key={type} title={type}>{getDamageIcon(type)}</span>
          ))}
          {spell.concentration && <span title="Concentration" aria-label="Concentration">◉</span>}
          {spell.ritual && <span title="Ritual" aria-label="Ritual">R</span>}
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
        <p className="description">{spell.description || 'No description provided.'}</p>
        {spell.notes && <p className="notes"><b>Notes:</b> {spell.notes}</p>}
      </div>
      <footer><span>{spell.source || 'Source not specified'}</span><span>{spell.prepared ? 'Prepared' : spell.characterKnown ? 'Known' : ''}</span></footer>
    </article>
  )
}

