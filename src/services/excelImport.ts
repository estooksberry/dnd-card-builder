import * as XLSX from 'xlsx'
import { dndClasses } from '../constants/dndClasses'
import type { Spell, SpellType } from '../models/Spell'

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
] as const

const booleanValue = (value: unknown) =>
  value === true || value === 'TRUE' || value === 'true' || value === 1

const textValue = (value: unknown) => (value == null ? '' : String(value))

const normalizePageReference = (value: unknown): string => {
  const page = textValue(value).trim()
  if (!page) return ''
  if (!/^\d+$/.test(page)) {
    throw new Error(`Invalid PHB ## value "${page}". Expected a page number.`)
  }
  return page
}

const normalizeClasses = (value: unknown): string[] => {
  const classes = textValue(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
  const invalid = classes.filter(
    (item) => !(dndClasses as readonly string[]).includes(item),
  )
  if (invalid.length) {
    throw new Error(`Invalid D&D class: ${invalid.join(', ')}`)
  }
  return [...new Set(classes)]
}

const normalizeType = (value: unknown): SpellType => {
  const type = textValue(value).toLowerCase()
  if (type === 'cantrip') return 'Cantrip'
  if (type === 'spell') return 'Spell'
  throw new Error(`Invalid SpellType "${textValue(value)}". Expected Spell or Cantrip.`)
}

const normalizeLevel = (value: unknown, type: SpellType): number => {
  const level = Number(value)
  const maximum = type === 'Cantrip' ? 20 : 9
  if (!Number.isInteger(level) || level < 1 || level > maximum) {
    throw new Error(
      `Invalid SpellLevel "${textValue(value)}" for ${type}. Expected 1-${maximum}.`,
    )
  }
  return level
}

const toSpell = (row: Record<string, unknown>, index: number): Spell => {
  const spellType = normalizeType(row.SpellType)
  return {
    id: `${textValue(row.SpellName)}-${index}`,
    manualOrder: Number(row.ManualOrder) || index + 1,
    prepared: booleanValue(row.Prepared),
    inSpellset: true,
    favorite: booleanValue(row.Favorite),
    spellName: textValue(row.SpellName),
    spellType,
    spellLevel: normalizeLevel(row.SpellLevel, spellType),
    classes: normalizeClasses(row.Class),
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
    phbPage: normalizePageReference(row['PHB ##']),
  }
}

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

export const exportSpellset = (spells: Spell[]) => {
  const included = spells.filter((spell) => spell.inSpellset)
  if (!included.length) {
    throw new Error('The current spellset does not contain any spells.')
  }

  const workbook = XLSX.utils.book_new()
  const rows = included.map((spell) => ({
    ManualOrder: spell.manualOrder,
    Prepared: spell.prepared,
    Favorite: spell.favorite,
    SpellName: spell.spellName,
    SpellType: spell.spellType,
    SpellLevel: spell.spellLevel,
    Class: spell.classes.join(', '),
    School: spell.school,
    CastingTime: spell.castingTime,
    Range: spell.range,
    Components: spell.components,
    MaterialComponent: spell.materialComponent,
    Duration: spell.duration,
    Concentration: spell.concentration,
    Ritual: spell.ritual,
    AttackType: spell.attackType,
    SaveType: spell.saveType,
    Damage: spell.damage,
    DamageType: spell.damageType,
    HigherLevelScaling: spell.higherLevelScaling,
    Description: spell.description,
    Notes: spell.notes,
    'PHB ##': spell.phbPage,
  }))
  const sheet = XLSX.utils.json_to_sheet(rows, {
    header: [...columns],
  })
  XLSX.utils.book_append_sheet(workbook, sheet, 'Spells')
  XLSX.writeFile(workbook, 'caster_spell_database.xlsx')
}

