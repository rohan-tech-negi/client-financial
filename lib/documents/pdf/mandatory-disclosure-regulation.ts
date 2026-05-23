import { rgb, PDFPage } from "pdf-lib"
import { DOCUMENT_BRAND, PDF_COLORS } from "../brand"
import {
  COMPENSATION_DISCLOSURES,
  DEFINITION_TERMS,
  MANDATORY_DISCLOSURE_META,
  OWNERSHIP_DISCLOSURES,
} from "../data/mandatory-disclosure"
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

const DOCUMENT_TITLE = "Mandatory Disclosure Regulation 1"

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

function drawIntro(ctx: PdfContext, page: PDFPage): number {
  let y = CONTENT_TOP

  page.drawText("Mandatory Disclosure", {
    x: PAGE.marginLeft,
    y,
    size: 18,
    font: ctx.fonts.bold,
    color: rgb(PDF_COLORS.primaryBlue.r, PDF_COLORS.primaryBlue.g, PDF_COLORS.primaryBlue.b),
  })
  y -= 20

  page.drawText(MANDATORY_DISCLOSURE_META.regulationLabel, {
    x: PAGE.marginLeft,
    y,
    size: 11,
    font: ctx.fonts.bold,
    color: rgb(PDF_COLORS.link.r, PDF_COLORS.link.g, PDF_COLORS.link.b),
  })
  y -= 18

  y = drawWrappedText({
    page,
    text: MANDATORY_DISCLOSURE_META.subtitle,
    x: PAGE.marginLeft,
    y,
    maxWidth: CONTENT_WIDTH,
    size: 10,
    font: ctx.fonts.regular,
    color: rgb(PDF_COLORS.body.r, PDF_COLORS.body.g, PDF_COLORS.body.b),
  })

  return y - 14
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

function drawContactBlock(ctx: PdfContext, page: PDFPage, y: number): { page: PDFPage; y: number } {
  let current = page
  let cursor = y

  ;({ page: current, y: cursor } = ensureSpace(ctx, current, 80, cursor))
  cursor = drawSectionHeading(ctx, current, "Contact Information", PAGE.marginLeft, cursor)

  drawLinkText({
    ctx,
    page: current,
    text: `Phone: ${DOCUMENT_BRAND.phone}`,
    x: PAGE.marginLeft,
    y: cursor,
    size: 10,
    uri: `tel:+91${DOCUMENT_BRAND.phone}`,
  })
  cursor -= 14

  drawLinkText({
    ctx,
    page: current,
    text: `Email: ${DOCUMENT_BRAND.email}`,
    x: PAGE.marginLeft,
    y: cursor,
    size: 10,
    uri: `mailto:${DOCUMENT_BRAND.email}`,
  })
  cursor -= 14

  cursor = drawWrappedText({
    page: current,
    text: `Address: ${DOCUMENT_BRAND.address}`,
    x: PAGE.marginLeft,
    y: cursor,
    maxWidth: CONTENT_WIDTH,
    size: 10,
    font: ctx.fonts.regular,
    color: rgb(PDF_COLORS.body.r, PDF_COLORS.body.g, PDF_COLORS.body.b),
  })

  return { page: current, y: cursor - 12 }
}

export async function generateMandatoryDisclosureRegulationPdf(): Promise<Uint8Array> {
  const ctx = await createPdfContext(DOCUMENT_TITLE)

  let page = addPage(ctx)
  let y = drawIntro(ctx, page)

  ;({ page, y } = drawParagraphSection(
    ctx,
    page,
    y,
    "About Myself",
    `I am ${DOCUMENT_BRAND.companyName}, a SEBI Registered research analyst (${DOCUMENT_BRAND.registration}) and BSE Enlistment number ${DOCUMENT_BRAND.bseEnlistment}. I also hold these qualifications – M.com, MBA Finance.`
  ))

  ;({ page, y } = drawParagraphSection(
    ctx,
    page,
    y,
    "About My Business Activity",
    "Research Analyst"
  ))

  ;({ page, y } = drawParagraphSection(
    ctx,
    page,
    y,
    "Disciplinary History",
    "There is no disciplinary history, pending orders, or outstanding litigations against me as a research analyst."
  ))

  ;({ page, y } = drawParagraphSection(
    ctx,
    page,
    y,
    "Terms And Conditions For Research Report",
    "Details of associates employed by the Research Analyst (as applicable)."
  ))

  ;({ page, y } = drawBulletList(
    ctx,
    page,
    y,
    "Ownership and material conflicts of interest",
    OWNERSHIP_DISCLOSURES
  ))

  ;({ page, y } = drawBulletList(
    ctx,
    page,
    y,
    "Receipt of compensation",
    COMPENSATION_DISCLOSURES
  ))

  ;({ page, y } = drawParagraphSection(
    ctx,
    page,
    y,
    "General Disclosure",
    "I do not serve as an officer, director, or employee of any subject company covered in my research reports. I may use artificial intelligence tools to collect, analyze, and summarize publicly available data for research purposes. All AI-assisted analysis is reviewed and verified before publication."
  ))

  ;({ page, y } = ensureSpace(ctx, page, 60, y))
  y = drawSectionHeading(ctx, page, "Definitions of Terms Used", PAGE.marginLeft, y)

  for (const def of DEFINITION_TERMS) {
    ;({ page, y } = ensureSpace(ctx, page, 36, y))
    page.drawText(def.term, {
      x: PAGE.marginLeft,
      y,
      size: 10,
      font: ctx.fonts.bold,
      color: rgb(PDF_COLORS.link.r, PDF_COLORS.link.g, PDF_COLORS.link.b),
    })
    y -= 14
    y = drawWrappedText({
      page,
      text: def.definition,
      x: PAGE.marginLeft,
      y,
      maxWidth: CONTENT_WIDTH,
      size: 9,
      font: ctx.fonts.regular,
      color: rgb(PDF_COLORS.body.r, PDF_COLORS.body.g, PDF_COLORS.body.b),
    })
    y -= 10
  }

  ;({ page, y } = drawContactBlock(ctx, page, y))

  ;({ page, y } = drawParagraphSection(
    ctx,
    page,
    y,
    "Market Risk Warning",
    "Investments in securities market are subject to market risks. Please read all scheme/offer related documents carefully before investing."
  ))

  ;({ page, y } = drawParagraphSection(
    ctx,
    page,
    y,
    "SEBI Registration Disclaimer",
    "SEBI registration does not guarantee performance of the research analyst or provide any assurance of returns to investors. Past performance is not indicative of future results."
  ))

  return finalizePdf(ctx)
}
