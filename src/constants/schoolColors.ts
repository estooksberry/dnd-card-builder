export const schoolColors: Record<string, string> = {
  Abjuration: '#1976D2',
  Conjuration: '#7B1FA2',
  Divination: '#F9A825',
  Enchantment: '#EC407A',
  Evocation: '#D32F2F',
  Illusion: '#3949AB',
  Necromancy: '#616161',
  Transmutation: '#388E3C',
}

export const getSchoolColor = (school: string) =>
  schoolColors[school] ?? '#455A64'

