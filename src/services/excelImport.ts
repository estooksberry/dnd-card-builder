import * as XLSX from 'xlsx'
import type { Spell, SpellLevel } from '../models/Spell'

const columns = [
  'ManualOrder',
  'Prepared',
  'CharacterKnown',
  'Favorite',
  'SpellName',
  'SpellLevel',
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
  'Source',
] as const

const booleanValue = (value: unknown) =>
  value === true || value === 'TRUE' || value === 'true' || value === 1

const textValue = (value: unknown) => (value == null ? '' : String(value))

const normalizeLevel = (value: unknown): SpellLevel => {
  const level = textValue(value)
  if (level === 'Cantrip') return level
  return ['1', '2', '3', '4', '5', '6', '7', '8', '9'].includes(level)
    ? (level as SpellLevel)
    : 'Cantrip'
}

const toSpell = (row: Record<string, unknown>, index: number): Spell => ({
  id: `${textValue(row.SpellName)}-${index}`,
  manualOrder: Number(row.ManualOrder) || index + 1,
  prepared: booleanValue(row.Prepared),
  characterKnown: booleanValue(row.CharacterKnown),
  favorite: booleanValue(row.Favorite),
  spellName: textValue(row.SpellName),
  spellLevel: normalizeLevel(row.SpellLevel),
  school: textValue(row.School),
  castingTime: textValue(row.CastingTime),
  range: textValue(row.Range),
  components: textValue(row.Components),
  materialComponent: textValue(row.MaterialComponent),
  duration: textValue(row.Duration),
  concentration: booleanValue(row.Concentration),
  ritual: booleanValue(row.Ritual),
  attackType: textValue(row.AttackType),
  saveType: textValue(row.SaveType),
  damage: textValue(row.Damage),
  damageType: textValue(row.DamageType),
  higherLevelScaling: textValue(row.HigherLevelScaling),
  description: textValue(row.Description),
  notes: textValue(row.Notes),
  source: textValue(row.Source),
})

export const parseSpellFile = async (file: File): Promise<Spell[]> => {
  const buffer = await file.arrayBuffer()
  const workbook = XLSX.read(buffer, { type: 'array' })
  const sheet = workbook.Sheets.Spells
  if (!sheet) throw new Error('The workbook must contain a worksheet named "Spells".')
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, {
    defval: '',
  })
  if (!rows.length) throw new Error('The Spells worksheet does not contain any rows.')
  const missing = columns.filter(
    (column) => !rows.some((row) => Object.hasOwn(row, column)),
  )
  if (missing.length) {
    throw new Error(`Missing required columns: ${missing.join(', ')}`)
  }
  return rows
    .filter((row) => textValue(row.SpellName).trim())
    .map(toSpell)
}

export const downloadTemplate = () => {
  const workbook = XLSX.utils.book_new()
  const sheet = XLSX.utils.json_to_sheet([], {
    header: [...columns],
  })
  XLSX.utils.book_append_sheet(workbook, sheet, 'Spells')
  XLSX.writeFile(workbook, 'Sorcerer_Spell_Database.xlsx')
}

