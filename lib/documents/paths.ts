/** Public URLs for generated compliance PDFs (see `npm run generate-pdfs`). */
export const PDF_PATHS = {
  grievanceRedressalMatrix: "/documents/Grievance_Redressal_Matrix.pdf",
  investorCharter: "/documents/Investor_Charter.pdf",
  mandatoryDisclosureRegulation1: "/documents/Mandatory_Disclosure_Regulation1.pdf",
} as const

export async function downloadPdf(url: string, filename: string) {
  try {
    const response = await fetch(url)
    if (!response.ok) throw new Error(`Failed to fetch PDF: ${response.status}`)
    const arrayBuffer = await response.arrayBuffer()
    const blob = new Blob([arrayBuffer], { type: "application/pdf" })
    const blobUrl = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = blobUrl
    link.download = filename
    link.rel = "noopener"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(blobUrl)
  } catch {
    // Fallback: direct link download if fetch fails (e.g. CORS)
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    link.rel = "noopener"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}
