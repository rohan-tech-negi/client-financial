// "use client"

// import React, { useEffect, useState } from 'react'
// import TheseColors from '@/components/colors/Colors'
// import {
//   Table,
//   TableHeader,
//   TableRow,
//   TableHead,
//   TableBody,
//   TableCell,
// } from '@/components/ui/table'
// import { LineChart, BarChart, FileText, CalendarClock } from "lucide-react"

// export default function CompliancePage() {
//   const [isVisible, setIsVisible] = useState(false)
//   const [tablesVisible, setTablesVisible] = useState(false)

//   useEffect(() => {
//     const timer1 = setTimeout(() => setIsVisible(true), 100)
//     const timer2 = setTimeout(() => setTablesVisible(true), 300)
    
//     return () => {
//       clearTimeout(timer1)
//       clearTimeout(timer2)
//     }
//   }, [])

//   const monthlyData = [
//     {
//       srNo: 1,
//       receivedFrom: 'Directly from Investors',
//       pendingLastMonth: '0',
//       received: '0',
//       resolved: '0', // Added 'Resolved' column for clarity and compliance
//       totalPending: '0',
//       pendingOver3Months: '0',
//       avgResolutionTime: 'N.A.'
//     },
//     {
//       srNo: 2,
//       receivedFrom: 'SEBI (SCORES)',
//       pendingLastMonth: '0',
//       received: '0',
//       resolved: '0',
//       totalPending: '0',
//       pendingOver3Months: '0',
//       avgResolutionTime: 'N.A.'
//     },
//     {
//       srNo: 3,
//       receivedFrom: 'Other Sources (if any)',
//       pendingLastMonth: '0',
//       received: '0',
//       resolved: '0',
//       totalPending: '0',
//       pendingOver3Months: '0',
//       avgResolutionTime: 'N.A.'
//     },
//     {
//       srNo: 4,
//       receivedFrom: 'Grand Total',
//       pendingLastMonth: '0',
//       received: '0',
//       resolved: '0',
//       totalPending: '0',
//       pendingOver3Months: '0',
//       avgResolutionTime: 'N.A.'
//     }
//   ]

//   const historicalData = [
//     {
//       srNo: 1,
//       month: 'January, YYYY',
//       carriedForward: '0',
//       received: '0',
//       resolved: '0',
//       pending: '0'
//     },
//     {
//       srNo: 2,
//       month: 'February, YYYY',
//       carriedForward: '0',
//       received: '0',
//       resolved: '0',
//       pending: '0'
//     },
//     {
//       srNo: 3,
//       month: 'March, YYYY',
//       carriedForward: '0',
//       received: '0',
//       resolved: '0',
//       pending: '0'
//     },
//     {
//       srNo: 4,
//       month: 'April, YYYY',
//       carriedForward: '0',
//       received: '0',
//       resolved: '0',
//       pending: '0'
//     },
//     {
//       srNo: 5,
//       month: 'May, YYYY',
//       carriedForward: '0',
//       received: '0',
//       resolved: '0',
//       pending: '0'
//     },
//     {
//       srNo: 6,
//       month: 'June, YYYY',
//       carriedForward: '0',
//       received: '0',
//       resolved: '0',
//       pending: '0'
//     }
//   ]

//   return (
//     <div 
//       className="min-h-screen py-[90px] px-4 sm:px-6 lg:px-8 font-['Inter']"
//       style={{ backgroundColor: TheseColors.Background }}
//     >
//       <div className="max-w-4xl mx-auto">
//         <h1 
//           className={`text-4xl md:text-5xl font-bold text-center text-gray-900 mb-6 transition-all duration-700 ease-out ${
//             isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}
//           style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
//         >
//           Complaint Data
//         </h1>
//         <p className="text-center text-gray-700 text-sm mb-4">
//             (As per Securities and Exchange Board of India (Research Analysts) Regulations, 2014)
//         </p>

//         {/* Introductory and Disclaimer Section */}
//         <div 
//           className={`text-center text-gray-700 mb-12 px-4 transition-all duration-700 ease-out delay-150 ${
//             isVisible ? 'opacity-100' : 'opacity-0'
//           }`}
//         >
//           <p className="max-w-3xl mx-auto mb-4">
//             In compliance with SEBI regulations, we maintain full transparency regarding all client grievances. The tables below provide an overview of complaints received and their resolution status. This data is updated monthly to ensure our clients have access to the most current information.
//           </p>
//           <p className="text-sm font-medium text-gray-600">
//             Regulatory Disclosure: The complaint data is updated monthly, by the 7th of the next month from the close of the previous month.
//           </p>
//         </div>

//         <div 
//           className={`transition-all duration-700 ease-out delay-300 ${
//             tablesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}
//         >
//           <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6 text-center flex items-center justify-center">
//             <FileText className="w-6 h-6 mr-2 text-blue-800" />
//             Complaint Data for the month ending – February 2025
//           </h2>

