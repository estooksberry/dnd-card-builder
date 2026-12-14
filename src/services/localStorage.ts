import type { CharacterSettings, Spell } from '../models/Spell'

const SPELLS_KEY = 'dnd-card-builder.spells'
const CHARACTER_KEY = 'dnd-card-builder.character'

export const loadSpells = (): Spell[] => {
  try {
    const value = localStorage.getItem(SPELLS_KEY)
    return value ? (JSON.parse(value) as Spell[]) : []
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

