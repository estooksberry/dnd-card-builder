export type SpellType = 'Spell' | 'Cantrip'
export type SortOption = 'alphabetical' | 'manual' | 'type'
export type SpellDraft = Omit<Spell, 'id' | 'manualOrder'>

export interface Spell {
  id: string
  manualOrder: number
  prepared: boolean
  inSpellset: boolean
  classes: string[]
  favorite: boolean
  spellName: string
  spellType: SpellType
  spellLevel: number
  school: string
  castingTime: string
  range: string
  components: string
  materialComponent: string
  duration: string
  concentration: boolean
  ritual: boolean
  attackType: string
  saveType: string
  damage: string
  damageType: string
  higherLevelScaling: string
  description: string
  notes: string
  phbPage: string
}

export interface CharacterSettings {
  name: string
  className: string
  level: number
}

export interface SpellFilters {
  search: string
  prepared: boolean
  favorite: boolean
  level: string[]
  school: string[]
  concentration: 'all' | 'yes' | 'no'
  damageType: string[]
  showAboveLevel: boolean
}

export const defaultFilters: SpellFilters = {
  search: '',
  prepared: false,
  favorite: false,
  level: [],
  school: [],
  concentration: 'all',
  damageType: [],
  showAboveLevel: false,
}

