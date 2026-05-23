// "use client"

// import type React from "react"
// import { useState } from "react"
// import Link from "next/link"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { MapPin, Phone, Mail, MessageCircle, Instagram, Facebook, Send, Award, CheckCircle } from "lucide-react"
// import { ScrollAnimation, StaggeredAnimation } from "@/components/scroll-animations"
// // import MapSection from "@/components/map-section"

// export default function ContactPageClient() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: "",
//     inquiryType: "general",
//   })

// const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault()
  
//   console.log("Form submitted:", formData)
// }


//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     })
//   }
  
//   return (
//     <>
     
//       <section className="section-padding bg-gradient-to-br from-masala-cream to-masala-white mt-[100px] mx-[40px]">
//         <div className="container-max">
//           <ScrollAnimation animation="fadeIn" className="text-center mb-12">
//             <h1 className="font-playfair text-4xl md:text-6xl font-bold text-gray-800 mb-6">Get in Touch</h1>
//             <p className="text-xl text-gray-800 max-w-3xl mx-auto leading-relaxed">
//               Let's start a conversation. We're committed to providing you with accurate, transparent, and timely support.
//             </p>
//           </ScrollAnimation>

          
//         </div>
//       </section>

      
      
//       <section className="section-padding bg-masala-white mb-[40px] mx-[40px]">
//         <div className="container-max">
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
//             <ScrollAnimation animation="slideLeft" className="lg:col-span-2">
//               <Card className="shadow-lg border-masala-green/20">
//                 <CardContent className="p-8">
//                   <div className="mb-8">
//                     <h2 className="font-playfair text-3xl font-bold text-gray-800 mb-4">Send us a Message</h2>
//                     <p className="text-body-muted">
//                       Fill out the form below and we'll get back to you within 24 hours. We're here to help with any
//                       questions about our products or services.
//                     </p>
//                   </div>

//                   <form onSubmit={handleSubmit} className="space-y-6">
//                     <StaggeredAnimation staggerDelay={0.1}>
//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         <div>
//                           <Label htmlFor="name" className="text-gray-800 font-medium text-sm">
//                             Full Name *
//                           </Label>
//                           <Input
//                             id="name"
//                             name="name"
//                             type="text"
//                             required
//                             value={formData.name}
//                             onChange={handleChange}
//                             className="mt-2 border-gray-200 focus:border-masala-green focus:ring-masala-green transition-all duration-300"
//                             placeholder="Your full name"
//                           />
//                         </div>

//                         <div>
//                           <Label htmlFor="email" className="text-gray-800 font-medium text-sm">
//                             Email Address *
//                           </Label>
//                           <Input
//                             id="email"
//                             name="email"
//                             type="email"
//                             required
//                             value={formData.email}
//                             onChange={handleChange}
//                             className="mt-2 border-gray-200 focus:border-masala-green focus:ring-masala-green transition-all duration-300"
//                             placeholder="your@email.com"
//                           />
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         <div>
//                           <Label htmlFor="phone" className="text-gray-800 font-medium text-sm">
//                             Phone Number
//                           </Label>
//                           <Input
//                             id="phone"
//                             name="phone"
//                             type="tel"
//                             value={formData.phone}
//                             onChange={handleChange}
//                             className="mt-2 border-gray-200 focus:border-masala-green focus:ring-masala-green transition-all duration-300"
//                             placeholder="+91 98765 43210"
//                           />
//                         </div>

//                         <div>
//                           <Label htmlFor="inquiryType" className="text-gray-800 font-medium text-sm">
//                             Inquiry Type
//                           </Label>
//                           <select
//                             id="inquiryType"
//                             name="inquiryType"
//                             value={formData.inquiryType}
//                             onChange={handleChange}
//                             className="mt-2 w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-masala-green focus:ring-1 focus:ring-masala-green transition-all duration-300"
//                           >
//                             <option value="general">General Inquiry</option>
//                             <option value="wholesale">Wholesale/Bulk Order</option>
//                             <option value="export">Export Partnership</option>
//                             <option value="product">Product Information</option>
//                             <option value="wellness">Wellness Consultation</option>
//                           </select>
//                         </div>
//                       </div>

//                       <div>
//                         <Label htmlFor="subject" className="text-gray-800 font-medium text-sm">
//                           Subject
//                         </Label>
//                         <Input
//                           id="subject"
//                           name="subject"
//                           type="text"
//                           value={formData.subject}
//                           onChange={handleChange}
//                           className="mt-2 border-gray-200 focus:border-masala-green focus:ring-masala-green transition-all duration-300"
//                           placeholder="Brief subject of your message"
//                         />
//                       </div>

//                       <div>
//                         <Label htmlFor="message" className="text-gray-800 font-medium text-sm">
//                           Message *
//                         </Label>
//                         <Textarea
//                           id="message"
//                           name="message"
//                           required
//                           rows={6}
//                           value={formData.message}
//                           onChange={handleChange}
//                           className="mt-2 border-gray-200 focus:border-masala-green focus:ring-masala-green transition-all duration-300"
//                           placeholder="Tell us more about your inquiry..."
//                         />
//                       </div>

