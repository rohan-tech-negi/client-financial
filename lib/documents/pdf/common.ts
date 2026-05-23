import {
  PDFDocument,
  PDFName,
  PDFPage,
  PDFString,
  rgb,
  RGB,
  StandardFonts,
  type PDFFont,
} from "pdf-lib"
import { DOCUMENT_BRAND, PDF_COLORS } from "../brand"

export const PAGE = {
  width: 595.28,
  height: 841.89,
  marginLeft: 50,
  marginRight: 50,
  marginTop: 72,
  marginBottom: 62,
  headerHeight: 36,
  footerHeight: 28,
} as const

export const CONTENT_TOP = PAGE.height - PAGE.marginTop - PAGE.headerHeight
export const CONTENT_BOTTOM = PAGE.marginBottom + PAGE.footerHeight
export const CONTENT_WIDTH = PAGE.width - PAGE.marginLeft - PAGE.marginRight

export type PdfFonts = {
  regular: PDFFont
  bold: PDFFont
}

export type PdfContext = {
  doc: PDFDocument
  fonts: PdfFonts
  documentTitle: string
  pages: PDFPage[]
}

export async function createPdfContext(documentTitle: string): Promise<PdfContext> {
  const doc = await PDFDocument.create()
  doc.setTitle(documentTitle, { showInWindowTitleBar: true })
  doc.setAuthor(DOCUMENT_BRAND.companyName)
  doc.setSubject(documentTitle)
  doc.setCreator(`${DOCUMENT_BRAND.companyName} — ${DOCUMENT_BRAND.tagline}`)
  doc.setProducer("Ashok Bhandari Website PDF Generator")
  doc.setLanguage("en-US")
  doc.setCreationDate(new Date())
  doc.setModificationDate(new Date())

  const catalog = doc.catalog
  catalog.set(
    PDFName.of("ViewerPreferences"),
    doc.context.obj({
      DisplayDocTitle: true,
    })
  )

  const regular = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)

  return {
    doc,
    fonts: { regular, bold },
    documentTitle,
    pages: [],
  }
}

export function addPage(ctx: PdfContext): PDFPage {
  const page = ctx.doc.addPage([PAGE.width, PAGE.height])
  ctx.pages.push(page)
  drawPageChrome(ctx, page)
  return page
}

export function drawPageChrome(ctx: PdfContext, page: PDFPage, pageIndex?: number): void {
  const index = pageIndex ?? ctx.pages.indexOf(page)
  const total = ctx.pages.length
  const { width, height } = page.getSize()
  const marginLeft = width > 700 ? 36 : PAGE.marginLeft
  const marginRight = width > 700 ? 36 : PAGE.marginRight
  const marginBottom = PAGE.marginBottom

  page.drawRectangle({
    x: 0,
    y: height - PAGE.headerHeight,
    width,
    height: PAGE.headerHeight,
    color: rgb(PDF_COLORS.headerBg.r, PDF_COLORS.headerBg.g, PDF_COLORS.headerBg.b),
  })

  const headerLine = `${DOCUMENT_BRAND.companyName}  |  ${DOCUMENT_BRAND.tagline}  |  Reg. ${DOCUMENT_BRAND.registration}`
  page.drawText(headerLine, {
    x: marginLeft,
    y: height - 24,
    size: 9,
    font: ctx.fonts.bold,
    color: rgb(PDF_COLORS.headerText.r, PDF_COLORS.headerText.g, PDF_COLORS.headerText.b),
  })

  page.drawLine({
    start: { x: marginLeft, y: marginBottom + PAGE.footerHeight },
    end: { x: width - marginRight, y: marginBottom + PAGE.footerHeight },
    thickness: 0.5,
    color: rgb(PDF_COLORS.tableBorder.r, PDF_COLORS.tableBorder.g, PDF_COLORS.tableBorder.b),
  })

  page.drawText(DOCUMENT_BRAND.websiteLabel, {
    x: marginLeft,
    y: marginBottom + 10,
    size: 8,
    font: ctx.fonts.regular,
    color: rgb(PDF_COLORS.muted.r, PDF_COLORS.muted.g, PDF_COLORS.muted.b),
  })

  if (index >= 0 && total > 0) {
    const pageLabel = `Page ${index + 1} of ${total}`
    const labelWidth = ctx.fonts.regular.widthOfTextAtSize(pageLabel, 8)
    page.drawText(pageLabel, {
      x: width - marginRight - labelWidth,
      y: marginBottom + 10,
      size: 8,
      font: ctx.fonts.regular,
      color: rgb(PDF_COLORS.muted.r, PDF_COLORS.muted.g, PDF_COLORS.muted.b),
    })
  }
}