//           <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-12">
//             <div className="overflow-x-auto">
//               <Table>
//                 <TableHeader>
//                   <TableRow className="bg-gray-50">
//                     <TableHead className="font-semibold text-gray-900 text-center py-4">Sr. no.</TableHead>
//                     <TableHead className="font-semibold text-gray-900 text-center py-4">Received from</TableHead>
//                     <TableHead className="font-semibold text-gray-900 text-center py-4">Pending at the end of last month</TableHead>
//                     <TableHead className="font-semibold text-gray-900 text-center py-4">Received</TableHead>
//                     <TableHead className="font-semibold text-gray-900 text-center py-4">Resolved*</TableHead>
//                     <TableHead className="font-semibold text-gray-900 text-center py-4">Total Pending</TableHead>
//                     <TableHead className="font-semibold text-gray-900 text-center py-4">Pending complaints &gt;3months</TableHead>
//                     <TableHead className="font-semibold text-gray-900 text-center py-4">Average Resolution time (in days)</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {monthlyData.map((row, index) => (
//                     <TableRow key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
//                       <TableCell className="text-center py-4 font-medium">{row.srNo}</TableCell>
//                       <TableCell className="text-center py-4 font-medium">{row.receivedFrom}</TableCell>
//                       <TableCell className="text-center py-4">{row.pendingLastMonth}</TableCell>
//                       <TableCell className="text-center py-4">{row.received}</TableCell>
//                       <TableCell className="text-center py-4">{row.resolved}</TableCell>
//                       <TableCell className="text-center py-4">{row.totalPending}</TableCell>
//                       <TableCell className="text-center py-4">{row.pendingOver3Months}</TableCell>
//                       <TableCell className="text-center py-4">{row.avgResolutionTime}</TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </div>
//           </div>
//           <p className="text-sm text-body-muted mb-6">
//             *Inclusive of complaints of previous months resolved in the current month.
//             <br />
//             *Inclusive of complaints pending as on the last day of the month.
//           </p>

//           <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6 text-center flex items-center justify-center">
//             <BarChart className="w-6 h-6 mr-2 text-blue-800" />
//             Trend of monthly disposal of complaints
//           </h2>

//           <div className="bg-white rounded-lg shadow-lg overflow-hidden">
//             <div className="overflow-x-auto">
//               <Table>
//                 <TableHeader>
//                   <TableRow className="bg-gray-50">
//                     <TableHead className="font-semibold text-gray-900 text-center py-4">Sr. no.</TableHead>
//                     <TableHead className="font-semibold text-gray-900 text-center py-4">Month</TableHead>
//                     <TableHead className="font-semibold text-gray-900 text-center py-4">Carried forward from previous month</TableHead>
//                     <TableHead className="font-semibold text-gray-900 text-center py-4">Received</TableHead>
//                     <TableHead className="font-semibold text-gray-900 text-center py-4">Resolved*</TableHead>
//                     <TableHead className="font-semibold text-gray-900 text-center py-4">Pending*</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {historicalData.map((row, index) => (
//                     <TableRow key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
//                       <TableCell className="text-center py-4 font-medium">{row.srNo}</TableCell>
//                       <TableCell className="text-center py-4 font-medium">{row.month}</TableCell>
//                       <TableCell className="text-center py-4">{row.carriedForward}</TableCell>
//                       <TableCell className="text-center py-4">{row.received}</TableCell>
//                       <TableCell className="text-center py-4">{row.resolved}</TableCell>
//                       <TableCell className="text-center py-4">{row.pending}</TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
























"use client"

import React, { useEffect, useState } from 'react'
import TheseColors from '@/components/colors/Colors'
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table'
import { FileText, BarChart, CalendarClock } from "lucide-react"