//                       <Button type="submit" className="btn-primary w-full">
//                         <Send className="mr-2 h-4 w-4 text-white" />
//                         <p className="text-white">Send Message</p>
//                       </Button>

//                       <p className="text-sm text-body-muted text-center">
//                         * Required fields. We respect your privacy and will never share your information.
//                       </p>
//                     </StaggeredAnimation>
//                   </form>
//                 </CardContent>
//               </Card>
//             </ScrollAnimation>

            
//             <div className="space-y-6">
//               <ScrollAnimation animation="slideRight">
               
//                 <Card className="shadow-lg border-masala-green/20 card-hover">
//                   <CardContent className="p-6">
//                     <h3 className="font-playfair text-xl font-bold text-gray-800 mb-6">Contact Information</h3>

//                     <StaggeredAnimation staggerDelay={0.1}>
//                       {[
//                         {
//                           icon: Mail,
//                           title: "Email Us",
//                           content: "ashokbhandari74@gmail.com",
//                           description: "For general inquiries and support",
//                         },
//                         {
//                           icon: Phone,
//                           title: "Call Us",
//                           content: "+91 9773578026",
                          
//                         },
                        
//                       ].map((item, index) => (
//                         <div key={index} className="flex items-start space-x-4">
//                           <div className="w-10 h-10 bg-masala-green/10 rounded-full flex items-center justify-center flex-shrink-0">
//                             <item.icon className="h-5 w-5 text-masala-green" />
//                           </div>
//                           <div>
//                             <p className="font-semibold text-gray-800">{item.title}</p>
//                             <p className="text-masala-green font-medium whitespace-pre-line">{item.content}</p>
//                             {item.description && <p className="text-body-muted text-sm mt-1">{item.description}</p>}
//                           </div>
//                         </div>
//                       ))}
//                     </StaggeredAnimation>
//                   </CardContent>
//                 </Card>
//               </ScrollAnimation>

              

//             </div>
//           </div>
//         </div>
//       </section>

      
      
//     </>
//   )
// }









"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MapPin, Phone, Mail, MessageCircle, Instagram, Facebook, Send, Award, CheckCircle, Loader2 } from "lucide-react"
import { ScrollAnimation, StaggeredAnimation } from "@/components/scroll-animations"

