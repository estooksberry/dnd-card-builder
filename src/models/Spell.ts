export type SpellLevel = 'Cantrip' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'

export interface Spell {
  id: string
  manualOrder: number
  prepared: boolean
  characterKnown: boolean
  favorite: boolean
  spellName: string
  spellLevel: SpellLevel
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
  source: string
}

export interface CharacterSettings {
  name: string
  className: string
  level: number
}

export interface SpellFilters {
  search: string
  prepared: 'all' | 'yes' | 'no'
  known: 'all' | 'yes' | 'no'
  favorite: 'all' | 'yes' | 'no'
  level: string
  school: string
  concentration: 'all' | 'yes' | 'no'
  damageType: string
}

export const defaultFilters: SpellFilters = {
  search: '',
  prepared: 'all',
  known: 'all',
  favorite: 'all',
  level: 'all',
  school: 'all',
  concentration: 'all',
  damageType: 'all',
}

