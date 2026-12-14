import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import type { Spell } from '../models/Spell'
import { getSchoolColor } from '../constants/schoolColors'

const LETTER = { width: 612, height: 792 }
const MARGIN = 28
const GAP = 8
const CARD_WIDTH = (LETTER.width - MARGIN * 2 - GAP * 2) / 3
const CARD_HEIGHT = (LETTER.height - MARGIN * 2 - GAP * 2) / 3

const hex = (value: string) => {
  const clean = value.replace('#', '')
  return {
    r: parseInt(clean.slice(0, 2), 16) / 255,
    g: parseInt(clean.slice(2, 4), 16) / 255,
    b: parseInt(clean.slice(4, 6), 16) / 255,
  }
}

const wrap = (text: string, font: { widthOfTextAtSize: (text: string, size: number) => number }, size: number, width: number) => {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let line = ''
  words.forEach((word) => {
    const candidate = line ? `${line} ${word}` : word
    if (font.widthOfTextAtSize(candidate, size) > width && line) {
      lines.push(line)
      line = word
    } else {
      line = candidate
    }
  })
  if (line) lines.push(line)
  return lines
}

export async function generateSpellPdf(spells: Spell[]) {
  const pdf = await PDFDocument.create()
  const regular = await pdf.embedFont(StandardFonts.Helvetica)
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold)

  for (let start = 0; start < spells.length; start += 9) {
    const page = pdf.addPage([LETTER.width, LETTER.height])
    const pageSpells = spells.slice(start, start + 9)
    pageSpells.forEach((spell, index) => {
      const column = index % 3
      const row = Math.floor(index / 3)
      const x = MARGIN + column * (CARD_WIDTH + GAP)
      const y = LETTER.height - MARGIN - (row + 1) * CARD_HEIGHT - row * GAP
      const color = hex(getSchoolColor(spell.school))
      page.drawRectangle({ x, y, width: CARD_WIDTH, height: CARD_HEIGHT, borderColor: rgb(0.55, 0.55, 0.55), borderWidth: 0.5, color: rgb(1, 1, 1) })
      page.drawRectangle({ x, y: y + CARD_HEIGHT - 38, width: CARD_WIDTH, height: 38, color: rgb(color.r, color.g, color.b) })

      const titleSize = spell.spellName.length > 22 ? 9 : 11
      page.drawText(spell.spellName, { x: x + 7, y: y + CARD_HEIGHT - 16, size: titleSize, font: bold, color: rgb(1, 1, 1), maxWidth: CARD_WIDTH - 14 })
      const level = spell.spellLevel === 'Cantrip' ? 'Cantrip' : `Level ${spell.spellLevel}`
      page.drawText(`${level} · ${spell.school}`, { x: x + 7, y: y + CARD_HEIGHT - 30, size: 7, font: regular, color: rgb(1, 1, 1) })

      let cursor = y + CARD_HEIGHT - 55
      const detail = `Casting: ${spell.castingTime}  Range: ${spell.range}  Duration: ${spell.duration}`
      const detailLines = wrap(detail, regular, 7, CARD_WIDTH - 14)
      detailLines.slice(0, 2).forEach((line) => {
        page.drawText(line, { x: x + 7, y: cursor, size: 7, font: regular, color: rgb(0.1, 0.1, 0.1) })
        cursor -= 9
      })
      const components = `Components: ${spell.components}${spell.materialComponent ? ` (${spell.materialComponent})` : ''}`
      wrap(components, regular, 7, CARD_WIDTH - 14).slice(0, 2).forEach((line) => {
        page.drawText(line, { x: x + 7, y: cursor, size: 7, font: regular, color: rgb(0.1, 0.1, 0.1) })
        cursor -= 9
      })
      if (spell.damage) {
        page.drawText(`${spell.damage} ${spell.damageType}`, { x: x + 7, y: cursor, size: 8, font: bold, color: rgb(0.1, 0.1, 0.1) })
        cursor -= 11
      }
      const descriptionSize = spell.description.length > 360 ? 6 : spell.description.length > 260 ? 7 : 8
      const descriptionLines = wrap(spell.description, regular, descriptionSize, CARD_WIDTH - 14)
      descriptionLines.slice(0, 18).forEach((line) => {
        page.drawText(line, { x: x + 7, y: cursor, size: descriptionSize, font: regular, color: rgb(0.1, 0.1, 0.1) })
        cursor -= descriptionSize + 2
      })
      page.drawText(spell.source || 'Source not specified', { x: x + 7, y: y + 7, size: 6, font: regular, color: rgb(0.35, 0.35, 0.35) })
    })
  }

  const bytes = await pdf.save()
  const blob = new Blob([new Uint8Array(bytes).buffer], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'spell-cards.pdf'
  link.click()
  URL.revokeObjectURL(url)
}

