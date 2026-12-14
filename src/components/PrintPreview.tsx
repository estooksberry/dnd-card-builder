import type { Spell } from '../models/Spell'
import { SpellCard } from './SpellCard'

interface PrintPreviewProps {
  spells: Spell[]
}

export function PrintPreview({ spells }: PrintPreviewProps) {
  const pages = Array.from({ length: Math.ceil(spells.length / 9) }, (_, page) =>
    spells.slice(page * 9, page * 9 + 9),
  )

  return (
    <div className="print-preview">
      {pages.map((pageSpells, index) => (
        <section className="letter-page" key={index}>
          <div className="page-grid">
            {pageSpells.map((spell) => <SpellCard compact spell={spell} key={spell.id} />)}
          </div>
          <span className="page-number">Page {index + 1}</span>
        </section>
      ))}
      {!pages.length && <p className="empty-state">No spells match the current filters.</p>}
    </div>
  )
}

