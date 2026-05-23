// import React from 'react'
// import { 
//   FileText, 
//   Download, 
//   Shield, 
//   CheckCircle, 
//   TrendingUp, 
//   BarChart3, 
//   ChartLine, 
//   Briefcase, 
//   ArrowRight,
//   AlertCircle,
//   Eye
// } from "lucide-react";
// import TheseColors from './colors/Colors';
// import Link from 'next/link';

// const AboutMe = () => {
//   // Handle PDF download
//   const handleDownload = () => {
//     // Replace 'agreement.pdf' with your actual PDF file path
//     const pdfUrl = './agreement.pdf';
//     const link = document.createElement('a');
//     link.href = pdfUrl;
//     link.download = 'Investment_Agreement.pdf';
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <div className="pt-[40px] flex items-center justify-center min-h-[20vh] pb-[40px]" 
//          style={{backgroundColor: TheseColors.Background}}>
//       <div className="relative bg-gradient-to-br from-primary-blue via-primary-blue/95 to-green-600 rounded-3xl p-8 md:p-10 overflow-hidden max-w-4xl w-full">
        
//         {/* Background Pattern */}
//         <div className="absolute inset-0 opacity-10">
//           <div className="absolute top-4 left-4">
//             <Shield size={80} className="text-white/20" />
//           </div>
//           <div className="absolute top-10 right-10">
//             <FileText size={60} className="text-white/20" />
//           </div>
//           <div className="absolute bottom-8 left-16">
//             <CheckCircle size={50} className="text-white/20" />
//           </div>
//           <div className="absolute bottom-4 right-4">
//             <Briefcase size={70} className="text-white/20" />
//           </div>
//         </div>
         
//         {/* Floating Elements */}
//         <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
//         <div className="absolute -bottom-20 -left-20 w-32 h-32 bg-green-400/20 rounded-full blur-2xl"></div>
         
//         <div className="relative z-10 text-center max-w-3xl mx-auto">
//           <div className="mb-4">
//             <FileText className="w-16 h-16 text-white/90 mx-auto" />
//           </div>
          
//           <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
//             Regulatory Documents & Complain
//           </h3>
                       
//           <p className="text-blue-100 leading-relaxed mb-8 max-w-2xl mx-auto">
//             As a SEBI Registered Research Analyst, we maintain full transparency through our 
//             investment agreement and regulatory compliance data. Access our documents to understand 
//             our framework and commitment to regulatory standards.
//           </p>
           
//           <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
//             {/* PDF Download Button */}
//             <button
//               onClick={handleDownload}
//               className="group bg-white text-primary-blue px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl"
//             >
//               <Download className="w-4 h-4" />
//               <span>Download Agreement</span>
//               <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//             </button>

//             {/* Compliance Data Button */}
//             <Link
//   href="/compliance"
//   className="group bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl"
// >
//   <Eye className="w-4 h-4" />
//   <span>View Complain Data</span>
//   <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
// </Link>

//           </div>

//           {/* Features Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-white/90 text-sm">
//             <div className="flex items-center justify-center space-x-2">
//               <Shield className="w-4 h-4 text-emerald-200" />
//               <span>Secure & Legal</span>
//             </div>
//             <div className="flex items-center justify-center space-x-2">
//               <FileText className="w-4 h-4 text-emerald-200" />
//               <span>Complete Terms</span>
//             </div>
//             <div className="flex items-center justify-center space-x-2">
//               <CheckCircle className="w-4 h-4 text-emerald-200" />
//               <span>SEBI Compliant</span>
//             </div>
//             <div className="flex items-center justify-center space-x-2">
//               <AlertCircle className="w-4 h-4 text-emerald-200" />
//               <span>Transparent Data</span>
//             </div>
//           </div>

//           {/* Regulatory Notice */}
//           <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
//             <p className="text-white/80 text-xs leading-relaxed">
//               <strong>Regulatory Disclosure:</strong> All documents and compliance data are maintained 
//               as per SEBI guidelines for Research Analysts. The complaint data is updated monthly 
//               and reflects our commitment to transparent investor relations.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default AboutMe



import React from 'react'
import { 
  FileText, 
  Download, 
  Shield, 
  CheckCircle, 
  TrendingUp, 
  BarChart3, 
  ChartLine, 
  Briefcase, 
  ArrowRight,
  AlertCircle,
  Eye,
  Users,
  Scale,
  FileCheck
} from "lucide-react";
import TheseColors from './colors/Colors';
import Link from 'next/link';

