import type { CharacterSettings, Spell } from '../models/Spell'
import { formatPageReference } from '../constants/pageReference'

const SPELLS_KEY = 'dnd-card-builder.spells'
const CHARACTER_KEY = 'dnd-card-builder.character'

export const loadSpells = (): Spell[] => {
  try {
    const value = localStorage.getItem(SPELLS_KEY)
    if (!value) return []
    return (JSON.parse(value) as Array<Partial<Spell> & Record<string, unknown>>).map((spell) => {
      const legacyLevel = String(spell.spellLevel)
      const spellType = spell.spellType ??
        (legacyLevel === 'Cantrip' ? 'Cantrip' : 'Spell')
      const classes = Array.isArray(spell.classes)
        ? spell.classes as string[]
        : ['Sorcerer']
      const inSpellset = typeof spell.inSpellset === 'boolean'
        ? spell.inSpellset
        : true
      const legacySource = String(
        (spell as Record<string, unknown>).source ?? '',
      )
      const phbPage = typeof spell.phbPage === 'string'
        ? spell.phbPage
        : formatPageReference(legacySource).replace('PHB p. ', '')
      const { source: _source, ...rest } = spell as Spell & {
        source?: string
      }
      return {
        ...rest,
        spellType,
        classes,
        inSpellset,
        phbPage,
        spellLevel: legacyLevel === 'Cantrip'
          ? 1
          : Number(spell.spellLevel) || 1,
      } as Spell
    })
  } catch {
    return []
  }
}

export const saveSpells = (spells: Spell[]) => {
  localStorage.setItem(SPELLS_KEY, JSON.stringify(spells))
}

export const loadCharacter = (): CharacterSettings => {
  try {
    const value = localStorage.getItem(CHARACTER_KEY)
    if (value) return JSON.parse(value) as CharacterSettings
  } catch {
    // Fall through to the default character settings.
  }
  return { name: '', className: 'Sorcerer', level: 1 }
}

export const saveCharacter = (character: CharacterSettings) => {
  localStorage.setItem(CHARACTER_KEY, JSON.stringify(character))
}

