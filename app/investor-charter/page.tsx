'use client';

import { Download, FileText, BarChart2, Briefcase, TrendingUp, Handshake, ShieldCheck, UserCheck, Eye, HelpCircle } from "lucide-react"
import { useState } from "react"
import { downloadPdf, PDF_PATHS } from "@/lib/documents/paths"

export default function InvestorCharter() {
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownloadCharter = async () => {
    setIsDownloading(true)
    await downloadPdf(PDF_PATHS.investorCharter, "Investor_Charter.pdf")
    setTimeout(() => setIsDownloading(false), 1000)
  }

  const handleViewGrievanceMatrix = () => {
    downloadPdf(PDF_PATHS.grievanceRedressalMatrix, "Grievance_Redressal_Matrix.pdf")
  }

  return (
    <div className="min-h-screen bg-stone-50 mt-20">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-800 mb-6 flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-blue-800 mr-2" />
            Investor Charter
            <BarChart2 className="w-8 h-8 text-blue-800 ml-2" />
          </h1>
        </div>

        <div className="mb-12 relative">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
            <Briefcase className="w-6 h-6 text-blue-800 mr-2" />
            Our Mission to Our Investors
          </h3>
          <div className="bg-white p-8 rounded-lg shadow-sm border border-stone-200">
            <p className="text-slate-700 leading-relaxed text-lg">
              As a SEBI-registered Research Analyst, we are committed to providing you with unbiased, high-quality
              research and advice to help you make informed investment decisions. This Investor Charter outlines our
              commitment to transparency, fairness, and ethical conduct.
            </p>
          </div>
        </div>

        <div className="mb-12 relative">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
            <Handshake className="w-6 h-6 text-blue-800 mr-2" />
            A. Rights of Investors
          </h3>
          <div className="bg-white p-8 rounded-lg shadow-sm border border-stone-200">
            <ul className="space-y-4 text-slate-700 text-lg">
              <li className="flex items-start">
                <span className="font-semibold text-slate-800 mr-2">Right to Information:</span>
                You have the right to receive accurate and clear information about the research reports and
                recommendations we provide.
              </li>
              <li className="flex items-start">
                <span className="font-semibold text-slate-800 mr-2">Right to Fair Treatment:</span>
                You have the right to fair and equitable treatment, without any discrimination.
              </li>
              <li className="flex items-start">
                <span className="font-semibold text-slate-800 mr-2">Right to Transparency:</span>
                You have the right to be informed of any potential conflicts of interest that may arise.
              </li>
              <li className="flex items-start">
                <span className="font-semibold text-slate-800 mr-2">Right to Grievance Redressal:</span>
                You have the right to a proper and timely resolution of any complaints or grievances you may have.
              </li>
              <li className="flex items-start">
                <span className="font-semibold text-slate-800 mr-2">Right to Confidentiality:</span>
                Your personal and financial information will be kept confidential and will not be shared without your
                explicit consent.
              </li>
            </ul>
          </div>
        </div>

        <div className="mb-12 relative">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
            <ShieldCheck className="w-6 h-6 text-blue-800 mr-2" />
            B. Responsibilities of Investors
          </h3>
          <div className="bg-white p-8 rounded-lg shadow-sm border border-stone-200">
            <ul className="space-y-4 text-slate-700 text-lg">
              <li className="flex items-start">
                <span className="font-semibold text-slate-800 mr-2">Read and Understand Disclosures:</span>
                Please read and understand the mandatory disclosures, including any disclaimers and risk factors, before
                acting on any advice.
              </li>
              <li className="flex items-start">
                <span className="font-semibold text-slate-800 mr-2">Provide Accurate Information:</span>
                You are responsible for providing accurate and complete information about yourself when required.
              </li>
              <li className="flex items-start">
                <span className="font-semibold text-slate-800 mr-2">Inform Us of Changes:</span>
                Please inform us promptly of any changes to your contact details or other relevant information.
              </li>
              <li className="flex items-start">
                <span className="font-semibold text-slate-800 mr-2">Be Aware of Risks:</span>
                You should be aware that all investments in the securities market are subject to market risks, and we do
                not guarantee any returns on your investments.
              </li>
              <li className="flex items-start">
                <span className="font-semibold text-slate-800 mr-2">Report Unauthorized Activity:</span>
                You should immediately report any unauthorized or suspicious activity related to your account.
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mb-12 relative">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
            <HelpCircle className="w-6 h-6 text-blue-800 mr-2" />
            C. Investor Grievance Mechanism
          </h3>
          <div className="bg-white p-8 rounded-lg shadow-sm border border-stone-200">
            <p className="text-slate-700 leading-relaxed text-lg">
              For any complaints or grievances, please follow the steps outlined in our Grievance Redressal Matrix
              available on our website. You can also contact our Grievance Officer, whose details are provided on the
              website.
            </p>
          </div>
        </div>

        <div className="mb-12 relative">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
            <LinkIcon className="w-6 h-6 text-blue-800 mr-2" />
            D. Mandatory Links
          </h3>
          <div className="bg-white p-8 rounded-lg shadow-sm border border-stone-200">
            <p className="text-slate-700 leading-relaxed text-lg">
              For further recourse, you can file a complaint with SEBI through the SCORES website or use the Online
              Dispute Resolution (ODR) portal. Links to these websites are available in our website's footer.
            </p>
          </div>
        </div>

        <div className="text-center bg-white p-8 rounded-lg shadow-sm border border-stone-200">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={handleDownloadCharter}
              disabled={isDownloading}
              className="bg-blue-800 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-3 text-base font-medium rounded-md transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center justify-center"
            >
              <Download className="w-5 h-5 mr-2" aria-hidden="true" />
              {isDownloading ? 'Downloading...' : 'Download Charter'}
            </button>
            <button
              type="button"
              onClick={handleViewGrievanceMatrix}
              className="bg-blue-800 hover:bg-blue-700 text-white px-8 py-3 text-base font-medium rounded-md transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center justify-center"
            >
              <FileText className="w-5 h-5 mr-2" aria-hidden="true" />
              View Grievance Matrix
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function LinkIcon(props:any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  )
}