const AboutMe = () => {
  // Handle PDF download
  const handleDownload = () => {
    // Replace 'agreement.pdf' with your actual PDF file path
    const pdfUrl = './agreement.pdf';
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = 'Investment_Agreement.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="pt-[40px] flex items-center justify-center min-h-[20vh] pb-[40px]" 
         style={{backgroundColor: TheseColors.Background}}>
      <div className="relative bg-gradient-to-br from-primary-blue via-primary-blue/95 to-green-600 rounded-3xl p-8 md:p-12 overflow-hidden max-w-7xl w-full mx-4">
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-4">
            <Shield size={80} className="text-white/20" />
          </div>
          <div className="absolute top-10 right-10">
            <FileText size={60} className="text-white/20" />
          </div>
          <div className="absolute bottom-8 left-16">
            <CheckCircle size={50} className="text-white/20" />
          </div>
          <div className="absolute bottom-4 right-4">
            <Briefcase size={70} className="text-white/20" />
          </div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <Scale size={120} className="text-white/10" />
          </div>
        </div>
         
        {/* Floating Elements */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-20 -left-20 w-32 h-32 bg-green-400/20 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 -left-10 w-24 h-24 bg-blue-300/20 rounded-full blur-xl"></div>
        <div className="absolute top-1/4 -right-10 w-36 h-36 bg-white/10 rounded-full blur-2xl"></div>
         
        <div className="relative z-10 text-center max-w-6xl mx-auto">
          <div className="mb-6">
            <FileText className="w-20 h-20 text-white/90 mx-auto" />
          </div>
          
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Regulatory Documents & Compliance
          </h3>
                       
          <p className="text-slate-100 leading-relaxed mb-10 max-w-4xl mx-auto text-lg">
            As a SEBI Registered Research Analyst, we maintain full transparency through our 
            investment agreement and regulatory compliance data. Access our documents to understand 
            our framework and commitment to regulatory standards.
          </p>
           
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 justify-center items-center mb-10 max-w-6xl mx-auto">
            {/* PDF Download Button */}
            <button
              type="button"
              onClick={handleDownload}
              className="group bg-white text-primary-blue px-6 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <Download className="w-5 h-5" aria-hidden="true" />
              <span className="text-sm">Download Agreement</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </button>

            {/* Compliance Data Button */}
            <Link
              href="/compliance"
              className="group bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <Eye className="w-5 h-5" aria-hidden="true" />
              <span className="text-sm">View Complaint Data</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>

            {/* Grievance Redressal Matrix */}
            <Link
              href="/grievance-matrix"
              className="group bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <Scale className="w-5 h-5" aria-hidden="true" />
              <span className="text-sm">Grievance Matrix</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>

            {/* Grievance Officer Detail */}
            <Link
              href="/grievance-officer"
              className="group bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <Users className="w-5 h-5" aria-hidden="true" />
              <span className="text-sm">Grievance Officer</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>

            {/* Mandatory Disclosure */}
            <Link
              href="/mandatory-disclosure"
              className="group bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <FileCheck className="w-5 h-5" aria-hidden="true" />
              <span className="text-sm">Mandatory Disclosure</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-white text-sm mb-8">
            <div className="flex items-center justify-center space-x-2">
              <Shield className="w-4 h-4 text-emerald-200" />
              <span>Secure & Legal</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <FileText className="w-4 h-4 text-emerald-200" />
              <span>Complete Terms</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <CheckCircle className="w-4 h-4 text-emerald-200" />
              <span>SEBI Compliant</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <AlertCircle className="w-4 h-4 text-emerald-200" />
              <span>Transparent Data</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Users className="w-4 h-4 text-emerald-200" />
              <span>Grievance Support</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Scale className="w-4 h-4 text-emerald-200" />
              <span>Regulatory Matrix</span>
            </div>
          </div>

          {/* Regulatory Notice */}
          <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
            <p className="text-slate-100 text-sm leading-relaxed">
              <strong>Regulatory Disclosure:</strong> All documents and compliance data are maintained 
              as per SEBI guidelines for Research Analysts. The complaint data is updated monthly 
              and reflects our commitment to transparent investor relations. Our grievance redressal 
              mechanism ensures timely resolution of investor concerns through proper regulatory channels.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutMe