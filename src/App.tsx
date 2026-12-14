import { useMemo, useState } from 'react'
import './App.css'
import { CharacterManager } from './components/CharacterManager'
import { PrintPreview } from './components/PrintPreview'
import { SpellFilters } from './components/SpellFilters'
import { SpellGrid } from './components/SpellGrid'
import { SpellTable } from './components/SpellTable'
import { useSpells } from './hooks/useSpells'
import { downloadTemplate, parseSpellFile } from './services/excelImport'
import { generateSpellPdf } from './services/pdfGenerator'

function App() {
  const { spells, filteredSpells, character, filters, setCharacter, setFilters, updateSpell, replaceSpells } = useSpells()
  const [tab, setTab] = useState<'cards' | 'table' | 'preview'>('cards')
  const [message, setMessage] = useState('')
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

  return (
    <main>
      <header className="app-header">
        <div><h1>D&D 2024 Spell Cards</h1><p>Printable spell cards from your spreadsheet</p></div>
        <div className="header-actions">
          <label className="button secondary"><input type="file" accept=".xlsx,.xls,.csv" onChange={(e) => void importFile(e.target.files?.[0])} />Import spreadsheet</label>
          <button className="button secondary" onClick={downloadTemplate}>Download template</button>
          <button className="button primary" onClick={() => void generateSpellPdf(filteredSpells)}>Generate PDF</button>
        </div>
      </header>

      {message && <div className="status" role="status">{message}<button onClick={() => setMessage('')} aria-label="Dismiss">×</button></div>}

      <div className="workspace">
        <aside>
          <CharacterManager character={character} setCharacter={setCharacter} />
          <section className="storage-note"><strong>Local storage enabled</strong><p>Character settings and spell selections restore automatically.</p></section>
        </aside>
        <div className="content">
          <SpellFilters filters={filters} setFilters={setFilters} schools={schools} damageTypes={damageTypes} />
          <nav className="tabs" aria-label="Views">
            <button className={tab === 'cards' ? 'active' : ''} onClick={() => setTab('cards')}>Cards ({filteredSpells.length})</button>
            <button className={tab === 'table' ? 'active' : ''} onClick={() => setTab('table')}>Manage spells</button>
            <button className={tab === 'preview' ? 'active' : ''} onClick={() => setTab('preview')}>Print preview</button>
          </nav>
          {tab === 'cards' && <SpellGrid spells={filteredSpells} />}
          {tab === 'table' && <SpellTable spells={filteredSpells} updateSpell={updateSpell} />}
          {tab === 'preview' && <PrintPreview spells={filteredSpells} />}
        </div>
      </div>
    </main>
  )
}

export default App
