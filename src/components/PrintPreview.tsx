import type { Spell } from '../models/Spell'
import { SpellCard } from './SpellCard'

interface PrintPreviewProps {
  spells: Spell[]
  rows: number
  columns: number
  cardFontSize: number
  showPageReference: boolean
  setRows: (rows: number) => void
  setColumns: (columns: number) => void
  setCardFontSize: (fontSize: number) => void
  setShowPageReference: (show: boolean) => void
  onPrint: () => void
}

export function PrintPreview({
  spells,
  rows,
  columns,
  cardFontSize,
  showPageReference,
  setRows,
  setColumns,
  setCardFontSize,
  setShowPageReference,
  onPrint,
}: PrintPreviewProps) {
  const cardsPerPage = rows * columns
  const pages = Array.from({ length: Math.ceil(spells.length / cardsPerPage) }, (_, page) =>
    spells.slice(page * cardsPerPage, page * cardsPerPage + cardsPerPage),
  )

  return (
    <div className="print-preview-page">
      <section className="preview-controls mb-5 flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" aria-label="Print preview controls">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-700">Rows per page</span>
          <button type="button" aria-label="Decrease rows" disabled={rows <= 1} onClick={() => setRows(rows - 1)} className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white font-bold disabled:opacity-40">−</button>
          <strong className="min-w-6 text-center">{rows}</strong>
          <button type="button" aria-label="Increase rows" disabled={rows >= 5} onClick={() => setRows(rows + 1)} className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white font-bold disabled:opacity-40">+</button>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={showPageReference}
          onClick={() => setShowPageReference(!showPageReference)}
          className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${showPageReference ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          PHB page reference
        </button>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-700">Columns per page</span>
          <button type="button" aria-label="Decrease columns" disabled={columns <= 1} onClick={() => setColumns(columns - 1)} className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white font-bold disabled:opacity-40">−</button>
          <strong className="min-w-6 text-center">{columns}</strong>
          <button type="button" aria-label="Increase columns" disabled={columns >= 4} onClick={() => setColumns(columns + 1)} className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white font-bold disabled:opacity-40">+</button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-700">Card font</span>
          <button type="button" aria-label="Decrease card font size" disabled={cardFontSize <= 10} onClick={() => setCardFontSize(cardFontSize - 2)} className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white font-bold disabled:opacity-40">−</button>
          <strong className="min-w-10 text-center">{cardFontSize}px</strong>
          <button type="button" aria-label="Increase card font size" disabled={cardFontSize >= 24} onClick={() => setCardFontSize(cardFontSize + 2)} className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white font-bold disabled:opacity-40">+</button>
        </div>
        <button type="button" disabled={!spells.length} onClick={onPrint} className="ml-auto rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-slate-900 disabled:opacity-40">Print / Save PDF</button>
      </section>
      <div className="print-preview">
        {pages.map((pageSpells, index) => (
          <section className="letter-page" key={index}>
            <div
              className="page-grid"
              style={{
                gridTemplateColumns: `repeat(${columns}, 1fr)`,
                gridTemplateRows: `repeat(${rows}, 1fr)`,
              }}
            >
              {pageSpells.map((spell) => (
                <SpellCard
                  compact
                  cardFontSize={cardFontSize}
                  showPageReference={showPageReference}
                  showPreparedStatus={false}
                  spell={spell}
                  key={spell.id}
                />
              ))}
            </div>
            <span className="page-number">Page {index + 1}</span>
          </section>
        ))}
        {!pages.length && <p className="empty-state">No prepared spells are currently in the spellset.</p>}
      </div>
    </div>
  )
}
