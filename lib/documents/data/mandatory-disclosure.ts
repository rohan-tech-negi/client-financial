export const MANDATORY_DISCLOSURE_META = {
  regulationLabel: "Under Regulation 19",
  subtitle:
    "Complete regulatory disclosures as required by SEBI for Research Analysts, ensuring transparency and compliance.",
} as const

export const OWNERSHIP_DISCLOSURES = [
  "I/we or our associates or relatives do not have any financial interest or ownership in the subject company",
  "I/we or our associates or relatives do not have actual/beneficial ownership of 1% or more in the subject company",
  "I/we or our associates or relatives do not have any other material conflict of interest at the time of publication of research report",
  "I/we or our associates or relatives have not received any compensation from the subject company in the past twelve months",
  "I/we or our associates or relatives have not managed or co-managed public offering of securities for the subject company in the past twelve months",
] as const

export const COMPENSATION_DISCLOSURES = [
  "Investment Banking compensation: Not received in the past twelve months",
  "Non-investment banking compensation: Not received in the past twelve months",
  "Other compensation: Not received in the past twelve months",
  "Compensation for products and services other than investment banking: Not received",
  "Any other material conflict of interest: None declared",
] as const

export const DEFINITION_TERMS = [
  {
    term: "Buy",
    definition:
      "The stock is expected to deliver more than 15% returns over the next 12 months",
  },
  {
    term: "Sell / Target",
    definition:
      "The stock is expected to deliver negative returns or underperform the market over the next 12 months",
  },
  {
    term: "Hold",
    definition:
      "The stock is expected to deliver returns in the range of 5-15% over the next 12 months",
  },
  {
    term: "Stop Loss Price",
    definition:
      "A predetermined price level at which a position should be closed to limit losses",
  },
] as const
