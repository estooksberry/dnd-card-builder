import { useState } from 'react'
import { dndClasses } from '../constants/dndClasses'
import type { Spell, SpellDraft } from '../models/Spell'

interface SpellEditorProps {
  open: boolean
  spell: Spell | null
  onSave: (draft: SpellDraft) => void
  onCancel: () => void
}

const emptyDraft: SpellDraft = {
  prepared: false,
  inSpellset: true,
  classes: [],
  favorite: false,
  spellName: '',
  spellType: 'Spell',
  spellLevel: 1,
  school: '',
  castingTime: '',
  range: '',
  components: '',
  materialComponent: '',
  duration: '',
  concentration: false,
  ritual: false,
  attackType: '',
  saveType: '',
  damage: '',
  damageType: '',
  higherLevelScaling: '',
  description: '',
  notes: '',
  phbPage: '',
}

const fieldClass = 'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'

export function SpellEditor({ open, spell, onSave, onCancel }: SpellEditorProps) {
  const [draft, setDraft] = useState<SpellDraft>(
    spell ? { ...spell } : emptyDraft,
  )
  const [error, setError] = useState('')

  if (!open) return null

  const update = <K extends keyof SpellDraft>(key: K, value: SpellDraft[K]) =>
    setDraft((current) => ({ ...current, [key]: value }))

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const classes = draft.classes
      .map((item) => item.trim())
      .filter(Boolean)
    const invalidClasses = classes.filter(
      (item) => !(dndClasses as readonly string[]).includes(item),
    )
    const maximumLevel = draft.spellType === 'Cantrip' ? 20 : 9

    if (!draft.spellName.trim()) {
      setError('Spell name is required.')
      return
    }
    if (!classes.length) {
      setError('At least one class is required.')
      return
    }
    if (invalidClasses.length) {
      setError(`Invalid class: ${invalidClasses.join(', ')}`)
      return
    }
    if (!Number.isInteger(draft.spellLevel) || draft.spellLevel < 1 || draft.spellLevel > maximumLevel) {
      setError(`Spell level must be between 1 and ${maximumLevel}.`)
      return
    }
    if (draft.phbPage && !/^\d+$/.test(draft.phbPage)) {
      setError('PHB ## must contain only a page number.')
      return
    }

    onSave({
      ...draft,
      spellName: draft.spellName.trim(),
      classes: [...new Set(classes)],
      phbPage: draft.phbPage.trim(),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onCancel()
    }}>
      <section className="h-full w-full max-w-2xl overflow-y-auto bg-white shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="spell-editor-title">
        <form onSubmit={submit} className="p-6">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h2 id="spell-editor-title" className="m-0 text-2xl font-bold text-slate-900">{spell ? 'Edit spell' : 'Add new spell'}</h2>
              <p className="mb-0 mt-1 text-sm text-slate-600">Order is assigned automatically.</p>
            </div>
            <button type="button" onClick={onCancel} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-lg text-xl text-slate-500 hover:bg-slate-100">×</button>
          </div>

          {error && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="sm:col-span-2"><span className="mb-1 block text-sm font-semibold text-slate-700">Spell name</span><input required className={fieldClass} value={draft.spellName} onChange={(e) => update('spellName', e.target.value)} /></label>
            <label><span className="mb-1 block text-sm font-semibold text-slate-700">Spell type</span><select className={fieldClass} value={draft.spellType} onChange={(e) => update('spellType', e.target.value as SpellDraft['spellType'])}><option>Spell</option><option>Cantrip</option></select></label>
            <label><span className="mb-1 block text-sm font-semibold text-slate-700">Spell level</span><input required type="number" min="1" max={draft.spellType === 'Cantrip' ? 20 : 9} className={fieldClass} value={draft.spellLevel} onChange={(e) => update('spellLevel', Number(e.target.value) || 1)} /></label>
            <label className="sm:col-span-2"><span className="mb-1 block text-sm font-semibold text-slate-700">Classes (comma-separated)</span><input required className={fieldClass} value={draft.classes.join(', ')} onChange={(e) => update('classes', e.target.value.split(',').map((item) => item.trim()).filter(Boolean))} placeholder="Bard, Sorcerer" /></label>
            <label><span className="mb-1 block text-sm font-semibold text-slate-700">School</span><input className={fieldClass} value={draft.school} onChange={(e) => update('school', e.target.value)} /></label>
            <label><span className="mb-1 block text-sm font-semibold text-slate-700">PHB ##</span><input className={fieldClass} value={draft.phbPage} onChange={(e) => update('phbPage', e.target.value)} placeholder="123" /></label>
            <label><span className="mb-1 block text-sm font-semibold text-slate-700">Casting time</span><input className={fieldClass} value={draft.castingTime} onChange={(e) => update('castingTime', e.target.value)} /></label>
            <label><span className="mb-1 block text-sm font-semibold text-slate-700">Range</span><input className={fieldClass} value={draft.range} onChange={(e) => update('range', e.target.value)} /></label>
            <label><span className="mb-1 block text-sm font-semibold text-slate-700">Components</span><input className={fieldClass} value={draft.components} onChange={(e) => update('components', e.target.value)} /></label>
            <label><span className="mb-1 block text-sm font-semibold text-slate-700">Material component</span><input className={fieldClass} value={draft.materialComponent} onChange={(e) => update('materialComponent', e.target.value)} /></label>
            <label><span className="mb-1 block text-sm font-semibold text-slate-700">Duration</span><input className={fieldClass} value={draft.duration} onChange={(e) => update('duration', e.target.value)} /></label>
            <label><span className="mb-1 block text-sm font-semibold text-slate-700">Attack type</span><input className={fieldClass} value={draft.attackType} onChange={(e) => update('attackType', e.target.value)} /></label>
            <label><span className="mb-1 block text-sm font-semibold text-slate-700">Save type</span><input className={fieldClass} value={draft.saveType} onChange={(e) => update('saveType', e.target.value)} /></label>
            <label><span className="mb-1 block text-sm font-semibold text-slate-700">Damage</span><input className={fieldClass} value={draft.damage} onChange={(e) => update('damage', e.target.value)} /></label>
            <label><span className="mb-1 block text-sm font-semibold text-slate-700">Damage type</span><input className={fieldClass} value={draft.damageType} onChange={(e) => update('damageType', e.target.value)} /></label>
            <label className="sm:col-span-2"><span className="mb-1 block text-sm font-semibold text-slate-700">Higher-level scaling</span><textarea rows={2} className={fieldClass} value={draft.higherLevelScaling} onChange={(e) => update('higherLevelScaling', e.target.value)} /></label>
            <label className="sm:col-span-2"><span className="mb-1 block text-sm font-semibold text-slate-700">Description</span><textarea rows={5} className={fieldClass} value={draft.description} onChange={(e) => update('description', e.target.value)} /></label>
            <label className="sm:col-span-2"><span className="mb-1 block text-sm font-semibold text-slate-700">Notes</span><textarea rows={3} className={fieldClass} value={draft.notes} onChange={(e) => update('notes', e.target.value)} /></label>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {([
              ['prepared', 'Prepared'],
              ['favorite', 'Favorite'],
              ['inSpellset', 'Include in spellset'],
              ['concentration', 'Concentration'],
              ['ritual', 'Ritual'],
            ] as const).map(([key, label]) => (
              <label key={key} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700">
                <input type="checkbox" checked={draft[key]} onChange={(e) => update(key, e.target.checked)} />
                {label}
              </label>
            ))}
          </div>

          <div className="mt-6 flex justify-end gap-3 border-t border-slate-200 pt-5">
            <button type="button" onClick={onCancel} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50">Cancel</button>
            <button type="submit" className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-bold text-white hover:bg-slate-700">Save spell</button>
          </div>
        </form>
      </section>
    </div>
  )
}