export function refreshAllPageChrome(ctx: PdfContext): void {
  ctx.pages.forEach((page, index) => drawPageChrome(ctx, page, index))
}

export function wrapText(
  text: string,
  font: PDFFont,
  size: number,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let current = ""

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate
    } else {
      if (current) lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)
  return lines.length ? lines : [""]
}

export function drawWrappedText(options: {
  page: PDFPage
  text: string
  x: number
  y: number
  maxWidth: number
  size: number
  font: PDFFont
  color: RGB
  lineHeight?: number
}): number {
  const lineHeight = options.lineHeight ?? options.size * 1.35
  const lines = wrapText(options.text, options.font, options.size, options.maxWidth)
  let y = options.y

  for (const line of lines) {
    options.page.drawText(line, {
      x: options.x,
      y,
      size: options.size,
      font: options.font,
      color: options.color,
    })
    y -= lineHeight
  }

  return y
}

export function addUriLink(
  ctx: PdfContext,
  page: PDFPage,
  rect: [number, number, number, number],
  uri: string
): void {
  const linkAnnotation = ctx.doc.context.register(
    ctx.doc.context.obj({
      Type: "Annot",
      Subtype: "Link",
      Rect: rect,
      Border: [0, 0, 0],
      C: [0.1, 0.25, 0.69],
      A: {
        Type: "Action",
        S: "URI",
        URI: PDFString.of(uri),
      },
    })
  )

  const annotsKey = PDFName.of("Annots")
  const existing = page.node.lookup(annotsKey)
  if (existing) {
    existing.push(linkAnnotation)
  } else {
    page.node.set(annotsKey, ctx.doc.context.obj([linkAnnotation]))
  }
}

export function drawLinkText(options: {
  ctx: PdfContext
  page: PDFPage
  text: string
  x: number
  y: number
  size: number
  uri: string
  font?: PDFFont
}): void {
  const font = options.font ?? options.ctx.fonts.regular
  const color = rgb(PDF_COLORS.link.r, PDF_COLORS.link.g, PDF_COLORS.link.b)
  const textWidth = font.widthOfTextAtSize(options.text, options.size)

  options.page.drawText(options.text, {
    x: options.x,
    y: options.y,
    size: options.size,
    font,
    color,
  })

  options.page.drawLine({
    start: { x: options.x, y: options.y - 1 },
    end: { x: options.x + textWidth, y: options.y - 1 },
    thickness: 0.5,
    color,
  })

  addUriLink(options.ctx, options.page, [
    options.x,
    options.y - 2,
    options.x + textWidth,
    options.y + options.size,
  ], options.uri)
}

export function drawSectionHeading(
  ctx: PdfContext,
  page: PDFPage,
  title: string,
  x: number,
  y: number
): number {
  page.drawText(title, {
    x,
    y,
    size: 12,
    font: ctx.fonts.bold,
    color: rgb(PDF_COLORS.primaryBlue.r, PDF_COLORS.primaryBlue.g, PDF_COLORS.primaryBlue.b),
  })
  return y - 18
}

export async function finalizePdf(ctx: PdfContext): Promise<Uint8Array> {
  refreshAllPageChrome(ctx)
  return ctx.doc.save()
}
