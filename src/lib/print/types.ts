export type PaperSize = 'letter' | 'a4' | 'legal' | 'tabloid' | 'a3' | 'a5'
export type Quality = 'jpeg' | 'png'
export type CutMarkStyle = 'none' | 'marks' | 'grid'
/** Gap between cards, in millimetres. */
export type CardGap = 0 | 0.2 | 0.3 | 1
/** Which edge a duplex printer flips the sheet over; decides how the back page is mirrored. */
export type FlipEdge = 'long' | 'short'

export interface PrintOptions {
  paper: PaperSize
  cutMarks: CutMarkStyle
  bleed: boolean
  quality: Quality
  /** Fill the transparent rounded corners with black instead of leaving them paper-white. */
  blackCorners: boolean
  /** Leave basic lands out of the PDF; most players already own plenty. */
  skipBasicLands: boolean
  /** Leave sideboard and maybeboard cards out of the PDF. */
  skipSideboard: boolean
  /** Append a text page listing the decklist. */
  printDecklist: boolean
  gapMm: CardGap
  /** Follow each page of fronts with a page of backs, for duplex printing. */
  doubleSided: boolean
  flipEdge: FlipEdge
}

export const DEFAULT_PRINT_OPTIONS: PrintOptions = {
  paper: 'letter',
  cutMarks: 'marks',
  bleed: false,
  quality: 'jpeg',
  blackCorners: false,
  skipBasicLands: false,
  skipSideboard: false,
  printDecklist: false,
  gapMm: 0,
  doubleSided: false,
  flipEdge: 'long',
}
