import { dndClasses } from '../constants/dndClasses'
import type { CharacterSettings } from '../models/Spell'

interface CharacterManagerProps {
  character: CharacterSettings
  setCharacter: (character: CharacterSettings) => void
}

export function CharacterManager({ character, setCharacter }: CharacterManagerProps) {
  const update = (key: keyof CharacterSettings, value: string | number) =>
    setCharacter({ ...character, [key]: value })

  return (
    <section className="character-panel">
      <h2>Character</h2>
      <label><span>Name</span><input value={character.name} onChange={(e) => update('name', e.target.value)} placeholder="Character name" /></label>
      <label>
        <span>Class</span>
        <select value={character.className} onChange={(e) => update('className', e.target.value)}>
          {dndClasses.map((className) => (
            <option key={className} value={className}>{className}</option>
          ))}
        </select>
      </label>
      <label><span>Level</span><input type="number" min="1" max="20" value={character.level} onChange={(e) => update('level', Math.max(1, Number(e.target.value) || 1))} /></label>
    </section>
  )
}

