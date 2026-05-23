// also a good footer

// import Link from "next/link"
// import { Linkedin, Mail, Phone} from "lucide-react"

// // Mock colors component for demo
// const TheseColors = {
//   FooterBG: '#f8f9fa'
// }

// export default function Footer() {
//   return (
//     <footer className="border-t border-gray-200" style={{backgroundColor: TheseColors.FooterBG}}>
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Main horizontal container */}
//         <div className="flex flex-wrap items-center justify-between gap-6 lg:gap-8">
          
//           {/* Logo and Mission */}
//           <div className="flex flex-col space-y-1">
//             <div className="text-xl font-bold text-dark-gray font-heading">Ashok Bhandari</div>
//             <p className="text-xs text-dark-gray max-w-xs">Empowering your financial journey with data-driven insights.</p>
//           </div>

//           {/* Quick Links */}
//           <div className="flex items-center space-x-6">
//             <Link href="/" className="text-sm text-dark-gray hover:text-primary-blue transition-colors">
//               Home
//             </Link>
//             <Link href="/about" className="text-sm text-dark-gray hover:text-primary-blue transition-colors">
//               About
//             </Link>
//             <Link href="/services" className="text-sm text-dark-gray hover:text-primary-blue transition-colors">
//               Services
//             </Link>
//             <Link href="/contact" className="text-sm text-dark-gray hover:text-primary-blue transition-colors">
//               Contact
//             </Link>
//           </div>
          
//           {/* Connect */}
//           <div className="flex items-center space-x-4">
//             <Link
//               href="mailto:ashokbhandari74@gmail.com"
//               className="flex items-center space-x-1 text-sm text-dark-gray hover:text-primary-blue transition-colors"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <Mail size={14} />
//               <span className="hidden sm:inline">ashokbhandari74@gmail.com</span>
//             </Link>

//             <Link
//               href="tel:+919876543210"
//               className="flex items-center space-x-1 text-sm text-dark-gray hover:text-primary-blue transition-colors"
//             >
//               <Phone size={14} />
//               <span className="hidden sm:inline">+91 98765 43210</span>
//             </Link>
//           </div>
          
//           {/* Regulatory Links */}
//           <div className="flex items-center space-x-4">
//             <Link 
//               href="https://scores.sebi.gov.in/" 
//               className="text-sm text-dark-gray hover:text-primary-blue transition-colors"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               SEBI SCORES
//             </Link>
//             <Link 
//               href="https://smartodr.in/" 
//               className="text-sm text-dark-gray hover:text-primary-blue transition-colors"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               SMART ODR
//             </Link>
//           </div>
          
//           {/* Compliance */}
//           <div className="flex items-center space-x-4">
//             <Link href="/disclaimer" className="text-sm text-dark-gray hover:text-primary-blue transition-colors">
//               Disclaimer
//             </Link>
//             <Link href="/grievance-details" className="text-sm text-dark-gray hover:text-primary-blue transition-colors">
//               Grievance Details
//             </Link>
//             <Link href="/mandatory-disclosure" className="text-sm text-dark-gray hover:text-primary-blue transition-colors">
//               Mandatory Disclosure
//             </Link>
//           </div>
//         </div>

//         {/* Registration info and Copyright - Second row */}
//         <div className="mt-6 pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-dark-gray">
//           <p>
//             Ashok Bhandari, SEBI Registered Research Analyst, Registration No: [INH000019549]
//           </p>
//           <p>
//             &copy; {new Date().getFullYear()} Ashok Bhandari. All rights reserved.
//           </p>
//         </div>
//       </div>
//     </footer>
//   )
// }


















// my one
import Link from "next/link"
import { Linkedin, Mail, Phone} from "lucide-react"

// Mock colors component for demo
const TheseColors = {
  FooterBG: '#E8FCEB'
}

export default function Footer() {
  return (
    <footer className=" border-t border-gray-200" style={{backgroundColor:TheseColors.FooterBG}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Column 1: Logo and Mission */}
          <div className="space-y-4">
            <div className="text-xl font-bold text-dark-gray font-heading">Ashok Bhandari</div>
            <p className="text-sm text-dark-gray">Empowering your financial journey with data-driven insights.</p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-dark-gray font-heading">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/" className="block text-sm text-dark-gray hover:text-primary-blue transition-colors">
                Home
              </Link>
              <Link href="/about" className="block text-sm text-dark-gray hover:text-primary-blue transition-colors">
                About
              </Link>
              <Link href="/services" className="block text-sm text-dark-gray hover:text-primary-blue transition-colors">
                Services
              </Link>
              <Link href="/contact" className="block text-sm text-dark-gray hover:text-primary-blue transition-colors">
                Contact
              </Link>
            </div>
          </div>
          
          {/* Column 3: Connect */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-dark-gray font-heading">Connect</h3>
            {/* Email Link */}
            <Link
              href="mailto:ashokbhandari74@gmail.com"
              className="flex items-center space-x-2 text-sm text-dark-gray hover:text-primary-blue transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Mail size={16} />
              <span>ashokbhandari74@gmail.com</span>
            </Link>

            {/* Phone Link */}
            <Link
              href="tel:+919876543210"
              className="flex items-center space-x-2 text-sm text-dark-gray hover:text-primary-blue transition-colors"
            >
              <Phone size={16} />
              <span>+91 9773578026</span>
            </Link>
          </div>
          
          {/* Column 4: Regulatory Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-dark-gray font-heading">Regulatory Links</h3>
            <div className="space-y-2">
                <Link 
                    href="https://scores.sebi.gov.in/" 
                    className="block text-sm text-dark-gray hover:text-primary-blue transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    SEBI SCORES
                </Link>
                <Link 
                    href="https://smartodr.in/" 
                    className="block text-sm text-dark-gray hover:text-primary-blue transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    SMART ODR
                </Link>
            </div>
          </div>
          
          {/* Column 5: Compliance */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-dark-gray font-heading">Compliance</h3>
            <p className="text-sm text-dark-gray">
              Ashok Bhandari, SEBI Registered Research Analyst, Registration No: [INH000019549]
            </p>
            <Link href="/disclaimer" className="block text-sm text-dark-gray hover:text-primary-blue transition-colors">
              Disclaimer
            </Link>
            <Link href="/grievance-officer" className="block text-sm text-dark-gray hover:text-primary-blue transition-colors">
              Grievance Details
            </Link>
            <Link href="/mandatory-disclosure" className="block text-sm text-dark-gray hover:text-primary-blue transition-colors">
              Mandatory Disclosure
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-sm text-dark-gray border-t pt-4 border-gray-200">
          <p>
            &copy; {new Date().getFullYear()} Ashok Bhandari. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}