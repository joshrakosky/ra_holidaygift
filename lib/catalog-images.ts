// Holiday gift thumbnails on disk: /images/RA_{SKU}_{COLOR.TOKEN}.jpg
// Spreadsheet color names map to filename tokens via aliases below.
// Prompt note: "Hthr" in source art means Heather → HTHR in tokens.

/** Spreadsheet color → token used in the filename. */
const COLOR_TOKEN: Record<string, string> = {
  'Cosmic Blue-Asphalt Grey': 'COSMIC.BLUE-ASPHALT.GREY',
  'TNF Black': 'TNF.BLACK',
  // Dropped files use full HEATHER (not HTHR) for this SKU.
  'TNF Black Heather': 'TNF.BLACK.HEATHER',
  Blacktop: 'BLACKTOP',
  'Storm Grey': 'STORM.GREY',
  'Black-Silver': 'BLACK-SILVER',
  // Filename typo in ZIP: CASTLEOCK (missing R).
  'Castlerock-Black-White': 'CASTLEOCK-BLACK-WHITE',
  'Midnight Navy-Silver': 'MIDNIGHT.NAVY-SILVER',
  'Red-Silver': 'RED-SILVER',
  'Royal-Silver': 'ROYAL-SILVER',
  Black: 'BLACK',
  'Smolder Blue': 'SMOLDER.BLUE',
}

function colorToken(itemNumber: string, colorName: string): string {
  if (COLOR_TOKEN[colorName]) return COLOR_TOKEN[colorName]

  // Trailing "Heather" → HTHR; otherwise non-alnum → dots (keep hyphens).
  let text = colorName.trim()
  if (/\bHeather$/i.test(text)) {
    text = text.replace(/\s*Heather$/i, ' HTHR')
  }
  return text
    .toUpperCase()
    .replace(/[^A-Z0-9\-]+/g, '.')
    .replace(/\.+/g, '.')
    .replace(/^\.|\.$/g, '')
}

/** Public URL for a holiday gift color photo. */
export function catalogImagePath(itemNumber: string, colorName: string): string {
  return `/images/RA_${itemNumber}_${colorToken(itemNumber, colorName)}.jpg`
}
