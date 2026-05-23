"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, User, Building, AlertTriangle, DollarSign, Shield, BookOpen, Phone, Mail } from "lucide-react";
import {
  COMPENSATION_DISCLOSURES,
  DEFINITION_TERMS,
  OWNERSHIP_DISCLOSURES,
} from "@/lib/documents/data/mandatory-disclosure";
import { downloadPdf, PDF_PATHS } from "@/lib/documents/paths";

export default function MandatoryDisclosure() {
  const handleDownload = () => {
    downloadPdf(PDF_PATHS.mandatoryDisclosureRegulation1, "Mandatory_Disclosure_Regulation1.pdf");
  };

  const ownershipDisclosures = OWNERSHIP_DISCLOSURES;
  const compensationDisclosures = COMPENSATION_DISCLOSURES;
  const definitions = DEFINITION_TERMS;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Mandatory Disclosure
          </h1>
          <p className="text-xl text-blue-600 font-semibold mb-2">Under Regulation 19</p>
          <p className="text-lg text-body-muted max-w-3xl mx-auto">
            Complete regulatory disclosures as required by SEBI for Research Analysts, ensuring transparency and compliance.
          </p>
        </div>

        {/* Download Button - Prominent */}
        <div className="text-center mb-12">
          <Button
            onClick={handleDownload}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <Download className="w-6 h-6 mr-3" aria-hidden="true" />
            Download Original Document
          </Button>
        </div>

        <div className="space-y-8">
          {/* About Myself */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <CardTitle className="flex items-center gap-3">
                <User className="w-6 h-6" />
                About Myself
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-gray-700 leading-relaxed">
                I am Ashok Bhandari, a SEBI Registered research analyst (INH000019549) and BSE Enlistment number 6490. 
                I also hold these qualifications – M.com, MBA Finance.
              </p>
            </CardContent>
          </Card>

          {/* Business Activity */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-600 to-green-700 text-white">
              <CardTitle className="flex items-center gap-3">
                <Building className="w-6 h-6" />
                About My Business Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-gray-700 text-lg font-medium">Research Analyst</p>
            </CardContent>
          </Card>

          {/* Disciplinary History */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-purple-600 to-purple-700 text-white">
              <CardTitle className="flex items-center gap-3">
                <Shield className="w-6 h-6" />
                Disciplinary History
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-gray-700 leading-relaxed">
                There is no disciplinary history, pending orders, or outstanding litigations against me as a research analyst.
              </p>
            </CardContent>
          </Card>

          {/* Terms and Conditions */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-orange-600 to-orange-700 text-white">
              <CardTitle className="flex items-center gap-3">
                <FileText className="w-6 h-6" />
                Terms And Conditions For Research Report
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-gray-700 leading-relaxed">
                <strong>Details of Associates:</strong> Mention the details of associate employed by RA (as applicable).
              </p>
            </CardContent>
          </Card>

          {/* Ownership Disclosure */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white">
              <CardTitle className="flex items-center gap-3">
                <DollarSign className="w-6 h-6" />
                Disclosure with regard to ownership and material conflicts of interest
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {ownershipDisclosures.map((disclosure, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-700">{disclosure}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Compensation Disclosure */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white">
              <CardTitle className="flex items-center gap-3">
                <DollarSign className="w-6 h-6" />
                Disclosure with regard to receipt of Compensation
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {compensationDisclosures.map((disclosure, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-700">{disclosure}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* General Disclosure */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-teal-600 to-teal-700 text-white">
              <CardTitle className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6" />
                General Disclosure
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <p className="text-gray-700">
                  I do not serve as an officer, director, or employee of any subject company covered in my research reports.
                </p>
                <p className="text-gray-700">
                  <strong>AI Tools Disclosure:</strong> I may use artificial intelligence tools to collect, analyze, and summarize 
                  publicly available data for research purposes. All AI-assisted analysis is reviewed and verified before publication.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Definitions */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-cyan-600 to-cyan-700 text-white">
              <CardTitle className="flex items-center gap-3">
                <BookOpen className="w-6 h-6" />
                Definitions of Terms Used
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {definitions.map((def, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold text-cyan-700 mb-2">{def.term}</h4>
                    <p className="text-gray-700 text-sm">{def.definition}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Additional Disclosures */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-gray-700 to-gray-800 text-white">
              <CardTitle className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6" />
                Additional Disclosures
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                  <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    Contact Information
                  </h4>
                  <p className="text-blue-700 mb-1">
                    <strong>Phone:</strong> 9773578026
                  </p>
                  <p className="text-blue-700 mb-1">
                    <strong>Email:</strong> ashokbhandari74@gmail.com
                  </p>
                  <p className="text-blue-700">
                    <strong>Address:</strong> L2D Kanha Complex, Plot No. 6/161 Sec 2, Rajinder Nagar, Sahibabad, Ghz. 201005
                  </p>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
                  <h4 className="font-bold text-yellow-800 mb-2">Market Risk Warning</h4>
                  <p className="text-yellow-700">
                    Investments in securities market are subject to market risks. Please read all scheme/offer related 
                    documents carefully before investing.
                  </p>
                </div>

                <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                  <h4 className="font-bold text-red-800 mb-2">SEBI Registration Disclaimer</h4>
                  <p className="text-red-700">
                    SEBI registration does not guarantee performance of the research analyst or provide any assurance 
                    of returns to investors. Past performance is not indicative of future results.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer Download */}
        <div className="text-center mt-12 p-8 bg-gradient-to-r from-blue-100 to-blue-200 rounded-2xl">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">Complete Documentation</h3>
          <p className="text-blue-800 mb-6 max-w-2xl mx-auto">
            For the complete and official version of all mandatory disclosures, please download the original document.
          </p>
          <Button
            onClick={handleDownload}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 font-semibold"
          >
            <Download className="w-5 h-5 mr-2" aria-hidden="true" />
            Download Full Document
          </Button>
        </div>
      </div>
    </div>
  );
}