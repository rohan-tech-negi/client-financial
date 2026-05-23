import { rgb, PDFPage } from "pdf-lib"
import { PDF_COLORS } from "../brand"
import {
  GRIEVANCE_MATRIX_FOOTNOTES,
  GRIEVANCE_MATRIX_ROWS,
} from "../data/grievance-matrix"
import {
  addPage,
  CONTENT_BOTTOM,
  CONTENT_TOP,
  CONTENT_WIDTH,
  createPdfContext,
  drawLinkText,
  drawPageChrome,
  drawSectionHeading,
  drawWrappedText,
  finalizePdf,
  PAGE,
  type PdfContext,
} from "./common"

const DOCUMENT_TITLE = "Grievance Redressal Matrix"

const TABLE_HEADERS = [
  "Designation",
  "Name",
  "Address",
  "Contact",
  "Email",
  "Hours",
] as const

/** Landscape table column widths (points) */
const LANDSCAPE = { width: 841.89, height: 595.28, marginLeft: 36, marginTop: 48 }
const COL_WIDTHS = [108, 78, 145, 72, 130, 58]

function addLandscapePage(ctx: PdfContext): PDFPage {
  const page = ctx.doc.addPage([LANDSCAPE.width, LANDSCAPE.height])
  ctx.pages.push(page)
  drawPageChrome(ctx, page)
  return page
}

function drawMatrixTable(ctx: PdfContext, page: PDFPage): void {
  const fontSize = 7.5
  const rowHeight = 32
  const headerHeight = 24
  const x0 = LANDSCAPE.marginLeft
  let y = LANDSCAPE.height - LANDSCAPE.marginTop

  page.drawText("Escalation Matrix & Contact Details", {
    x: x0,
    y,
    size: 13,
    font: ctx.fonts.bold,
    color: rgb(PDF_COLORS.primaryBlue.r, PDF_COLORS.primaryBlue.g, PDF_COLORS.primaryBlue.b),
  })
  y -= 22

  const tableWidth = COL_WIDTHS.reduce((sum, w) => sum + w, 0)

  page.drawRectangle({
    x: x0,
    y: y - headerHeight,
    width: tableWidth,
    height: headerHeight,
    color: rgb(PDF_COLORS.tableHeaderBg.r, PDF_COLORS.tableHeaderBg.g, PDF_COLORS.tableHeaderBg.b),
    borderColor: rgb(PDF_COLORS.tableBorder.r, PDF_COLORS.tableBorder.g, PDF_COLORS.tableBorder.b),
    borderWidth: 0.75,
  })

  let colX = x0
  TABLE_HEADERS.forEach((header, i) => {
    page.drawText(header, {
      x: colX + 4,
      y: y - 15,
      size: fontSize,
      font: ctx.fonts.bold,
      color: rgb(PDF_COLORS.body.r, PDF_COLORS.body.g, PDF_COLORS.body.b),
    })
    colX += COL_WIDTHS[i]
  })
  y -= headerHeight

  GRIEVANCE_MATRIX_ROWS.forEach((row, rowIndex) => {
    page.drawRectangle({
      x: x0,
      y: y - rowHeight,
      width: tableWidth,
      height: rowHeight,
      color: rowIndex % 2 === 0 ? rgb(1, 1, 1) : rgb(0.976, 0.98, 0.992),
      borderColor: rgb(PDF_COLORS.tableBorder.r, PDF_COLORS.tableBorder.g, PDF_COLORS.tableBorder.b),
      borderWidth: 0.5,
    })

    const values = [
      row.designation,
      row.name,
      row.address,
      row.contact,
      row.email,
      row.hours,
    ]

    colX = x0
    values.forEach((value, colIndex) => {
      const textY = y - 13
      const isEmail = colIndex === 4 && value.includes("@")
      const isPhone = colIndex === 3 && /^\d{10}$/.test(value.replace(/\D/g, ""))

      if (isEmail) {
        drawLinkText({
          ctx,
          page,
          text: value,
          x: colX + 4,
          y: textY,
          size: fontSize,
          uri: `mailto:${value}`,
        })
      } else if (isPhone) {
        drawLinkText({
          ctx,
          page,
          text: value,
          x: colX + 4,
          y: textY,
          size: fontSize,
          uri: `tel:+91${value.replace(/\D/g, "")}`,
        })
      } else {
        const display =
          value.length > 48 && colIndex === 2 ? `${value.slice(0, 46)}…` : value
        page.drawText(display, {
          x: colX + 4,
          y: textY,
          size: fontSize,
          font: colIndex === 0 ? ctx.fonts.bold : ctx.fonts.regular,
          color: rgb(PDF_COLORS.body.r, PDF_COLORS.body.g, PDF_COLORS.body.b),
        })
      }
      colX += COL_WIDTHS[colIndex]
    })

    y -= rowHeight
  })
}

function drawNotesPage(ctx: PdfContext, page: PDFPage): void {
  let y = CONTENT_TOP

  page.drawText(DOCUMENT_TITLE, {
    x: PAGE.marginLeft,
    y,
    size: 16,
    font: ctx.fonts.bold,
    color: rgb(PDF_COLORS.primaryBlue.r, PDF_COLORS.primaryBlue.g, PDF_COLORS.primaryBlue.b),
  })
  y -= 24

  y = drawSectionHeading(ctx, page, "Important Notes", PAGE.marginLeft, y)

  y = drawWrappedText({
    page,
    text: GRIEVANCE_MATRIX_FOOTNOTES.complianceNote,
    x: PAGE.marginLeft,
    y,
    maxWidth: CONTENT_WIDTH,
    size: 10,
    font: ctx.fonts.regular,
    color: rgb(PDF_COLORS.body.r, PDF_COLORS.body.g, PDF_COLORS.body.b),
  })
  y -= 10

  y = drawWrappedText({
    page,
    text: GRIEVANCE_MATRIX_FOOTNOTES.regulatory,
    x: PAGE.marginLeft,
    y,
    maxWidth: CONTENT_WIDTH,
    size: 10,
    font: ctx.fonts.regular,
    color: rgb(PDF_COLORS.body.r, PDF_COLORS.body.g, PDF_COLORS.body.b),
  })
  y -= 16

  page.drawText("Regulatory resources", {
    x: PAGE.marginLeft,
    y,
    size: 10,
    font: ctx.fonts.bold,
    color: rgb(PDF_COLORS.body.r, PDF_COLORS.body.g, PDF_COLORS.body.b),
  })
  y -= 16

  drawLinkText({
    ctx,
    page,
    text: "SEBI SCORES — https://scores.sebi.gov.in/",
    x: PAGE.marginLeft,
    y,
    size: 10,
    uri: GRIEVANCE_MATRIX_FOOTNOTES.sebiPortal,
  })
  y -= 16

  drawLinkText({
    ctx,
    page,
    text: "SMART ODR — https://smartodr.in/",
    x: PAGE.marginLeft,
    y,
    size: 10,
    uri: GRIEVANCE_MATRIX_FOOTNOTES.smartOdr,
  })
}

export async function generateGrievanceRedressalMatrixPdf(): Promise<Uint8Array> {
  const ctx = await createPdfContext(DOCUMENT_TITLE)

  const tablePage = addLandscapePage(ctx)
  drawMatrixTable(ctx, tablePage)

  const notesPage = addPage(ctx)
  drawNotesPage(ctx, notesPage)

  return finalizePdf(ctx)
}
