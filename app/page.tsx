"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check, TrendingUp, Shield, BarChart3, Target, Users } from "lucide-react"
import AnimatedSection from "./components/AnimatedSection"
import AnimatedIcon from "./components/AnimatedIcon"
import MottoBanner from "./components/MottoBanner"
import CurrencyTicker from "./components/CurrencyTicker"
import { useState, useEffect } from "react"

// import Colors from "@/components/colors/Colors"
import TheseColors from "@/components/colors/Colors"
import {
  GrowthChart,
  DataVisualization,
  TargetGrowth,
  SecureShield,
  InsightBulb,
  MarketActivity,
} from "./components/FinancialIcons"
import DirectionalAnimatedSection from "./components/DirectionalAnimatedSection"
import TestimonialSlider from "./components/TestimonialSlider"
import AboutMe from "@/components/AboutMe"
// import TextType from "@/components/SplitText"

export default function HomePage() {
   const [isLoading, setIsLoading] = useState(true);

  // Initialize loading
  useEffect(() => {
    // Simulate loading time (adjust duration as needed)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000); // 3 seconds loading time

    return () => clearTimeout(timer);
  }, []);

  // Show loader while loading
  if (isLoading) {
    // return <StockMarketLoader />;
  }
  const testimonials = [
    {
      rating: 5,
      quote:
        "Ashok sir's analysis helped me avoid major losses and stay focused during market volatility. A true mentor!",
      author: "Anil K., HNI Investor",
    },
    {
      rating: 5,
      quote:
        "From a complete beginner to now managing my own portfolio confidently — all thanks to Mr. Bhandari's patient guidance.",
      author: "Priya M., Retail Investor",
    },
    {
      rating: 5,
      quote:
        "Professional, reliable, and backed by solid research. Ashok's insights have consistently added value to my investment strategy.",
      author: "S. Kumar, Institutional Investor",
    },
  ]

  const keyDifferentiators = [
    {
      text: "26+ years of proven market expertise",
      icon: <BarChart3 className="w-5 h-5 text-primary-blue" />,
    },
    {
      text: "SEBI-registered — Trusted and Regulated",
      icon: <Shield className="w-5 h-5 text-green-700" />,
    },
    {
      text: "Transparent and research-backed guidance",
      icon: <Target className="w-5 h-5 text-primary-blue" />,
    },
    {
      text: "Client-focused approach tailored to all levels",
      icon: <Users className="w-5 h-5 text-green-700" />,
    },
    {
      text: "Ethical, reliable, and driven by results",
      icon: <TrendingUp className="w-5 h-5 text-primary-blue" />,
    },
  ]

  const empowermentItems = [
    {
      icon: InsightBulb,
      title: "Clear Insights",
      description: "Demystifying market complexities with data-backed analysis.",
    },
    {
      icon: TargetGrowth,
      title: "Strategic Growth",
      description: "Identifying high-potential opportunities for your portfolio.",
    },
    {
      icon: SecureShield,
      title: "Risk Mitigation",
      description: "Guiding you through volatility with disciplined strategies.",
    },
  ]
    const [currentImage, setCurrentImage] = useState(0);

  // Array of your image paths
  const images = ['./graph.jpg', './coin.jpg', '/r-1.png'];

  // Auto-rotate images every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000); // Change image every 3 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, [images.length]);

  return (
    <div>
      {/* Hero Section with Dynamic Background */}
      <section className="relative w-full h-[670px] flex items-center  overflow-hidden">
        
        
 <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          {/* Render all images with conditional opacity */}
          {images.map((imageSrc, index) => (
            <div
              key={index}
              className="absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000"
              style={{ 
                backgroundImage: `url('${imageSrc}')`,
                opacity: currentImage === index ? 1 : 0
              }}
            />
          ))}
          
          {/* Circular gradient overlays - different colors for each image */}
          <div 
            className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
            style={{
              background: 'radial-gradient(circle at center, transparent 20%, rgba(27, 163, 156, 0.4) 70%, rgba(27, 163, 156, 0.8) 100%)',
              opacity: currentImage === 0 ? 1 : 0
            }}
          />
          <div 
            className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
            style={{
              background: 'radial-gradient(circle at center, transparent 20%, rgba(27, 163, 156, 0.4) 70%, rgba(27, 163, 156, 0.8) 100%)',
              opacity: currentImage === 1 ? 1 : 0
            }}
          />
          <div 
            className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
            style={{
              background: 'radial-gradient(circle at center, transparent 20%, rgba(27, 163, 156, 0.4) 70%, rgba(27, 163, 156, 0.8) 100%)',
              opacity: currentImage === 2 ? 1 : 0
            }}
          />
          
          {/* Optional: Keep the original dark gradient for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 to-black/30 pointer-events-none" />
        </div>
      </div>

      {/* Optional: Add navigation dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentImage(index)}
            aria-label={`Go to hero slide ${index + 1}`}
            aria-current={currentImage === index ? "true" : undefined}
            className={`w-3 h-3 rounded-full transition-colors duration-200 ${
              currentImage === index ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      
      
      


        {/* Floating Financial Icons */}
        <div className="absolute inset-0 z-5 pointer-events-none">
          <AnimatedIcon delay={1000} animation="fade-in" className="absolute top-20 left-10 opacity-20">
            <GrowthChart size={32} />
          </AnimatedIcon>
          <AnimatedIcon delay={1500} animation="fade-in" className="absolute top-32 right-16 opacity-20">
            <DataVisualization size={28} />
          </AnimatedIcon>
          <AnimatedIcon delay={2000} animation="fade-in" className="absolute bottom-32 left-20 opacity-20">
            <MarketActivity size={24} />
          </AnimatedIcon>
          <AnimatedIcon delay={2500} animation="fade-in" className="absolute bottom-20 right-12 opacity-20">
            <TargetGrowth size={30} />
          </AnimatedIcon>
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left space-y-8 md:mr-[600px]">
            <AnimatedSection>
              <div className="space-y-4 max-w-3xl">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg">
              Ashok Bhandari - Research Analyst
            </h1>
            <h2 className="text-xl md:text-2xl text-white drop-shadow-lg">
              Research Analyst | SEBI Registered | MBA (Finance)
            </h2>
                <p className="text-md md:text-lg text-white drop-shadow-md">
                  Empowering Individuals, HNIs, and Institutions with Time-Tested Strategies in Stock Trading &
                  Investment.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <div className="space-y-6">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary-blue hover:bg-blue-800 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-lg px-8 py-4 shadow-xl text-white rounded-lg font-semibold"
                >
                  <Link href="/services">Explore My Services</Link>
                </Button>

                {/* Social Proof */}
                
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Currency Ticker */}
      <CurrencyTicker />

      {/* How I Empower Your Investments Section */}
      <section className=" py-16 relative overflow-hidden" style={{backgroundColor : TheseColors.Background}}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10">
            {/* <BarChart3 size={120} className="text-primary-blue" /> */}
          </div>
          <div className="absolute bottom-10 right-10">
            {/* <TrendingUp size={100} className="text-green-600" /> */}
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-16">
            <AnimatedSection>
              <div className="flex items-center justify-center space-x-4 mb-4">
                <AnimatedIcon delay={100} animation="zoom-in">
                  <GrowthChart size={32} />
                </AnimatedIcon>
                <h1 className="text-4xl md:text-5xl font-bold " style={{color:TheseColors.Text}}>How I Empower Your Investments</h1>
                <AnimatedIcon delay={200} animation="zoom-in">
                  <DataVisualization size={32} />
                </AnimatedIcon>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {empowermentItems.map((item, index) => {
                const IconComponent = item.icon
                return (
                  <AnimatedSection key={index} delay={200 + index * 150}>
                    <Card className="bg-white/70 border-none shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105 h-full relative overflow-hidden">
                      {/* Card background decoration */}
                      <div className="absolute top-0 right-0 opacity-10">
                        {/* <TrendingUp size={60} className="text-primary-blue" /> */}
                      </div>

                      <CardContent className="p-6 text-center space-y-4 relative z-10">
                        <div className="w-16 h-16  rounded-full flex items-center justify-center mx-auto relative" style={{backgroundColor:TheseColors.Background}}> 
                          <AnimatedIcon delay={300 + index * 150} animation="zoom-in">
                            <IconComponent size={32} className="text-primary-blue" />
                          </AnimatedIcon>
                        </div>
                        <h3 className="text-xl font-bold text-dark-gray">{item.title}</h3>
                        <p className="text-dark-gray leading-relaxed">{item.description}</p>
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

      {/* My Commitment to Your Success Section */}
      <section className=" py-24 relative" style={{ background: TheseColors.Background }}>
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 opacity-10">
          {/* <Shield size={80} className="text-primary-blue" /> */}
        </div>
        <div className="absolute bottom-20 right-10 opacity-10">
          {/* <Target size={70} className="text-green-600" /> */}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <DirectionalAnimatedSection direction="left" delay={100}>
              <div className="space-y-8">
                <div className="flex items-center space-x-4 mb-4">
                  <AnimatedIcon delay={200} animation="slide-up">
                    <SecureShield size={28} />
                  </AnimatedIcon>
                  <h2 className="text-3xl md:text-4xl font-bold font-heading" style={{color:TheseColors.Text}}>
                    My Commitment to Your Success
                  </h2>
                </div>

                <div className="bg-white/50 rounded-lg p-8 shadow-sm relative">
                  <div className="absolute -top-4 -left-4 opacity-20">
                    {/* <Users size={32} className="text-primary-blue" /> */}
                  </div>
                  <p className="text-lg text-dark-gray leading-relaxed">
                    My practice is built on a foundation of transparency, integrity, and a relentless commitment to
                    client success. I believe in fostering long-term relationships through ethical guidance and
                    continuous education, ensuring you are always equipped to make confident investment decisions.
                  </p>
                </div>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-primary-blue text-primary-blue hover:bg-primary-blue hover:text-white transition-all duration-200 bg-transparent font-semibold"
                >
                  <Link href="/services">View All Services</Link>
                </Button>
              </div>
            </DirectionalAnimatedSection>

            {/* Right Column - Image */}
            <DirectionalAnimatedSection direction="right" delay={300}>
              <div className="relative">
                {/* Decorative background elements */}
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-primary-blue/10 rounded-full"></div>
                <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-green-200/30 rounded-full"></div>

                {/* Floating icons */}
                {/* <AnimatedIcon delay={500} animation="fade-in" className="absolute -top-4 left-4">
                  <TargetGrowth size={24} />
                </AnimatedIcon> */}
                {/* <AnimatedIcon delay={700} animation="fade-in" className="absolute -bottom-4 right-4">
                  <GrowthChart size={28} />
                </AnimatedIcon> */}

                <div className="relative overflow-hidden rounded-lg shadow-lg bg-gradient-to-br from-primary-blue/5 to-green-100/30">
                  <img
                    src="./pen.jpeg"
                    alt="Professional financial collaboration representing trust and growth"
                    className="w-full h-80 md:h-96 object-cover"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-blue/10 to-transparent"></div>
                </div>
              </div>
            </DirectionalAnimatedSection>
          </div>
        </div>
      </section>

      {/* Brief About Section */}
      <section className=" py-24 border-t border-gray-200" style={{backgroundColor:TheseColors.Background}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold text-dark-gray">About Ashok Bhandari</h2>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <p className="text-lg text-dark-gray leading-relaxed">
                Ashok Bhandari is a seasoned financial expert and SEBI-registered Research Analyst with over 26 years of
                hands-on experience in the Indian stock market. Backed by a strong academic foundation in Finance (MBA),
                he has consistently helped individuals, high-net-worth investors (HNIs), and institutions navigate the
                complexities of the financial markets. His mission is simple yet powerful — to equip every investor with
                the tools, knowledge, and mindset needed to succeed in today's ever-evolving trading environment.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={400}>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-primary-blue text-primary-blue hover:bg-primary-blue hover:text-white transition-all duration-200 bg-transparent"
              >
                <Link href="/about">Learn More</Link>
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Key Differentiators Section */}
      <section className=" py-24 border-t border-gray-200" style={{backgroundColor:TheseColors.Background}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-16">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold text-dark-gray">Why Choose Mr. Ashok Bhandari?</h2>
            </AnimatedSection>

            <div className="max-w-3xl mx-auto">
              <div className="space-y-6">
                {keyDifferentiators.map((item, index) => (
                  <AnimatedSection key={index} delay={index * 100}>
                    <div className="flex items-center space-x-4 text-left bg-white/30 rounded-lg p-4 hover:bg-white/50 transition-colors">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <Check className="w-5 h-5 text-green-600" />
                        </div>
                      </div>
                      <p className="text-lg text-dark-gray font-medium flex-1">{item.text}</p>
                      <AnimatedIcon delay={index * 100 + 200} animation="fade-in">
                        {item.icon}
                      </AnimatedIcon>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <AboutMe></AboutMe>
    </div>
  )
}
