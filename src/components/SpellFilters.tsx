import type { SpellFilters as FilterState } from '../models/Spell'

interface SpellFiltersProps {
  filters: FilterState
  setFilters: (filters: FilterState) => void
  schools: string[]
  damageTypes: string[]
  characterLevel: number
}

interface MultiSelectProps {
  label: string
  options: string[]
  selected: string[]
  onChange: (selected: string[]) => void
}

function MultiSelect({ label, options, selected, onChange }: MultiSelectProps) {
  const toggle = (option: string) => {
    onChange(
      selected.includes(option)
        ? selected.filter((item) => item !== option)
        : [...selected, option],
    )
  }

  return (
    <details className="group relative min-w-0">
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition hover:border-slate-300 hover:shadow-md group-open:border-indigo-500">
        <span className="text-sm font-semibold text-slate-700">{label}</span>
        <strong className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
          {selected.length ? `${selected.length} selected` : 'All'}
        </strong>
      </summary>
      <div className="absolute z-30 mt-2 max-h-72 w-full min-w-48 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
        <button
          type="button"
          className="mb-1 w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          onClick={() => onChange([])}
        >
          All {label.toLowerCase()}
        </button>
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-indigo-50"
          >
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              checked={selected.includes(option)}
              onChange={() => toggle(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </details>
  )
}

export function SpellFilters({
  filters,
  setFilters,
  schools,
  damageTypes,
  characterLevel,
}: SpellFiltersProps) {
  const update = <K extends keyof FilterState>(key: K, value: FilterState[K]) =>
    setFilters({ ...filters, [key]: value })

  const cycleConcentration = () => {
    const key = 'concentration'
    const next = filters[key] === 'all' ? 'yes' : filters[key] === 'yes' ? 'no' : 'all'
    update(key, next)
  }

  const booleanLabel = (value: 'all' | 'yes' | 'no') =>
    value === 'all' ? 'Any' : value === 'yes' ? 'Yes' : 'No'

  const toggleState = (value: 'all' | 'yes' | 'no') => {
    if (value === 'yes') return { track: 'bg-emerald-500', knob: 'translate-x-6' }
    if (value === 'no') return { track: 'bg-rose-500', knob: 'translate-x-0' }
    return { track: 'bg-slate-400', knob: 'translate-x-3' }
  }

  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
      aria-label="Spell filters"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <label className="flex min-h-16 flex-col justify-center gap-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Search</span>
          <input
            type="search"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            placeholder="Name, school, or damage"
            value={filters.search}
            onChange={(event) => update('search', event.target.value)}
          />
        </label>
        <button
          type="button"
          className="flex min-h-16 items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm transition hover:border-slate-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-200 sm:min-w-64"
          onClick={() => update('showAboveLevel', !filters.showAboveLevel)}
          aria-label={`Show spells above character level ${characterLevel}`}
          role="switch"
          aria-checked={filters.showAboveLevel}
        >
          <span>
            <span className="block text-sm font-semibold text-slate-700">Show above level</span>
            <strong className="block text-xs font-semibold text-slate-500">
              Character level {characterLevel}
            </strong>
          </span>
          <span
            aria-hidden="true"
            className={`relative h-6 w-12 shrink-0 rounded-full p-1 transition-colors ${filters.showAboveLevel ? 'bg-indigo-600' : 'bg-slate-400'}`}
          >
            <span
              className={`block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${filters.showAboveLevel ? 'translate-x-6' : 'translate-x-0'}`}
            />
          </span>
        </button>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {([
          ['prepared', 'Prepared', filters.prepared, 'Prepared only'],
          ['favorite', 'Favorite', filters.favorite, 'Favorites only'],
        ] as const).map(([key, label, enabled, enabledLabel]) => (
          <button
            type="button"
            key={key}
            className="flex min-h-16 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm transition hover:border-slate-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
            onClick={() => update(key, !enabled)}
            aria-label={`${label}: ${enabled ? enabledLabel : 'All cards'}`}
            role="switch"
            aria-checked={enabled}
          >
            <span>
              <span className="block text-sm font-semibold text-slate-700">{label}</span>
              <strong className="block text-xs font-semibold text-slate-500">
                {enabled ? enabledLabel : 'All cards'}
              </strong>
            </span>
            <span
              aria-hidden="true"
              className={`relative h-6 w-12 shrink-0 rounded-full p-1 transition-colors ${enabled ? 'bg-emerald-500' : 'bg-slate-400'}`}
            >
              <span
                className={`block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${enabled ? 'translate-x-6' : 'translate-x-0'}`}
              />
            </span>
          </button>
        ))}
        <button
          type="button"
          className="flex min-h-16 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm transition hover:border-slate-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
          onClick={cycleConcentration}
          aria-label={`Concentration: ${booleanLabel(filters.concentration)}`}
          role="switch"
          aria-checked={filters.concentration === 'all' ? 'mixed' : filters.concentration === 'yes'}
        >
          <span>
            <span className="block text-sm font-semibold text-slate-700">Concentration</span>
            <strong className="block text-xs font-semibold text-slate-500">{booleanLabel(filters.concentration)}</strong>
          </span>
          <span
            aria-hidden="true"
            className={`relative h-6 w-12 shrink-0 rounded-full p-1 transition-colors ${toggleState(filters.concentration).track}`}
          >
            <span
              className={`block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${toggleState(filters.concentration).knob}`}
            />
          </span>
        </button>
        <MultiSelect
          label="Level"
          options={Array.from({ length: 20 }, (_, index) => String(index + 1))}
          selected={filters.level}
          onChange={(level) => update('level', level)}
        />
        <MultiSelect
          label="School"
          options={schools}
          selected={filters.school}
          onChange={(school) => update('school', school)}
        />
        <MultiSelect
          label="Damage type"
          options={damageTypes}
          selected={filters.damageType}
          onChange={(damageType) => update('damageType', damageType)}
        />
      </div>
    </section>
  )
}

