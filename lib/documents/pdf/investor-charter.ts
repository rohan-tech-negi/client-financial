import { rgb } from "pdf-lib"
import { DOCUMENT_BRAND, PDF_COLORS } from "../brand"
import {
  GRIEVANCE_MECHANISM,
  INVESTOR_CHARTER_META,
  INVESTOR_RESPONSIBILITIES,
  INVESTOR_RIGHTS,
  MANDATORY_LINKS,
} from "../data/investor-charter"
import {
  addPage,
  CONTENT_BOTTOM,
  CONTENT_TOP,
  CONTENT_WIDTH,
  createPdfContext,
  drawLinkText,
  drawSectionHeading,
  drawWrappedText,
  finalizePdf,
  PAGE,
  type PdfContext,
} from "./common"
import type { PDFPage } from "pdf-lib"

const DOCUMENT_TITLE = "Investor Charter"

function ensureSpace(ctx: PdfContext, currentPage: PDFPage, needed: number, y: number): {
  page: PDFPage
  y: number
} {
  if (y - needed >= CONTENT_BOTTOM) {
    return { page: currentPage, y }
  }
  const page = addPage(ctx)
  return { page, y: CONTENT_TOP }
}

function drawBulletList(
  ctx: PdfContext,
  page: PDFPage,
  y: number,
  heading: string,
  items: readonly string[]
): { page: PDFPage; y: number } {
  let current = page
  let cursor = y

  ;({ page: current, y: cursor } = ensureSpace(ctx, current, 40, cursor))
  cursor = drawSectionHeading(ctx, current, heading, PAGE.marginLeft, cursor)

  for (const item of items) {
    ;({ page: current, y: cursor } = ensureSpace(ctx, current, 24, cursor))
    current.drawText("•", {
      x: PAGE.marginLeft,
      y: cursor,
      size: 10,
      font: ctx.fonts.bold,
      color: rgb(PDF_COLORS.primaryBlue.r, PDF_COLORS.primaryBlue.g, PDF_COLORS.primaryBlue.b),
    })
    cursor = drawWrappedText({
      page: current,
      text: item,
      x: PAGE.marginLeft + 12,
      y: cursor,
      maxWidth: CONTENT_WIDTH - 12,
      size: 9,
      font: ctx.fonts.regular,
      color: rgb(PDF_COLORS.body.r, PDF_COLORS.body.g, PDF_COLORS.body.b),
      lineHeight: 12,
    })
    cursor -= 4
  }

  return { page: current, y: cursor - 8 }
}

function drawParagraphSection(
  ctx: PdfContext,
  page: PDFPage,
  y: number,
  heading: string,
  body: string
): { page: PDFPage; y: number } {
  let current = page
  let cursor = y

  ;({ page: current, y: cursor } = ensureSpace(ctx, current, 40, cursor))
  cursor = drawSectionHeading(ctx, current, heading, PAGE.marginLeft, cursor)
  ;({ page: current, y: cursor } = ensureSpace(ctx, current, 30, cursor))

  cursor = drawWrappedText({
    page: current,
    text: body,
    x: PAGE.marginLeft,
    y: cursor,
    maxWidth: CONTENT_WIDTH,
    size: 10,
    font: ctx.fonts.regular,
    color: rgb(PDF_COLORS.body.r, PDF_COLORS.body.g, PDF_COLORS.body.b),
  })

  return { page: current, y: cursor - 12 }
}

export async function generateInvestorCharterPdf(): Promise<Uint8Array> {
  const ctx = await createPdfContext(DOCUMENT_TITLE)

  let page = addPage(ctx)
  let y = CONTENT_TOP

  // Title
  page.drawText(INVESTOR_CHARTER_META.title, {
    x: PAGE.marginLeft,
    y,
    size: 18,
    font: ctx.fonts.bold,
    color: rgb(PDF_COLORS.primaryBlue.r, PDF_COLORS.primaryBlue.g, PDF_COLORS.primaryBlue.b),
  })
  y -= 20

  y = drawWrappedText({
    page,
    text: INVESTOR_CHARTER_META.subtitle,
    x: PAGE.marginLeft,
    y,
    maxWidth: CONTENT_WIDTH,
    size: 10,
    font: ctx.fonts.regular,
    color: rgb(PDF_COLORS.body.r, PDF_COLORS.body.g, PDF_COLORS.body.b),
  })
  y -= 14

  // Mission
  ;({ page, y } = drawParagraphSection(
    ctx,
    page,
    y,
    "Our Mission to Our Investors",
    `As a SEBI-registered Research Analyst, ${DOCUMENT_BRAND.companyName} is committed to providing you with unbiased, high-quality research and advice to help you make informed investment decisions. This Investor Charter outlines our commitment to transparency, fairness, and ethical conduct.`
  ))

  // Rights
  ;({ page, y } = drawBulletList(ctx, page, y, "A. Rights of Investors", INVESTOR_RIGHTS))

  // Responsibilities
  ;({ page, y } = drawBulletList(
    ctx,
    page,
    y,
    "B. Responsibilities of Investors",
    INVESTOR_RESPONSIBILITIES
  ))

  // Grievance Mechanism
  ;({ page, y } = drawParagraphSection(
    ctx,
    page,
    y,
    "C. Investor Grievance Mechanism",
    GRIEVANCE_MECHANISM
  ))

  // Mandatory Links
  ;({ page, y } = drawParagraphSection(
    ctx,
    page,
    y,
    "D. Mandatory Links",
    MANDATORY_LINKS
  ))

  // Regulatory resource links
  ;({ page, y } = ensureSpace(ctx, page, 50, y))
  y = drawSectionHeading(ctx, page, "Regulatory Resources", PAGE.marginLeft, y)

  drawLinkText({
    ctx,
    page,
    text: "SEBI SCORES — https://scores.sebi.gov.in/",
    x: PAGE.marginLeft,
    y,
    size: 10,
    uri: "https://scores.sebi.gov.in/",
  })
  y -= 16

  drawLinkText({
    ctx,
    page,
    text: "SMART ODR — https://smartodr.in/",
    x: PAGE.marginLeft,
    y,
    size: 10,
    uri: "https://smartodr.in/",
  })

  return finalizePdf(ctx)
}