export default function ContactPageClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: "general",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    // Debug: Log form data
    console.log('Submitting form with data:', formData)

    try {
      const formPayload = {
        access_key: '6b81c631-3edd-4741-a916-2fe6af930b39', // Replace with your actual access key
        name: formData.name,
        email: formData.email,
        phone: formData.phone || 'Not provided',
        subject: formData.subject || `New ${formData.inquiryType} inquiry from ${formData.name}`,
        message: `
Inquiry Type: ${formData.inquiryType}
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Subject: ${formData.subject || 'No subject provided'}

Message:
${formData.message}
        `.trim(),
        // Web3Forms specific fields
        from_name: formData.name,
        replyto: formData.email,
        // Additional debugging info
        _template: 'table', // Use table template for better formatting
        _subject: formData.subject || `New ${formData.inquiryType} inquiry from ${formData.name}`,
      }

      console.log('Sending payload to Web3Forms:', formPayload)

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formPayload),
      })

      console.log('Response status:', response.status)
      const result = await response.json()
      console.log('Web3Forms response:', result)

      if (response.ok && result.success) {
        setSubmitStatus('success')
        setSubmitMessage('Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.')
        
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
          inquiryType: "general",
        })
      } else {
        console.error('Web3Forms error:', result)
        throw new Error(result.message || `API Error: ${response.status}`)
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
      setSubmitMessage(
        `Error: ${
          typeof error === "object" && error !== null && "message" in error
            ? (error as { message: string }).message
            : String(error)
        }. Please check the console for more details.`
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }
  
  return (
    <>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-masala-cream to-masala-white mt-[100px] mx-[40px]">
        <div className="container-max">
          <ScrollAnimation animation="fadeIn" className="text-center mb-12">
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-gray-800 mb-6">Get in Touch</h1>
            <p className="text-xl text-gray-800 max-w-3xl mx-auto leading-relaxed">
              Let's start a conversation. We're committed to providing you with accurate, transparent, and timely support.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-masala-white mb-[40px] mx-[40px]">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <ScrollAnimation animation="slideLeft" className="lg:col-span-2">
              <Card className="shadow-lg border-masala-green/20">
                <CardContent className="p-8">
                  <div className="mb-8">
                    <h2 className="font-playfair text-3xl font-bold text-gray-800 mb-4">Send us a Message</h2>
                    <p className="text-body-muted">
                      Fill out the form below and we'll get back to you within 24 hours. We're here to help with any
                      questions about our products or services.
                    </p>
                  </div>

                  {/* Success/Error Messages */}
                  {submitStatus === 'success' && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <p className="text-green-800">{submitMessage}</p>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-red-800">{submitMessage}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <StaggeredAnimation staggerDelay={0.1}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="name" className="text-gray-800 font-medium text-sm">
                            Full Name *
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            required
                            disabled={isSubmitting}
                            value={formData.name}
                            onChange={handleChange}
                            className="mt-2 border-gray-200 focus:border-masala-green focus:ring-masala-green transition-all duration-300"
                            placeholder="Your full name"
                          />
                        </div>

                        <div>
                          <Label htmlFor="email" className="text-gray-800 font-medium text-sm">
                            Email Address *
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            required
                            disabled={isSubmitting}
                            value={formData.email}
                            onChange={handleChange}
                            className="mt-2 border-gray-200 focus:border-masala-green focus:ring-masala-green transition-all duration-300"
                            placeholder="your@email.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="phone" className="text-gray-800 font-medium text-sm">
                            Phone Number
                          </Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            disabled={isSubmitting}
                            value={formData.phone}
                            onChange={handleChange}
                            className="mt-2 border-gray-200 focus:border-masala-green focus:ring-masala-green transition-all duration-300"
                            placeholder="+91 98765 43210"
                          />
                        </div>

                        <div>
                          <Label htmlFor="inquiryType" className="text-gray-800 font-medium text-sm">
                            Inquiry Type
                          </Label>
                          <select
                            id="inquiryType"
                            name="inquiryType"
                            disabled={isSubmitting}
                            value={formData.inquiryType}
                            onChange={handleChange}
                            className="mt-2 w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-masala-green focus:ring-1 focus:ring-masala-green transition-all duration-300 disabled:opacity-50"
                          >
                            <option value="general">General Inquiry</option>
                            <option value="wholesale">Wholesale/Bulk Order</option>
                            <option value="export">Export Partnership</option>
                            <option value="product">Product Information</option>
                            <option value="wellness">Wellness Consultation</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="subject" className="text-gray-800 font-medium text-sm">
                          Subject
                        </Label>
                        <Input
                          id="subject"
                          name="subject"
                          type="text"
                          disabled={isSubmitting}
                          value={formData.subject}
                          onChange={handleChange}
                          className="mt-2 border-gray-200 focus:border-masala-green focus:ring-masala-green transition-all duration-300"
                          placeholder="Brief subject of your message"
                        />
                      </div>

                      <div>
                        <Label htmlFor="message" className="text-gray-800 font-medium text-sm">
                          Message *
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          required
                          rows={6}
                          disabled={isSubmitting}
                          value={formData.message}
                          onChange={handleChange}
                          className="mt-2 border-gray-200 focus:border-masala-green focus:ring-masala-green transition-all duration-300"
                          placeholder="Tell us more about your inquiry..."
                        />
                      </div>

                      <Button type="submit" disabled={isSubmitting} className="btn-primary w-full">
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 text-white animate-spin" aria-hidden="true" />
                            <span className="text-white">Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4 text-white" aria-hidden="true" />
                            <span className="text-white">Send Message</span>
                          </>
                        )}
                      </Button>

                      {/* Debug Test Button - Remove this in production */}
                      {/* <Button 
                        type="button" 
                        onClick={async () => {
                          const testResponse = await fetch('https://api.web3forms.com/submit', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              access_key: 'YOUR_WEB3FORMS_ACCESS_KEY', // Your actual key
                              name: 'Test User',
                              email: 'test@example.com',
                              message: 'This is a test message to verify the API key works.'
                            })
                          })
                          const result = await testResponse.json()
                          console.log('Test result:', result)
                          alert(`Test result: ${result.success ? 'SUCCESS' : 'FAILED'} - Check console for details`)
                        }}
                        className="w-full bg-gray-500 hover:bg-gray-600"
                      >
                        Test API Key (Debug - Remove Later)
                      </Button> */}

                      
                    </StaggeredAnimation>
                  </form>
                </CardContent>
              </Card>
            </ScrollAnimation>

            {/* Contact Information Sidebar */}
            <div className="space-y-6">
              <ScrollAnimation animation="slideRight">
                {/* Contact Details */}
                <Card className="shadow-lg border-masala-green/20 card-hover">
                  <CardContent className="p-6">
                    <h3 className="font-playfair text-xl font-bold text-gray-800 mb-6">Contact Information</h3>

                    <StaggeredAnimation staggerDelay={0.1}>
                      {[
                        {
                          icon: Mail,
                          title: "Email Us",
                          content: "ashokbhandari74@gmail.com",
                          description: "For general inquiries and support",
                        },
                        {
                          icon: Phone,
                          title: "Call Us",
                          content: "+91 9773578026",
                        },
                      ].map((item, index) => (
                        <div key={index} className="flex items-start space-x-4">
                          <div className="w-10 h-10 bg-masala-green/10 rounded-full flex items-center justify-center flex-shrink-0">
                            <item.icon className="h-5 w-5 text-masala-green" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">{item.title}</p>
                            <p className="text-masala-green font-medium whitespace-pre-line">{item.content}</p>
                            {item.description && <p className="text-body-muted text-sm mt-1">{item.description}</p>}
                          </div>
                        </div>
                      ))}
                    </StaggeredAnimation>
                  </CardContent>
                </Card>
              </ScrollAnimation>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}