export type GrievanceMatrixRow = {
  designation: string
  name: string
  address: string
  contact: string
  email: string
  hours: string
}

export const GRIEVANCE_MATRIX_ROWS: GrievanceMatrixRow[] = [
  {
    designation: "Customer Care",
    name: "TBD",
    address: "TBD",
    contact: "TBD",
    email: "TBD",
    hours: "TBD",
  },
  {
    designation: "Head of Customer Care",
    name: "TBD",
    address: "TBD",
    contact: "TBD",
    email: "TBD",
    hours: "TBD",
  },
  {
    designation: "Compliance Officer",
    name: "Ashok Bhandari",
    address:
      "L2D Kanha Complex, Plot No. 6/161 Sec 2, Rajinder Nagar, Sahibabad, Ghz. 201005",
    contact: "9773578026",
    email: "ashokbhandari74@gmail.com",
    hours: "9AM to 4PM",
  },
  {
    designation: "CEO",
    name: "TBD",
    address: "TBD",
    contact: "TBD",
    email: "TBD",
    hours: "TBD",
  },
  {
    designation: "Principal Officer",
    name: "Ashok Bhandari",
    address:
      "L2D Kanha Complex, Plot No. 6/161 Sec 2, Rajinder Nagar, Sahibabad, Ghz. 201005",
    contact: "9773578026",
    email: "ashokbhandari74@gmail.com",
    hours: "9AM to 4PM",
  },
]

export const GRIEVANCE_MATRIX_FOOTNOTES = {
  regulatory:
    "This grievance redressal matrix is displayed as per SEBI guidelines for Research Analysts. It provides a clear escalation path for addressing investor concerns and complaints through proper channels.",
  complianceNote:
    "For individual research analysts, the Compliance Officer and Principal Officer can be the same person as per SEBI regulations.",
  sebiPortal: "https://scores.sebi.gov.in/",
  smartOdr: "https://smartodr.in/",
} as const
