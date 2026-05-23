"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Phone, Mail, MapPin, Clock, AlertCircle } from "lucide-react";
import { GRIEVANCE_MATRIX_ROWS } from "@/lib/documents/data/grievance-matrix";
import { downloadPdf, PDF_PATHS } from "@/lib/documents/paths";

export default function GrievanceMatrix() {
  const handleDownload = () => {
    downloadPdf(PDF_PATHS.grievanceRedressalMatrix, "Grievance_Redressal_Matrix.pdf");
  };

  const escalationData = GRIEVANCE_MATRIX_ROWS;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Grievance Redressal Matrix
          </h1>
          <p className="text-lg text-body-muted max-w-3xl mx-auto">
            Our structured escalation process ensures your concerns are addressed promptly and effectively through the appropriate channels.
          </p>
        </div>

        {/* Main Content Card */}
        <Card className="shadow-2xl border-0 overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
            <CardTitle className="text-2xl font-bold flex items-center gap-3">
              <AlertCircle className="w-8 h-8" />
              Escalation Matrix & Contact Details
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-0">
            {/* Desktop Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="text-left p-4 font-semibold text-gray-900 border-r border-gray-200">
                      Details of Designation
                    </th>
                    <th className="text-left p-4 font-semibold text-gray-900 border-r border-gray-200">
                      Contact Person Name
                    </th>
                    <th className="text-left p-4 font-semibold text-gray-900 border-r border-gray-200">
                      Address
                    </th>
                    <th className="text-left p-4 font-semibold text-gray-900 border-r border-gray-200">
                      Contact No.
                    </th>
                    <th className="text-left p-4 font-semibold text-gray-900 border-r border-gray-200">
                      Email-ID
                    </th>
                    <th className="text-left p-4 font-semibold text-gray-900">
                      Working Hours
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {escalationData.map((item, index) => (
                    <tr key={index} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}>
                      <td className="p-4 font-medium text-gray-900 border-r border-gray-200">
                        {item.designation}
                      </td>
                      <td className="p-4 text-gray-700 border-r border-gray-200">
                        {item.name}
                      </td>
                      <td className="p-4 text-gray-700 border-r border-gray-200 max-w-xs">
                        {item.address}
                      </td>
                      <td className="p-4 text-gray-700 border-r border-gray-200">
                        {item.contact}
                      </td>
                      <td className="p-4 text-gray-700 border-r border-gray-200">
                        {item.email}
                      </td>
                      <td className="p-4 text-gray-700">
                        {item.hours}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden p-6 space-y-6">
              {escalationData.map((item, index) => (
                <Card key={index} className="border border-gray-200 shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                      {item.designation}
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Name: </span>
                          <span className="text-gray-700">{item.name}</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="w-6 h-6 text-gray-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium text-gray-900">Address: </span>
                          <span className="text-gray-700">{item.address}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-6 h-6 text-gray-600 flex-shrink-0" />
                        <div>
                          <span className="font-medium text-gray-900">Contact: </span>
                          <span className="text-gray-700">{item.contact}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="w-6 h-6 text-gray-600 flex-shrink-0" />
                        <div>
                          <span className="font-medium text-gray-900">Email: </span>
                          <span className="text-gray-700">{item.email}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-6 h-6 text-gray-600 flex-shrink-0" />
                        <div>
                          <span className="font-medium text-gray-900">Hours: </span>
                          <span className="text-gray-700">{item.hours}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Important Notes */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border border-blue-200 bg-blue-50">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-blue-900 mb-2">Important Note</h3>
                  <p className="text-blue-800 text-sm">
                    For individual research analysts, the Compliance Officer and Principal Officer can be the same person as per SEBI regulations.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-green-200 bg-green-50">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <Download className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-green-900 mb-2">Download Document</h3>
                  <p className="text-green-800 text-sm mb-3">
                    Access the complete grievance redressal matrix document for detailed procedures.
                  </p>
                  <Button
                    onClick={handleDownload}
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <Download className="w-4 h-4 mr-2" aria-hidden="true" />
                    Download PDF
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer Instructions */}
        <Card className="mt-8 bg-gradient-to-r from-gray-100 to-gray-200 border-0">
          <CardContent className="p-8 text-center">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              Regulatory Compliance
            </h3>
            <p className="text-gray-700 max-w-4xl mx-auto">
              This grievance redressal matrix is displayed as per SEBI guidelines for Research Analysts. 
              It provides a clear escalation path for addressing investor concerns and complaints through proper channels. 
              All contact information is regularly updated to ensure accessibility and transparency.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}