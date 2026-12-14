export const damageTypeIcons: Record<string, string> = {
  Fire: '🔥',
  Cold: '❄',
  Lightning: '⚡',
  Thunder: '♬',
  Acid: '◉',
  Poison: '☠',
  Radiant: '✦',
  Necrotic: '◆',
  Psychic: '◌',
  Force: '✹',
}

export const getDamageIcon = (damageType: string) =>
  damageTypeIcons[damageType] ?? '•'

