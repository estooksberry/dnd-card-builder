import { useEffect, useMemo, useState } from 'react'
import type { CharacterSettings, Spell, SpellFilters } from '../models/Spell'
import { defaultFilters } from '../models/Spell'
import { loadCharacter, loadSpells, saveCharacter, saveSpells } from '../services/localStorage'

const sampleSpells: Spell[] = [
  {
    id: 'fire-bolt', manualOrder: 1, prepared: true, characterKnown: true,
    favorite: true, spellName: 'Fire Bolt', spellLevel: 'Cantrip',
    school: 'Evocation', castingTime: '1 action', range: '120 feet',
    components: 'V, S', materialComponent: '', duration: 'Instantaneous',
    concentration: false, ritual: false, attackType: 'Ranged spell attack',
    saveType: '', damage: '2d10', damageType: 'Fire',
    higherLevelScaling: 'Damage increases at 5th, 11th, and 17th level.',
    description: 'You hurl a mote of fire at a creature or object within range.',
    notes: '', source: 'SRD 5.2',
  },
  {
    id: 'mage-armour', manualOrder: 2, prepared: true, characterKnown: true,
    favorite: false, spellName: 'Mage Armor', spellLevel: '1',
    school: 'Abjuration', castingTime: '1 action', range: 'Touch',
    components: 'V, S, M', materialComponent: 'A piece of cured leather',
    duration: '8 hours', concentration: false, ritual: false,
    attackType: '', saveType: '', damage: '', damageType: '',
    higherLevelScaling: '',
    description: 'You touch a willing creature who is not wearing armor. Its base AC becomes 13 + its Dexterity modifier.',
    notes: '', source: 'SRD 5.2',
  },
  {
    id: 'magic-missile', manualOrder: 3, prepared: false, characterKnown: true,
    favorite: true, spellName: 'Magic Missile', spellLevel: '1',
    school: 'Evocation', castingTime: '1 action', range: '120 feet',
    components: 'V, S', materialComponent: '', duration: 'Instantaneous',
    concentration: false, ritual: false, attackType: '',
    saveType: '', damage: '3 x 1d4 + 1', damageType: 'Force',
    higherLevelScaling: 'One additional dart for each spell slot level above 1st.',
    description: 'You create three glowing darts of magical force. Each dart hits a creature of your choice.',
    notes: '', source: 'SRD 5.2',
  },
]

export function useSpells() {
  const [spells, setSpells] = useState<Spell[]>(() => {
    const stored = loadSpells()
    return stored.length ? stored : sampleSpells
  })
  const [character, setCharacter] = useState<CharacterSettings>(loadCharacter)
  const [filters, setFilters] = useState<SpellFilters>(defaultFilters)

  useEffect(() => saveSpells(spells), [spells])
  useEffect(() => saveCharacter(character), [character])

  const updateSpell = (id: string, patch: Partial<Spell>) => {
    setSpells((current) =>
      current.map((spell) => (spell.id === id ? { ...spell, ...patch } : spell)),
    )
  }

  const replaceSpells = (next: Spell[]) => setSpells(next)

  const filteredSpells = useMemo(() => {
    const query = filters.search.trim().toLowerCase()
    return spells
      .filter((spell) => {
        const searchable = `${spell.spellName} ${spell.school} ${spell.damageType}`.toLowerCase()
        if (query && !searchable.includes(query)) return false
        if (filters.prepared !== 'all' && spell.prepared !== (filters.prepared === 'yes')) return false
        if (filters.known !== 'all' && spell.characterKnown !== (filters.known === 'yes')) return false
        if (filters.favorite !== 'all' && spell.favorite !== (filters.favorite === 'yes')) return false
        if (filters.level !== 'all' && spell.spellLevel !== filters.level) return false
        if (filters.school !== 'all' && spell.school !== filters.school) return false
        if (filters.concentration !== 'all' && spell.concentration !== (filters.concentration === 'yes')) return false
        if (filters.damageType !== 'all' && spell.damageType !== filters.damageType) return false
        return true
      })
      .sort((a, b) =>
        Number(b.prepared) - Number(a.prepared) ||
        a.manualOrder - b.manualOrder ||
        (a.spellLevel === 'Cantrip' ? -1 : Number(a.spellLevel)) -
          (b.spellLevel === 'Cantrip' ? -1 : Number(b.spellLevel)) ||
        a.spellName.localeCompare(b.spellName),
      )
  }, [filters, spells])

  return {
    spells,
    filteredSpells,
    character,
    filters,
    setCharacter,
    setFilters,
    updateSpell,
    replaceSpells,
  }
}

