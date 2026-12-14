import type { SpellFilters as FilterState } from '../models/Spell'

interface SpellFiltersProps {
  filters: FilterState
  setFilters: (filters: FilterState) => void
  schools: string[]
  damageTypes: string[]
}

export function SpellFilters({ filters, setFilters, schools, damageTypes }: SpellFiltersProps) {
  const update = (key: keyof FilterState, value: string) =>
    setFilters({ ...filters, [key]: value })

  return (
    <section className="filter-panel" aria-label="Spell filters">
      <label className="search-field">
        <span>Search</span>
        <input
          type="search"
          placeholder="Name, school, or damage"
          value={filters.search}
          onChange={(event) => update('search', event.target.value)}
        />
      </label>
      <label><span>Prepared</span><select value={filters.prepared} onChange={(e) => update('prepared', e.target.value)}><option value="all">All</option><option value="yes">Yes</option><option value="no">No</option></select></label>
      <label><span>Known</span><select value={filters.known} onChange={(e) => update('known', e.target.value)}><option value="all">All</option><option value="yes">Yes</option><option value="no">No</option></select></label>
      <label><span>Favorite</span><select value={filters.favorite} onChange={(e) => update('favorite', e.target.value)}><option value="all">All</option><option value="yes">Yes</option><option value="no">No</option></select></label>
      <label><span>Level</span><select value={filters.level} onChange={(e) => update('level', e.target.value)}><option value="all">All</option><option>Cantrip</option>{Array.from({ length: 9 }, (_, i) => <option key={i}>{i + 1}</option>)}</select></label>
      <label><span>School</span><select value={filters.school} onChange={(e) => update('school', e.target.value)}><option value="all">All</option>{schools.map((school) => <option key={school}>{school}</option>)}</select></label>
      <label><span>Concentration</span><select value={filters.concentration} onChange={(e) => update('concentration', e.target.value)}><option value="all">All</option><option value="yes">Yes</option><option value="no">No</option></select></label>
      <label><span>Damage type</span><select value={filters.damageType} onChange={(e) => update('damageType', e.target.value)}><option value="all">All</option>{damageTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
    </section>
  )
}

