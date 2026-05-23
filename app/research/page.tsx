import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { BarChart3, TrendingUp, LineChart, PieChart, Activity, Target } from "lucide-react"
import AnimatedSection from "../components/AnimatedSection"
import AnimatedIcon from "../components/AnimatedIcon"
import MottoBanner from "../components/MottoBanner"
import { GrowthChart, DataVisualization, MarketActivity } from "../components/FinancialIcons"
import TheseColors from "@/components/colors/Colors"

export default function ResearchPage() {
  const articles = [
    {
      image: "/placeholder.svg?height=200&width=300&text=Market+Analysis",
      title: "A Quantitative Look at the NIFTY 50",
      excerpt:
        "Comprehensive analysis of the NIFTY 50 index performance using advanced statistical models and market indicators.",
      slug: "quantitative-nifty-50-analysis",
      icon: <BarChart3 className="w-4 h-4 text-primary-blue" />,
    },
    {
      image: "/placeholder.svg?height=200&width=300&text=IPO+Research",
      title: "IPO Valuation Framework: A Data-Driven Approach",
      excerpt:
        "Exploring systematic methodologies for evaluating Initial Public Offerings through fundamental and technical analysis.",
      slug: "ipo-valuation-framework",
      icon: <TrendingUp className="w-4 h-4 text-green-700" />,
    },
    {
      image: "/placeholder.svg?height=200&width=300&text=Risk+Management",
      title: "Risk Management in Volatile Markets",
      excerpt:
        "Strategic approaches to portfolio protection and risk mitigation during periods of high market volatility.",
      slug: "risk-management-volatile-markets",
      icon: <LineChart className="w-4 h-4 text-primary-blue" />,
    },
    {
      image: "/placeholder.svg?height=200&width=300&text=Algorithmic+Trading",
      title: "The Evolution of Algorithmic Trading in India",
      excerpt:
        "A retrospective analysis of algorithmic trading development and its impact on Indian financial markets.",
      slug: "algorithmic-trading-evolution",
      icon: <Activity className="w-4 h-4 text-green-700" />,
    },
    {
      image: "/placeholder.svg?height=200&width=300&text=Sector+Analysis",
      title: "Sector Rotation Strategies for 2024",
      excerpt:
        "Identifying emerging opportunities across different sectors using quantitative screening and fundamental analysis.",
      slug: "sector-rotation-strategies-2024",
      icon: <PieChart className="w-4 h-4 text-primary-blue" />,
    },
    {
      image: "/placeholder.svg?height=200&width=300&text=Options+Strategy",
      title: "Advanced Options Strategies for Income Generation",
      excerpt:
        "Systematic approaches to generating consistent income through sophisticated options trading strategies.",
      slug: "advanced-options-strategies",
      icon: <Target className="w-4 h-4 text-green-700" />,
    },
  ]

  return (
    <div className=" min-h-screen" style={{backgroundColor:TheseColors.Background}}>
      <section className="py-24 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20">
            {/* <BarChart3 size={150} className="text-primary-blue" /> */}
          </div>
          <div className="absolute bottom-20 right-20">
            {/* <LineChart size={120} className="text-green-600" /> */}
          </div>
          <div className="absolute top-1/2 right-10 transform -translate-y-1/2">
            {/* <PieChart size={100} className="text-primary-blue" /> */}
          </div>
          <div className="absolute bottom-1/3 left-10">
            {/* <Activity size={80} className="text-green-600" /> */}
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
                    Latest Research & Insights
                  </h1>
                  <AnimatedIcon delay={200} animation="slide-up">
                    <DataVisualization size={32} />
                  </AnimatedIcon>
                </div>
                <div className="flex items-center justify-center space-x-6">
                  {/* <AnimatedIcon delay={300} animation="fade-in">
                    <BarChart3 className="w-6 h-6 text-primary-blue" />
                  </AnimatedIcon> */}
                  <p className="text-lg text-dark-gray max-w-3xl mx-auto">
                    Stay informed with my latest market analysis, research reports, and investment insights based on
                    quantitative research and decades of market experience.
                  </p>
                  <AnimatedIcon delay={400} animation="fade-in">
                    <MarketActivity size={24} />
                  </AnimatedIcon>
                </div>
              </div>
            </AnimatedSection>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article, index) => (
                <AnimatedSection key={index} delay={200 + index * 100}>
                  <Card className="bg-white border border-gray-200 hover:shadow-lg transition-all duration-200 hover:scale-105 h-full relative overflow-hidden">
                    {/* Background pattern for each card */}
                    <div className="absolute top-0 right-0 opacity-5">
                      {/* <TrendingUp size={80} className="text-primary-blue" /> */}
                    </div>
                    <div className="absolute bottom-0 left-0 opacity-5">
                      {/* <BarChart3 size={60} className="text-green-600" /> */}
                    </div>

                    <CardHeader className="p-0 relative z-10">
                      <div className="relative w-full h-48">
                        <Image
                          src={article.image || "/placeholder.svg"}
                          alt={article.title}
                          fill
                          className="object-cover rounded-t-lg"
                        />
                        {/* Overlay icon on image */}
                        <div className="absolute top-4 right-4 bg-white/90 rounded-full p-2">
                          <AnimatedIcon delay={300 + index * 100} animation="zoom-in">
                            {article.icon}
                          </AnimatedIcon>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4 flex flex-col flex-1 relative z-10">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-xl font-bold text-dark-gray line-clamp-2 flex-1 font-heading">
                          {article.title}
                        </CardTitle>
                      </div>
                      <p className="text-dark-gray text-sm leading-relaxed line-clamp-3 flex-1">{article.excerpt}</p>
                      <div className="flex items-center justify-between pt-2">
                        <Button
                          variant="ghost"
                          asChild
                          className="text-primary-blue hover:text-blue-700 p-0 h-auto font-medium"
                        >
                          <Link href={`/research/${article.slug}`}>Read More →</Link>
                        </Button>
                        <AnimatedIcon delay={400 + index * 100} animation="fade-in">
                          <LineChart className="w-4 h-4 text-primary-blue/80" />
                        </AnimatedIcon>
                      </div>
                    </CardContent>
                  </Card>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Motto Banner */}
      <MottoBanner />
    </div>
  )
}
