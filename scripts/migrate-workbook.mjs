import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const XLSX = require('xlsx')

const workbookPath = 'caster_spell_database.xlsx'
const outputPath = 'caster_spell_database.xlsx'
const workbook = XLSX.readFile(workbookPath)
const sheet = workbook.Sheets.Spells

if (!sheet) {
  throw new Error('The workbook must contain a worksheet named "Spells".')
}

const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' })
const migratedRows = rows.map((row) => {
  const {
    CharacterKnown: _characterKnown,
    Source: source,
    ...spell
  } = row
  const legacyLevel = String(row.SpellLevel)
  const isCantrip = legacyLevel === 'Cantrip'
  const sourceValue = String(source ?? '').trim()
  const pageMatch = sourceValue.match(
    /^(?:PHB\s*)?(?:p(?:age)?\.?)?\s*(\d+)$/i,
  )
  return {
    ...spell,
    'PHB ##': pageMatch ? pageMatch[1] : '',
    Class: row.Class || 'Sorcerer',
    SpellType: row.SpellType || (isCantrip ? 'Cantrip' : 'Spell'),
    SpellLevel: row.SpellType
      ? Number(row.SpellLevel)
      : isCantrip
        ? 1
        : Number(row.SpellLevel),
  }
})

const columns = [
  'ManualOrder',
  'Prepared',
  'Favorite',
  'SpellName',
  'SpellType',
  'SpellLevel',
  'Class',
  'School',
  'CastingTime',
  'Range',
  'Components',
  'MaterialComponent',
  'Duration',
  'Concentration',
  'Ritual',
  'AttackType',
  'SaveType',
  'Damage',
  'DamageType',
  'HigherLevelScaling',
  'Description',
  'Notes',
  'PHB ##',
]

const migratedSheet = XLSX.utils.json_to_sheet(migratedRows, { header: columns })
migratedSheet['!cols'] = columns.map((column) => ({
  wch: Math.max(column.length + 2, 18),
}))
workbook.Sheets.Spells = migratedSheet
XLSX.writeFile(workbook, outputPath)

