# D&D 2024 Spell Card Generator

A client-side React + TypeScript application for importing a spell spreadsheet, managing character spell selections, previewing 3 x 3 US Letter pages, and generating printable PDF spell cards. The interface uses Tailwind CSS v4 with the Vite integration.

## Prerequisites

- Node.js 20.19 or newer
- npm

Check your versions:

```powershell
node --version
npm --version
```

## Install and run in development

Open PowerShell in the project directory:

```powershell
cd C:\Users\elhun\LocalRepos\dnd-card-builder
npm install
npm run dev
```

Vite will print a local URL, usually:

```text
http://localhost:5173
```

Open that URL in a browser. The development server supports hot reload.

## Build for production

```powershell
npm run build
```

This runs TypeScript compilation and creates the production application in `dist\`.

## GitHub Pages

The repository is configured for project-site deployment at:

```text
https://estooksberry.github.io/dnd-card-builder/
```

Pushes to `master` run the GitHub Actions workflow in `.github/workflows/deploy-pages.yml`, build the app, and publish `dist/`.

## Run the production build locally

```powershell
npm run preview
```

Open the URL printed by Vite, normally:

```text
http://localhost:4173
```

## Other useful commands

Run lint checks:

```powershell
npm run lint
```

Recreate the sample Excel workbook:

```powershell
npm run create-template
```

The application requires no backend. It runs entirely in the browser and stores character selections in browser Local Storage.

## Spreadsheet format

The repository includes `caster_spell_database.xlsx`, with a `Spells` worksheet and the required schema. The app can also import `.xlsx`, `.xls`, and `.csv` files.

Required columns:

```text
ManualOrder
Prepared
Favorite
SpellName
SpellType
SpellLevel
Class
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
PHB ##
```

Use `SpellType` values of `Spell` or `Cantrip`. `SpellLevel` is the character level at which a cantrip becomes available (`1` through `20`) or the spell level for a regular spell (`1` through `9`). `Class` accepts comma-separated D&D classes, such as `Bard, Sorcerer`. Boolean fields accept `TRUE`, `true`, or `1`. `ManualOrder` controls card order. The spreadsheet is the single source of truth for imported spell data.

The `PHB ##` field can be left empty. Enter a page number to display it as `PHB p. <page>`.

## Using the app

1. Import a spreadsheet from the header.
2. Set character name, class, and level in the Character panel.
3. Use the **Cards** page to search, filter, sort, prepare, favorite, and reorder spells. Prepared and Favorite filters are binary: off shows all cards, while on shows only prepared or favorite cards. Favorite always takes priority over Prepared. The view-actions row also has independent Favorites first and Prepared first toggles.
4. Use the **Manage spells** page to see every stored spell. Use the hide icon to keep a spell out of Cards and Print preview, the edit icon to update its details, the delete icon to remove it from storage, or **Add new spell** to create one. New spells are assigned the next print order automatically.
5. Choose **Export spellset** to download a workbook containing only the currently included spells.
6. Open **Print preview** to inspect prepared spells only. Adjust rows, columns, and overall card font size in 2px steps from 10px to 24px. Use the PHB page reference toggle to show or hide the reference, then choose **Print / Save PDF**. The browser print dialog can save the exact preview as a PDF.

Character settings and spell selections are stored in browser Local Storage. Importing a new spreadsheet replaces the current spell collection.

## Data and privacy

The app runs entirely in the browser. No backend or network upload is used for spreadsheet data.
