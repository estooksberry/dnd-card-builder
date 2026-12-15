import { useMemo, useState } from 'react'
import './App.css'
import { CharacterManager } from './components/CharacterManager'
import { PrintPreview } from './components/PrintPreview'
import { SpellFilters } from './components/SpellFilters'
import { SpellGrid } from './components/SpellGrid'
import { SpellEditor } from './components/SpellEditor'
import { SpellTable } from './components/SpellTable'
import { useSpells } from './hooks/useSpells'
import { exportSpellset, parseSpellFile } from './services/excelImport'
import type { Spell, SpellDraft } from './models/Spell'

function App() {
  const {
    spells,
    filteredSpells,
    character,
    filters,
    sortBy,
    favoritesFirst,
    preparedFirst,
    setCharacter,
    setFilters,
    setSortBy,
    setFavoritesFirst,
    setPreparedFirst,
    updateSpell,
    saveSpell,
    deleteSpell,
    moveSpell,
    replaceSpells,
  } = useSpells()
  const [page, setPage] = useState<'cards' | 'manage' | 'preview'>('cards')
  const [previewRows, setPreviewRows] = useState(3)
  const [previewColumns, setPreviewColumns] = useState(3)
  const [previewFontSize, setPreviewFontSize] = useState(14)
  const [previewShowPageReference, setPreviewShowPageReference] = useState(true)
  const [editorOpen, setEditorOpen] = useState(false)
  const [editingSpell, setEditingSpell] = useState<Spell | null>(null)
  const [message, setMessage] = useState('')
  const preparedSpells = useMemo(
    () =>
      spells
        .filter((spell) => spell.inSpellset && spell.prepared)
        .sort((a, b) => a.manualOrder - b.manualOrder),
    [spells],
  )
  const schools = useMemo(() => [...new Set(spells.map((spell) => spell.school).filter(Boolean))].sort(), [spells])
  const damageTypes = useMemo(() => [...new Set(spells.flatMap((spell) => spell.damageType.split(',').map((type) => type.trim()).filter(Boolean)))].sort(), [spells])

  const importFile = async (file?: File) => {
    if (!file) return
    try {
      replaceSpells(await parseSpellFile(file))
      setMessage(`Imported ${file.name}`)
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Import failed')
    }
  }

  const exportCurrentSpellset = () => {
    try {
      exportSpellset(spells)
      setMessage('Exported the current spellset')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Export failed')
    }
  }

  const openAddSpell = () => {
    setEditingSpell(null)
    setEditorOpen(true)
  }

  const openEditSpell = (spell: Spell) => {
    setEditingSpell(spell)
    setEditorOpen(true)
  }

  const saveEditorSpell = (draft: SpellDraft) => {
    saveSpell(draft, editingSpell?.id)
    setEditorOpen(false)
    setMessage(editingSpell ? `Updated ${draft.spellName}` : `Added ${draft.spellName}`)
  }

  const deleteEditorSpell = (spell: Spell) => {
    if (!window.confirm(`Delete ${spell.spellName} from storage?`)) return
    deleteSpell(spell.id)
    setMessage(`Deleted ${spell.spellName}`)
  }

  return (
    <main>
      <header className="app-header">
        <div><h1>D&D 2024 Spell Cards</h1><p>Printable spell cards from your spreadsheet</p></div>
        <div className="header-actions">
          <label className="button secondary"><input type="file" accept=".xlsx,.xls,.csv" onChange={(e) => void importFile(e.target.files?.[0])} />Import spreadsheet</label>
          <button className="button secondary" onClick={exportCurrentSpellset}>Export spellset</button>
        </div>
      </header>

      {message && <div className="status" role="status">{message}<button onClick={() => setMessage('')} aria-label="Dismiss">×</button></div>}

      <div className="workspace">
        <aside>
          <nav className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm" aria-label="Pages">
            {([
              ['cards', 'Cards'],
              ['manage', 'Manage spells'],
              ['preview', 'Print preview'],
            ] as const).map(([item, label]) => (
              <button
                type="button"
                key={item}
                aria-current={page === item ? 'page' : undefined}
                className={`rounded-lg px-4 py-2 text-left text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-200 ${page === item ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
                onClick={() => setPage(item)}
              >
                {label}
              </button>
            ))}
          </nav>
          <CharacterManager character={character} setCharacter={setCharacter} />
          <section className="storage-note"><strong>Local storage enabled</strong><p>Character settings and spell selections restore automatically.</p></section>
        </aside>
        <div className="content">
          {page === 'cards' && (
            <>
              <SpellFilters
                filters={filters}
                setFilters={setFilters}
                schools={schools}
                damageTypes={damageTypes}
                characterLevel={character.level}
              />
              <section className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm" aria-label="Card view actions">
                <span className="text-sm font-semibold text-slate-600">Cards ({filteredSpells.length})</span>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={favoritesFirst}
                    onClick={() => setFavoritesFirst(!favoritesFirst)}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-200 ${favoritesFirst ? 'bg-amber-100 text-amber-900' : 'text-slate-600 hover:bg-slate-100'}`}
                  >
                    Favorites first
                  </button>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={preparedFirst}
                    onClick={() => setPreparedFirst(!preparedFirst)}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-200 ${preparedFirst ? 'bg-emerald-100 text-emerald-900' : 'text-slate-600 hover:bg-slate-100'}`}
                  >
                    Prepared first
                  </button>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                    <span>Sort by</span>
                    <select
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                      value={sortBy}
                      onChange={(event) => setSortBy(event.target.value as typeof sortBy)}
                    >
                      <option value="alphabetical">Alphabetical</option>
                      <option value="manual">Print order</option>
                      <option value="type">Type (spell level)</option>
                    </select>
                  </label>
                </div>
              </section>
              <SpellGrid
                spells={filteredSpells}
                updateSpell={updateSpell}
                moveSpell={moveSpell}
                showMoveControls={sortBy === 'manual'}
                favoritesFirst={favoritesFirst}
                preparedFirst={preparedFirst}
              />
            </>
          )}
          {page === 'manage' && (
            <section>
              <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="m-0 text-xl font-bold text-slate-900">Manage spellset</h2>
                <p className="mb-0 mt-2 text-sm text-slate-600">Check the spells that should be included in the current spellset.</p>
              </div>
              <SpellTable
                spells={spells}
                updateSpell={updateSpell}
                onAdd={openAddSpell}
                onEdit={openEditSpell}
                onDelete={deleteEditorSpell}
              />
            </section>
          )}
          {page === 'preview' && (
            <PrintPreview
              spells={preparedSpells}
              rows={previewRows}
              columns={previewColumns}
              cardFontSize={previewFontSize}
              showPageReference={previewShowPageReference}
              setRows={setPreviewRows}
              setColumns={setPreviewColumns}
              setCardFontSize={setPreviewFontSize}
              setShowPageReference={setPreviewShowPageReference}
              onPrint={() => window.print()}
            />
          )}
        </div>
      </div>
      <SpellEditor
        key={`${editorOpen}-${editingSpell?.id ?? 'new'}`}
        open={editorOpen}
        spell={editingSpell}
        onSave={saveEditorSpell}
        onCancel={() => setEditorOpen(false)}
      />
    </main>
  )
}

export default App
