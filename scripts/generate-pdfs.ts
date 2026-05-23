import fs from "fs"
import path from "path"
import {
  generateGrievanceRedressalMatrixPdf,
  generateInvestorCharterPdf,
  generateMandatoryDisclosureRegulationPdf,
} from "../lib/documents/pdf"

const OUTPUT_DIR = path.join(process.cwd(), "public", "documents")

const FILES = [
  {
    filename: "Grievance_Redressal_Matrix.pdf",
    generate: generateGrievanceRedressalMatrixPdf,
  },
  {
    filename: "Investor_Charter.pdf",
    generate: generateInvestorCharterPdf,
  },
  {
    filename: "Mandatory_Disclosure_Regulation1.pdf",
    generate: generateMandatoryDisclosureRegulationPdf,
  },
  /** Legacy filenames referenced in older links */
  { filename: "redressel.pdf", generate: generateGrievanceRedressalMatrixPdf },
  { filename: "disclosure.pdf", generate: generateMandatoryDisclosureRegulationPdf },
] as const

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true })

  for (const { filename, generate } of FILES) {
    const bytes = await generate()
    const outPath = path.join(OUTPUT_DIR, filename)
    fs.writeFileSync(outPath, bytes)
    console.log(`Wrote ${outPath} (${bytes.length} bytes)`)
  }
}

main().catch((error) => {
  console.error("PDF generation failed:", error)
  process.exit(1)
})