export default function CompliancePage() {
  const [isVisible, setIsVisible] = useState(false)
  const [tablesVisible, setTablesVisible] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => setIsVisible(true), 100)
    const timer2 = setTimeout(() => setTablesVisible(true), 300)
    
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  // Complaint Data Table (monthly snapshot for Aug 2025)
  const monthlyData = [
    {
      srNo: 1,
      receivedFrom: 'Directly from Investors',
      pendingLastMonth: '0',
      received: '0',
      resolved: '0',
      totalPending: '0',
      pendingOver3Months: '0',
      avgResolutionTime: 'N.A.'
    },
    {
      srNo: 2,
      receivedFrom: 'SEBI (SCORES)',
      pendingLastMonth: '0',
      received: '0',
      resolved: '0',
      totalPending: '0',
      pendingOver3Months: '0',
      avgResolutionTime: 'N.A.'
    },
    {
      srNo: 3,
      receivedFrom: 'Other Sources (if any)',
      pendingLastMonth: '0',
      received: '0',
      resolved: '0',
      totalPending: '0',
      pendingOver3Months: '0',
      avgResolutionTime: 'N.A.'
    },
    {
      srNo: 4,
      receivedFrom: 'Grand Total',
      pendingLastMonth: '0',
      received: '0',
      resolved: '0',
      totalPending: '0',
      pendingOver3Months: '0',
      avgResolutionTime: 'N.A.'
    }
  ]

  // Generate months from Apr 2024 → Aug 2025
  const months = [
    "April 2025","May 2025","June 2025","July 2025","August 2025", "September 2025", "October 2025", "November 2025", "December 2025", "january 2026", "February 2026", "March 2026"
  ]

  const historicalData = months.map((month, index) => ({
    srNo: index + 1,
    month,
    carriedForward: '0',
    received: '0',
    resolved: '0',
    pending: '0'
  }))

  // Annual Disposal Data
  const annualData = [
    {
      srNo: 1,
      year: "2024–2025",
      carriedForward: '0',
      received: '0',
      resolved: '0',
      pending: '0'
    },
    {
      srNo: 2,
      year: "2025–2026",
      carriedForward: '0',
      received: '0',
      resolved: '0',
      pending: '0'
    }
  ]

  return (
    <div 
      className="min-h-screen py-[90px] px-4 sm:px-6 lg:px-8 font-['Inter']"
      style={{ backgroundColor: TheseColors.Background }}
    >
      <div className="max-w-4xl mx-auto">
        <h1 
          className={`text-4xl md:text-5xl font-bold text-center text-gray-900 mb-6 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
        >
          Complaint Data
        </h1>
        <p className="text-center text-gray-700 text-sm mb-4">
            (As per Securities and Exchange Board of India (Research Analysts) Regulations, 2014)
        </p>

        {/* Introductory and Disclaimer Section */}
        <div 
          className={`text-center text-gray-700 mb-12 px-4 transition-all duration-700 ease-out delay-150 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="max-w-3xl mx-auto mb-4">
            In compliance with SEBI regulations, we maintain full transparency regarding all client grievances. The tables below provide an overview of complaints received and their resolution status. This data is updated monthly to ensure our clients have access to the most current information.
          </p>
          <p className="text-sm font-medium text-gray-600">
            Regulatory Disclosure: The complaint data is updated monthly, by the 7th of the next month from the close of the previous month.
          </p>
        </div>

        {/* Table 1 – Complaint Data Snapshot */}
        <div 
          className={`transition-all duration-700 ease-out delay-300 ${
            tablesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6 text-center flex items-center justify-center">
            <FileText className="w-6 h-6 mr-2 text-blue-800" />
            Complaint Data for the month ending – March 2026
          </h2>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-12">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Sr. no.</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Received from</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Pending at the end of last month</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Received</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Resolved*</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Total Pending</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Pending complaints &gt;3months</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Average Resolution time (in days)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {monthlyData.map((row, index) => (
                    <TableRow key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                      <TableCell className="text-center py-4 font-medium">{row.srNo}</TableCell>
                      <TableCell className="text-center py-4 font-medium">{row.receivedFrom}</TableCell>
                      <TableCell className="text-center py-4">{row.pendingLastMonth}</TableCell>
                      <TableCell className="text-center py-4">{row.received}</TableCell>
                      <TableCell className="text-center py-4">{row.resolved}</TableCell>
                      <TableCell className="text-center py-4">{row.totalPending}</TableCell>
                      <TableCell className="text-center py-4">{row.pendingOver3Months}</TableCell>
                      <TableCell className="text-center py-4">{row.avgResolutionTime}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
          <p className="text-sm text-body-muted mb-6">
            *Inclusive of complaints of previous months resolved in the current month.
            <br />
            *Inclusive of complaints pending as on the last day of the month.
          </p>

          {/* Table 2 – Monthly Disposal Trend */}
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6 text-center flex items-center justify-center">
            <BarChart className="w-6 h-6 mr-2 text-blue-800" />
            Trend of monthly disposal of complaints
          </h2>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-12">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Sr. no.</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Month</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Carried forward from previous month</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Received</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Resolved*</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Pending*</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {historicalData.map((row, index) => (
                    <TableRow key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                      <TableCell className="text-center py-4 font-medium">{row.srNo}</TableCell>
                      <TableCell className="text-center py-4 font-medium">{row.month}</TableCell>
                      <TableCell className="text-center py-4">{row.carriedForward}</TableCell>
                      <TableCell className="text-center py-4">{row.received}</TableCell>
                      <TableCell className="text-center py-4">{row.resolved}</TableCell>
                      <TableCell className="text-center py-4">{row.pending}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Table 3 – Annual Disposal Trend */}
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6 text-center flex items-center justify-center">
            <CalendarClock className="w-6 h-6 mr-2 text-blue-800" />
            Trend of annual disposal of complaints
          </h2>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Sr. no.</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Year</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Carried forward from previous year</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Received</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Resolved*</TableHead>
                    <TableHead className="font-semibold text-gray-900 text-center py-4">Pending*</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {annualData.map((row, index) => (
                    <TableRow key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                      <TableCell className="text-center py-4 font-medium">{row.srNo}</TableCell>
                      <TableCell className="text-center py-4 font-medium">{row.year}</TableCell>
                      <TableCell className="text-center py-4">{row.carriedForward}</TableCell>
                      <TableCell className="text-center py-4">{row.received}</TableCell>
                      <TableCell className="text-center py-4">{row.resolved}</TableCell>
                      <TableCell className="text-center py-4">{row.pending}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
