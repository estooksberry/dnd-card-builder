# D&D 2024 Spell Card Generator

A client-side React + TypeScript application for importing a spell spreadsheet, managing character spell selections, previewing 3 x 3 US Letter pages, and generating printable PDF spell cards.

## Requirements

- Node.js 20.19 or newer
- npm

## Setup

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```powershell
npm run build
npm run preview
```

The production output is written to `dist/`.

## Spreadsheet format

The repository includes `Sorcerer_Spell_Database.xlsx`, with a `Spells` worksheet and the required schema. The app can also import `.xlsx`, `.xls`, and `.csv` files.

Required columns:

```text
ManualOrder
Prepared
CharacterKnown
Favorite
SpellName
SpellLevel
School
CastingTime
Range
Components
MaterialComponent
Duration
Concentration
Ritual
AttackType
SaveType
Damage
DamageType
HigherLevelScaling
Description
Notes
Source
```

Use `Cantrip` or a level from `1` through `9`. Boolean fields accept `TRUE`, `true`, or `1`. `ManualOrder` controls card order. The spreadsheet is the single source of truth for imported spell data.

To recreate the workbook:

```powershell
npm run create-template
```

## Using the app

1. Import your spreadsheet or download the blank template from the app.
2. Set character name, class, and level.
3. Use filters to find spells.
4. Open **Manage spells** to edit manual order and prepared/known/favorite selections.
5. Open **Print preview** to inspect 3 x 3 US Letter pages.
6. Choose **Generate PDF** for a downloadable, nine-card-per-page PDF.

Character settings and spell selections are stored in browser Local Storage. Importing a new spreadsheet replaces the current spell collection.

## Data and privacy

The app runs entirely in the browser. No backend or network upload is used for spreadsheet data.
