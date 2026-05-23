'use client'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChartIcon as ChartLine,
  Briefcase,
  TrendingUp,
  BookOpen,
  Search,
  Scale,
  BarChart3,
  Users,
} from "lucide-react"
import AnimatedSection from "../components/AnimatedSection"
import AnimatedIcon from "../components/AnimatedIcon"
import MottoBanner from "../components/MottoBanner"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { GrowthChart, DataVisualization, TargetGrowth, MarketActivity } from "../components/FinancialIcons"
import TheseColors from "@/components/colors/Colors"
import Link from 'next/link';
import AboutMe from "@/components/AboutMe"

export default function ServicesPage() {
  const services = [
    {
      icon: ChartLine,
      decorativeIcon: <Search className="w-4 h-4 text-primary-blue/80" />,
      title: "Equity Research & Expert Recommendations",
      description: "With over 26 years of experience, we offer personalized, data-driven stock recommendations for both new and seasoned investors. Our in-depth equity research identifies high-potential stocks across all sectors, empowering you to make informed, profitable decisions. We also provide BTST calls and guidance for short-term trading strategies.",
    },
    {
      icon: Briefcase,
      decorativeIcon: <Scale className="w-4 h-4 text-green-700" />,
      title: "Technical & Fundamental Analysis with Market Insights",
      description:
        "Our SEBI-registered team employs a dual fundamental and technical analysis approach to identify strong long-term potential and short-term market trends. We continuously monitor the market, providing easy-to-understand reports on recent trends, sector performance, and market impacts on your portfolio.",
    },
    {
      icon: TrendingUp,
      decorativeIcon: <BarChart3 className="w-4 h-4 text-primary-blue/80" />,
      title: " Portfolio Building & Risk Management",
      description: "We build customized investment portfolios, aligning with your goals, risk tolerance, and financial standing. Our services focus on strategic diversification and timely rebalancing to maximize returns. We prioritize risk management, ensuring you're aware of market risks and implementing strategies to reduce exposure for long-term stability.",
    },
    {
      icon: BookOpen,
      decorativeIcon: <Users className="w-4 h-4 text-green-700" />,
      title: "Investment Strategy & Financial Education",
      description:
        "Beyond analysis, we offer comprehensive strategy planning for long-term wealth and short-term profits, including defining entry/exit points and adapting to market conditions. We empower investors through educational courses, webinars, and workshops, covering market basics to advanced trading. Additionally, we guide clients on verifying SEBI registration and choosing ethical advisory services.",
    },
  ]

  return (
    <div className=" min-h-screen" style={{backgroundColor:TheseColors.Background}}>
      <section className="py-24 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20">
            {/* <ChartLine size={120} className="text-primary-blue" /> */}
          </div>
          <div className="absolute bottom-20 right-20">
            {/* <TrendingUp size={100} className="text-green-600" /> */}
          </div>
          <div className="absolute top-1/2 right-10 transform -translate-y-1/2">
            {/* <Briefcase size={80} className="text-primary-blue" /> */}
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {/* Header */}
            <AnimatedSection>
              <div className="text-center space-y-6">
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <AnimatedIcon delay={100} animation="slide-up">
                    <GrowthChart size={32} />
                  </AnimatedIcon>
                  <h1 className="text-4xl md:text-5xl font-bold text-dark-gray font-heading">
                    My Services & Investment Philosophy
                  </h1>
                  <AnimatedIcon delay={200} animation="slide-up">
                    <DataVisualization size={32} />
                  </AnimatedIcon>
                </div>
              </div>
            </AnimatedSection>

            {/* Philosophy Section */}
            <AnimatedSection delay={200}>
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex items-center space-x-4 mb-6">
                  <AnimatedIcon delay={300} animation="zoom-in">
                    <TargetGrowth size={28} />
                  </AnimatedIcon>
                  <h2 className="text-2xl md:text-3xl font-bold text-dark-gray font-heading">
                    My Investment Philosophy
                  </h2>
                </div>

                <div className="bg-white/60 rounded-lg p-8 shadow-sm relative">
                  <AnimatedIcon delay={400} animation="fade-in" className="absolute -top-4 -right-4">
                    <MarketActivity size={24} />
                  </AnimatedIcon>
                  <p className="text-lg text-dark-gray leading-relaxed">
                    My approach to market analysis is grounded in quantitative rigor and data-driven evidence, not
                    market hype or fleeting trends. I believe in a systematic, disciplined process to identify intrinsic
                    value and manage risk effectively. This methodology is not just a professional strategy; it is the
                    practical application of years of academic research into complex systems and reliability, honed by
                    decades of experience in the fast-paced world of professional and algorithmic trading.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
              {services.map((service, index) => {
                const IconComponent = service.icon
                return (
                  <AnimatedSection key={index} delay={300 + index * 100}>
                    <Card className="border border-gray-200 hover:scale-105 transition-transform duration-200 hover:shadow-lg bg-white h-full relative overflow-hidden rounded-xl">
                      {/* Background decoration */}
                      <div className="absolute top-0 right-0 opacity-10">
                        {/* <TrendingUp size={80} className="text-primary-blue" /> */}
                      </div>

                      <CardHeader className="space-y-4 relative z-10">
                        <div className="flex items-center justify-between">
                          <div className="w-12 h-12 bg-primary-blue rounded-lg flex items-center justify-center">
                            <IconComponent className="w-6 h-6 text-white" />
                          </div>
                          <AnimatedIcon delay={400 + index * 100} animation="fade-in">
                            {service.decorativeIcon}
                          </AnimatedIcon>
                        </div>
                        <CardTitle className="text-xl font-bold text-dark-gray">{service.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="relative z-10">
                        <p className="text-dark-gray leading-relaxed">{service.description}</p>
                      </CardContent>
                    </Card>
                  </AnimatedSection>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Motto Banner */}
      <MottoBanner />

      {/* FAQ Section */}
      <section className="py-24 relative" style={{backgroundColor: TheseColors.Background}}>
  {/* Gradient overlay */}
  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 to-green-50/20"></div>
  
  {/* Floating decorative elements */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-blue/5 rounded-full blur-3xl"></div>
    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-green-600/5 rounded-full blur-3xl"></div>
  </div>

  <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <AnimatedSection delay={600}>
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-blue/10 rounded-2xl mb-6">
          <BookOpen className="w-8 h-8 text-primary-blue" />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-dark-gray font-heading mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-lg text-body-muted max-w-2xl mx-auto">
          Get answers to common questions about our research services and investment approach
        </p>
      </div>

      {/* FAQ Accordion */}
      <Accordion type="single" collapsible className="space-y-4">
        {/* FAQ Item 1 */}
        <AccordionItem
          value="item-1"
          className="group bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 hover:border-primary-blue/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
        >
          <AccordionTrigger className="px-8 py-6 text-left hover:no-underline [&[data-state=open]]:border-b [&[data-state=open]]:border-gray-200/50">
            <div className="flex items-center space-x-4 w-full">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-blue/10 rounded-xl flex items-center justify-center group-hover:bg-primary-blue/20 transition-colors">
                <ChartLine className="w-6 h-6 text-primary-blue" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-dark-gray group-hover:text-primary-blue transition-colors text-left">
                  What is a SEBI Registered Research Analyst?
                </h3>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-8 pb-6">
            <div className="pl-16">
              <p className="text-body-muted leading-relaxed">
                A SEBI Registered Research Analyst is a professional regulated by the Securities and Exchange Board
                of India, authorized to provide recommendations and research reports on financial products. This
                ensures adherence to strict compliance and ethical standards, prioritizing investor protection.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* FAQ Item 2 */}
        <AccordionItem
          value="item-2"
          className="group bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 hover:border-green-600/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
        >
          <AccordionTrigger className="px-8 py-6 text-left hover:no-underline [&[data-state=open]]:border-b [&[data-state=open]]:border-gray-200/50">
            <div className="flex items-center space-x-4 w-full">
              <div className="flex-shrink-0 w-12 h-12 bg-green-600/10 rounded-xl flex items-center justify-center group-hover:bg-green-600/20 transition-colors">
                <BarChart3 className="w-6 h-6 text-green-600" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-dark-gray group-hover:text-green-600 transition-colors text-left">
                  How do you ensure your research is unbiased?
                </h3>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-8 pb-6">
            <div className="pl-16">
              <p className="text-body-muted leading-relaxed">
                My research is strictly quantitative and data-driven, focusing on objective metrics and proven
                methodologies rather than market sentiment or speculative trends. As a SEBI registered entity, I
                adhere to a stringent code of conduct that mandates transparency and objectivity in all my
                recommendations.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* FAQ Item 3 */}
        <AccordionItem
          value="item-3"
          className="group bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 hover:border-primary-blue/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
        >
          <AccordionTrigger className="px-8 py-6 text-left hover:no-underline [&[data-state=open]]:border-b [&[data-state=open]]:border-gray-200/50">
            <div className="flex items-center space-x-4 w-full">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-blue/10 rounded-xl flex items-center justify-center group-hover:bg-primary-blue/20 transition-colors">
                <TrendingUp className="w-6 h-6 text-primary-blue" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-dark-gray group-hover:text-primary-blue transition-colors text-left">
                  What is the minimum investment required to work with you?
                </h3>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-8 pb-6">
            <div className="pl-16">
              <p className="text-body-muted leading-relaxed">
                While I offer tailored guidance for all levels, from beginners to HNIs, specific minimums for
                portfolio consulting or personalized advisory services can be discussed during an initial
                consultation. My goal is to make informed investing accessible.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* FAQ Item 4 */}
        <AccordionItem
          value="item-4"
          className="group bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 hover:border-green-600/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
        >
          <AccordionTrigger className="px-8 py-6 text-left hover:no-underline [&[data-state=open]]:border-b [&[data-state=open]]:border-gray-200/50">
            <div className="flex items-center space-x-4 w-full">
              <div className="flex-shrink-0 w-12 h-12 bg-green-600/10 rounded-xl flex items-center justify-center group-hover:bg-green-600/20 transition-colors">
                <Briefcase className="w-6 h-6 text-green-600" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-dark-gray group-hover:text-green-600 transition-colors text-left">
                  Do you offer personalized portfolio management?
                </h3>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-8 pb-6">
            <div className="pl-16">
              <p className="text-body-muted leading-relaxed">
                I provide portfolio strategy and consulting, offering tailored advice for constructing and managing
                resilient, data-informed investment portfolios. This empowers clients to make informed decisions
                aligned with their risk tolerance and financial goals.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* FAQ Item 5 */}
        <AccordionItem
          value="item-5"
          className="group bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 hover:border-primary-blue/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
        >
          <AccordionTrigger className="px-8 py-6 text-left hover:no-underline [&[data-state=open]]:border-b [&[data-state=open]]:border-gray-200/50">
            <div className="flex items-center space-x-4 w-full">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-blue/10 rounded-xl flex items-center justify-center group-hover:bg-primary-blue/20 transition-colors">
                <BookOpen className="w-6 h-6 text-primary-blue" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-dark-gray group-hover:text-primary-blue transition-colors text-left">
                  How often do you provide market insights or reports?
                </h3>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-8 pb-6">
            <div className="pl-16">
              <p className="text-body-muted leading-relaxed">
                I regularly publish market trend analysis and insights through weekly and monthly reports, along
                with in-depth articles on specific market movements and academic research. Clients receive timely
                updates to stay informed about market dynamics.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* CTA Section */}
      {/* <div className="text-center mt-16">
        <div className="bg-gradient-to-r from-primary-blue to-green-600 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Get in touch with our team for personalized answers to your investment and research questions.
          </p>
          <Link href="/contact">
  <button className="bg-white text-primary-blue px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
    Contact Us Today
  </button>
</Link>
        </div>
      </div> */}
      {/* <AboutMe></AboutMe> */}
    </AnimatedSection>
  </div>
</section>
    </div>
  )
}
