import { useEffect, useMemo, useState } from 'react'
import type {
  CharacterSettings,
  SortOption,
  Spell,
  SpellDraft,
  SpellFilters,
} from '../models/Spell'
import { defaultFilters } from '../models/Spell'
import { loadCharacter, loadSpells, saveCharacter, saveSpells } from '../services/localStorage'

const sampleSpells: Spell[] = [
  {
    id: 'fire-bolt', manualOrder: 1, prepared: true, inSpellset: true, classes: ['Sorcerer'],
    favorite: true, spellName: 'Fire Bolt', spellType: 'Cantrip', spellLevel: 1,
    school: 'Evocation', castingTime: '1 action', range: '120 feet',
    components: 'V, S', materialComponent: '', duration: 'Instantaneous',
    concentration: false, ritual: false, attackType: 'Ranged spell attack',
    saveType: '', damage: '2d10', damageType: 'Fire',
    higherLevelScaling: 'Damage increases at 5th, 11th, and 17th level.',
    description: 'You hurl a mote of fire at a creature or object within range.',
    notes: '', phbPage: '',
  },
  {
    id: 'mage-armour', manualOrder: 2, prepared: true, inSpellset: true, classes: ['Sorcerer'],
    favorite: false, spellName: 'Mage Armor', spellType: 'Spell', spellLevel: 1,
    school: 'Abjuration', castingTime: '1 action', range: 'Touch',
    components: 'V, S, M', materialComponent: 'A piece of cured leather',
    duration: '8 hours', concentration: false, ritual: false,
    attackType: '', saveType: '', damage: '', damageType: '',
    higherLevelScaling: '',
    description: 'You touch a willing creature who is not wearing armor. Its base AC becomes 13 + its Dexterity modifier.',
    notes: '', phbPage: '',
  },
  {
    id: 'magic-missile', manualOrder: 3, prepared: false, inSpellset: true, classes: ['Sorcerer'],
    favorite: true, spellName: 'Magic Missile', spellType: 'Spell', spellLevel: 1,
    school: 'Evocation', castingTime: '1 action', range: '120 feet',
    components: 'V, S', materialComponent: '', duration: 'Instantaneous',
    concentration: false, ritual: false, attackType: '',
    saveType: '', damage: '3 x 1d4 + 1', damageType: 'Force',
    higherLevelScaling: 'One additional dart for each spell slot level above 1st.',
    description: 'You create three glowing darts of magical force. Each dart hits a creature of your choice.',
    notes: '', phbPage: '',
  },
]

export function useSpells() {
  const [spells, setSpells] = useState<Spell[]>(() => {
    const stored = loadSpells()
    return stored.length ? stored : sampleSpells
  })
  const [character, setCharacter] = useState<CharacterSettings>(loadCharacter)
  const [filters, setFilters] = useState<SpellFilters>(defaultFilters)
  const [sortBy, setSortBy] = useState<SortOption>('manual')
  const [favoritesFirst, setFavoritesFirst] = useState(false)
  const [preparedFirst, setPreparedFirst] = useState(false)

  useEffect(() => saveSpells(spells), [spells])
  useEffect(() => saveCharacter(character), [character])

  const updateSpell = (id: string, patch: Partial<Spell>) => {
    setSpells((current) =>
      current.map((spell) => (spell.id === id ? { ...spell, ...patch } : spell)),
    )
  }

  const saveSpell = (draft: SpellDraft, id?: string) => {
    setSpells((current) => {
      if (id) {
        return current.map((spell) =>
          spell.id === id ? { ...spell, ...draft } : spell,
        )
      }

      const nextOrder = current.reduce(
        (maximum, spell) => Math.max(maximum, spell.manualOrder),
        0,
      ) + 1
      const newSpell: Spell = {
        ...draft,
        id: `spell-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        manualOrder: nextOrder,
      }
      return [...current, newSpell]
    })
  }

  const deleteSpell = (id: string) => {
    setSpells((current) => current.filter((spell) => spell.id !== id))
  }

  const replaceSpells = (next: Spell[]) =>
    setSpells(next.map((spell) => ({ ...spell, inSpellset: true })))

  const filteredSpells = useMemo(() => {
    const query = filters.search.trim().toLowerCase()
    return spells
      .filter((spell) => {
        if (!spell.inSpellset) return false
        const searchable = `${spell.spellName} ${spell.school} ${spell.damageType}`.toLowerCase()
        if (query && !searchable.includes(query)) return false
        if (filters.favorite) {
          if (!spell.favorite) return false
        } else if (filters.prepared && !spell.prepared) {
          return false
        }
        if (!spell.classes.includes(character.className)) return false
        if (
          !filters.showAboveLevel &&
          spell.spellLevel > character.level
        ) return false
        if (filters.level.length && !filters.level.includes(String(spell.spellLevel))) return false
        if (filters.school.length && !filters.school.includes(spell.school)) return false
        if (filters.concentration !== 'all' && spell.concentration !== (filters.concentration === 'yes')) return false
        if (filters.damageType.length) {
          const spellDamageTypes = spell.damageType.split(',').map((type) => type.trim())
          if (!filters.damageType.some((type) => spellDamageTypes.includes(type))) return false
        }
        return true
      })
      .sort((a, b) => {
        if (favoritesFirst && a.favorite !== b.favorite) {
          return a.favorite ? -1 : 1
        }
        if (preparedFirst && a.prepared !== b.prepared) {
          return a.prepared ? -1 : 1
        }

        if (sortBy === 'alphabetical') {
          return (
            a.spellName.localeCompare(b.spellName) ||
            a.manualOrder - b.manualOrder ||
            a.spellLevel - b.spellLevel
          )
        }

        if (sortBy === 'type') {
          return (
            a.spellLevel - b.spellLevel ||
            a.manualOrder - b.manualOrder ||
            a.spellName.localeCompare(b.spellName)
          )
        }

        return (
          a.manualOrder - b.manualOrder ||
          a.spellLevel - b.spellLevel ||
          a.spellName.localeCompare(b.spellName)
        )
      })
  }, [
    character.className,
    character.level,
    favoritesFirst,
    filters,
    preparedFirst,
    sortBy,
    spells,
  ])

  const moveSpell = (id: string, direction: -1 | 1) => {
    const currentIndex = filteredSpells.findIndex((spell) => spell.id === id)
    if (currentIndex < 0) return

    const source = filteredSpells[currentIndex]
    let targetIndex = currentIndex + direction
    while (
      targetIndex >= 0 &&
      targetIndex < filteredSpells.length &&
      (
        (favoritesFirst &&
          filteredSpells[targetIndex].favorite !== source.favorite) ||
        (preparedFirst &&
          filteredSpells[targetIndex].prepared !== source.prepared)
      )
    ) {
      targetIndex += direction
    }
    if (targetIndex < 0 || targetIndex >= filteredSpells.length) return

    const target = filteredSpells[targetIndex]
    setSpells((current) =>
      current.map((spell) => {
        if (spell.id === source.id) return { ...spell, manualOrder: target.manualOrder }
        if (spell.id === target.id) return { ...spell, manualOrder: source.manualOrder }
        return spell
      }),
    )
  }

  return {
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
  }
}

