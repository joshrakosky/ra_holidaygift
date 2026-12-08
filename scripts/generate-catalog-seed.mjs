/**
 * Reads RA-HOLIDAY.GIFT-PRODUCTS.xlsx and writes
 * migrations/02-ra-holidaygift-seed-products.sql
 *
 * Holiday sheet layout (after sheet_to_json drops empty column A):
 *   0 Item Name | 1 Item# | 2 Item Color | 3 Description | 4 Spec Sheet Link
 *
 * Bags have no size columns — every color gets OS: available.
 * Spec sheet "-" or blank → NULL (Patagonia).
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const XLSX = require('xlsx')

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')

const DEFAULT_XLSX = path.join(
  process.env.USERPROFILE || process.env.HOME || '',
  'Downloads',
  'RA-HOLIDAY.GIFT-PRODUCTS.xlsx'
)
const xlsxPath = process.argv[2] || DEFAULT_XLSX
const outPath = path.join(root, 'migrations', '02-ra-holidaygift-seed-products.sql')

const COL_NAME = 0
const COL_ITEM = 1
const COL_COLOR = 2
const COL_DESC = 3
const COL_SPEC = 4

/** Mirror lib/catalog-images.ts token rules for seed image_url paths. */
const COLOR_TOKEN = {
  'Cosmic Blue-Asphalt Grey': 'COSMIC.BLUE-ASPHALT.GREY',
  'TNF Black': 'TNF.BLACK',
  'TNF Black Heather': 'TNF.BLACK.HEATHER',
  Blacktop: 'BLACKTOP',
  'Storm Grey': 'STORM.GREY',
  'Black-Silver': 'BLACK-SILVER',
  'Castlerock-Black-White': 'CASTLEOCK-BLACK-WHITE',
  'Midnight Navy-Silver': 'MIDNIGHT.NAVY-SILVER',
  'Red-Silver': 'RED-SILVER',
  'Royal-Silver': 'ROYAL-SILVER',
  Black: 'BLACK',
  'Smolder Blue': 'SMOLDER.BLUE',
}

function sqlString(value) {
  return `'${String(value).replace(/'/g, "''")}'`
}

function colorToken(colorName) {
  if (COLOR_TOKEN[colorName]) return COLOR_TOKEN[colorName]
  let text = String(colorName).trim()
  if (/\bHeather$/i.test(text)) {
    text = text.replace(/\s*Heather$/i, ' HTHR')
  }
  return text
    .toUpperCase()
    .replace(/[^A-Z0-9\-]+/g, '.')
    .replace(/\.+/g, '.')
    .replace(/^\.|\.$/g, '')
}

function imagePath(itemNumber, colorName) {
  return `/images/RA_${itemNumber}_${colorToken(colorName)}.jpg`
}

function parseSpec(raw) {
  if (raw == null) return null
  const text = String(raw).trim()
  if (!text || text === '-') return null
  if (!/^https?:\/\//i.test(text)) return null
  return text
}

if (!fs.existsSync(xlsxPath)) {
  console.error(`Spreadsheet not found: ${xlsxPath}`)
  process.exit(1)
}

const workbook = XLSX.readFile(xlsxPath)
const sheet = workbook.Sheets[workbook.SheetNames[0]]
const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: null })

/** @type {Map<string, { name: string, itemNumber: string, description: string, colors: object[], sortOrder: number, sizeChartUrl: string|null }>} */
const products = new Map()
let current = null
let sortOrder = 0

// Row 0 empty / row 1 headers; product data starts around index 3 in the sheet.
for (let i = 0; i < rows.length; i++) {
  const row = rows[i]
  if (!row) continue

  const name = row[COL_NAME] != null ? String(row[COL_NAME]).trim() : ''
  const itemNumber = row[COL_ITEM] != null ? String(row[COL_ITEM]).trim() : ''
  const colorName = row[COL_COLOR] != null ? String(row[COL_COLOR]).trim() : ''

  if (name && itemNumber) {
    sortOrder += 1
    current = {
      name,
      itemNumber,
      description: row[COL_DESC] != null ? String(row[COL_DESC]).trim() : '',
      colors: [],
      sortOrder,
      sizeChartUrl: parseSpec(row[COL_SPEC]),
    }
    products.set(itemNumber, current)
  }

  if (!current || !colorName) continue

  const pathForColor = imagePath(current.itemNumber, colorName)
  current.colors.push({
    name: colorName,
    image_url: pathForColor,
    sizes: { OS: 'available' },
  })
}

const blocks = []
blocks.push('-- Auto-generated from RA-HOLIDAY.GIFT-PRODUCTS.xlsx')
blocks.push('-- Bags: every color is OS available. Spec "-" → NULL.')
blocks.push('TRUNCATE ra_holidaygift_products CASCADE;')
blocks.push('')

for (const product of products.values()) {
  if (product.colors.length === 0) continue
  const firstImage = product.colors[0].image_url
  const colorsJson = JSON.stringify(product.colors).replace(/'/g, "''")
  const specSql = product.sizeChartUrl ? sqlString(product.sizeChartUrl) : 'NULL'

  blocks.push(`INSERT INTO ra_holidaygift_products (`)
  blocks.push(`  name, description, sku, item_number, image_url, available_sizes, colors, size_chart_url, sort_order, active`)
  blocks.push(`) VALUES (`)
  blocks.push(`  ${sqlString(product.name)},`)
  blocks.push(`  ${sqlString(product.description)},`)
  blocks.push(`  ${sqlString(product.itemNumber)},`)
  blocks.push(`  ${sqlString(product.itemNumber)},`)
  blocks.push(`  ${sqlString(firstImage)},`)
  blocks.push(`  ARRAY['OS'],`)
  blocks.push(`  '${colorsJson}'::JSONB,`)
  blocks.push(`  ${specSql},`)
  blocks.push(`  ${product.sortOrder},`)
  blocks.push(`  TRUE`)
  blocks.push(`);`)
  blocks.push('')
}

fs.writeFileSync(outPath, blocks.join('\n'), 'utf8')
console.log(`Wrote ${products.size} products → ${outPath}`)
