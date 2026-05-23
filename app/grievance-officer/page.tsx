'use client';

import { Download, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export default function CompliancePage() {
  const handleDownload = () => {
    // Create a sample document for download
    const docContent = `
COMPLIANCE OFFICER AND GRIEVANCE REDRESSAL DETAILS

Dear Investor,

In case of any grievance/complaint against the research analyst:
Please Contact compliance Officer of the research analyst

Compliance Officer Details:
Name: Ashok Bhandari
Address: L2D Kanha Complex, Plot No. 6/161, Sec 2 Rajinder Nagar Sahibabad, Ghaziabad UP 201005
Email: ashokbhandari74@gmail.com
Phone: 9773578026

For grievances with SEBI:
Website: http://scores.gov.in
Toll-free Helpline: 1800227575/18002667575
    `;
    
    const blob = new Blob([docContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'officer.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-6">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Compliance Officer & Grievance Redressal
          </h1>
          <p className="text-lg text-body-muted max-w-2xl mx-auto">
            Professional support for investor queries and complaint resolution
          </p>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Formal Address Section */}
          <div className="bg-blue-600 text-white px-8 py-8">
            <h2 className="text-2xl font-semibold mb-4">Dear Investor,</h2>
            <p className="text-slate-100 text-lg leading-relaxed">
              We are committed to providing you with the highest standards of service and transparency. 
              Your concerns are important to us and we ensure prompt resolution of all grievances.
            </p>
          </div>

          {/* Main Statement */}
          <div className="px-8 py-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <ExternalLink className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Grievance Resolution Process
                </h3>
                <p className="text-gray-700 text-lg">
                  <strong>In case of any grievance/complaint against the research analyst:</strong>
                  <br />
                  Please contact the Compliance Officer of the research analyst
                </p>
              </div>
            </div>
          </div>

          {/* Compliance Officer Details */}
          <div className="px-8 py-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
              Compliance Officer Details
            </h3>
            
            <div className="bg-gray-50 rounded-xl p-8 mb-8">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-lg">AB</span>
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-gray-900">Ashok Bhandari</h4>
                <p className="text-gray-600">Compliance Officer</p>
              </div>
              
              <div className="grid md:grid-cols-1 gap-6">
                <div className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-sm">
                  <MapPin className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-gray-900 mb-1">Address</p>
                    <p className="text-gray-700">
                      L2D Kanha Complex, Plot No. 6/161,<br />
                      Sec 2 Rajinder Nagar Sahibabad,<br />
                      Ghaziabad UP 201005
                    </p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm">
                    <Mail className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900 mb-1">Email</p>
                      <a 
                        href="mailto:ashokbhandari74@gmail.com" 
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        ashokbhandari74@gmail.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm">
                    <Phone className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900 mb-1">Phone</p>
                      <a 
                        href="tel:+919773578026" 
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        +91 97735 78026
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SEBI Grievance Section */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <svg className="w-6 h-6 text-amber-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                SEBI Grievance Redressal
              </h4>
              <p className="text-gray-700 mb-4">
                For additional support, you can also lodge your grievance directly with SEBI:
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <ExternalLink className="w-5 h-5 text-amber-600" />
                  <div>
                    <p className="font-medium text-gray-900">Online Portal</p>
                    <a 
                      href="http://scores.gov.in" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      scores.gov.in
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-amber-600" />
                  <div>
                    <p className="font-medium text-gray-900">Toll-free Helpline</p>
                    <div className="space-y-1">
                      <a href="tel:1800227575" className="block text-blue-600 hover:text-blue-800 transition-colors">
                        1800 22 7575
                      </a>
                      <a href="tel:18002667575" className="block text-blue-600 hover:text-blue-800 transition-colors">
                        1800 266 7575
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Download Button */}
            {/* <div className="text-center">
              <button
                onClick={handleDownload}
                className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform transition-all duration-200 hover:scale-105"
              >
                <Download className="w-5 h-5 mr-3" />
                Download Documentation
              </button>
              <p className="text-sm text-gray-500 mt-3">
                Download complete compliance officer details for your records
              </p>
            </div> */}
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-8 text-gray-600">
          <p className="text-sm">
            This information is maintained in accordance with regulatory requirements and is updated regularly.
          </p>
        </div>
      </div>
    </div>
  );
}