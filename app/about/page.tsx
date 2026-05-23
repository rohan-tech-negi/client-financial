import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TrendingUp, BarChart3, Users, Target, Lightbulb, Shield, LineChart, Activity } from "lucide-react"
import AnimatedSection from "../components/AnimatedSection"
import AnimatedIcon from "../components/AnimatedIcon"
import MottoBanner from "../components/MottoBanner"
import TheseColors from "@/components/colors/Colors"
import {
  GrowthChart,
  DataVisualization,
  TargetGrowth,
  MarketActivity,
  TeamGuidance,
} from "../components/FinancialIcons"
import AboutMe from "@/components/AboutMe"

export default function AboutPage() {
  return (
    <div className=" min-h-screen" style={{backgroundColor:TheseColors.Background}}>
      <section className="py-24 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20">
            {/* <BarChart3 size={150} className="text-primary-blue" /> */}
          </div>
          <div className="absolute bottom-20 right-20">
            {/* <TrendingUp size={120} className="text-green-600" /> */}
          </div>
          <div className="absolute top-1/2 left-10 transform -translate-y-1/2">
            {/* <LineChart size={100} className="text-primary-blue" /> */}
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <AnimatedIcon delay={100} animation="slide-up">
                  <TeamGuidance size={32} />
                </AnimatedIcon>
                <h1 className="text-4xl md:text-5xl font-bold text-dark-gray font-heading">About Ashok Bhandari</h1>
                <AnimatedIcon delay={200} animation="slide-up">
                  <GrowthChart size={32} />
                </AnimatedIcon>
              </div>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Avatar with decorative elements */}
           <AnimatedSection delay={200}>               
  <div className="flex justify-center lg:justify-start relative">                                  
    <div className="absolute -top-6 -left-6 w-12 h-12 bg-primary-blue/20 rounded-full"></div>                 
    <div className="absolute -bottom-8 -right-8 w-16 h-16 bg-green-200/50 rounded-full"></div>                                   
    
    <AnimatedIcon
      delay={800}
      animation="fade-in"
      className="absolute top-1/4 -right-12 transform -translate-y-1/2"
    >
      <GrowthChart size={28} />
    </AnimatedIcon>
    
    <AnimatedIcon delay={1000} animation="fade-in" className="absolute bottom-1/3 -left-12">
      <DataVisualization size={32} />
    </AnimatedIcon>
    
    <AnimatedIcon
      delay={1200}
      animation="fade-in"
      className="absolute top-10 left-1/2 transform -translate-x-1/2"
    >
      <MarketActivity size={24} />
    </AnimatedIcon>
    
    {/* Increased avatar size and added debugging */}
    <Avatar className="w-80 h-80 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] relative z-10 ring-4 ring-white/50">
      <AvatarImage 
        src="/ashok bg.png" 
        alt="Ashok Bhandari"
        className="object-cover"
        
      />
      <AvatarFallback className="text-6xl md:text-7xl lg:text-8xl font-bold bg-primary-blue text-white">
        AB
      </AvatarFallback>
    </Avatar>
  </div>             
</AnimatedSection>

            {/* Right Column - Content with icons */}
            <AnimatedSection delay={400}>
              <div className="space-y-6 relative">
                {/* Decorative icons */}
                {/* <AnimatedIcon delay={600} animation="fade-in" className="absolute -top-8 right-0">
                  <Users className="w-8 h-8 text-primary-blue/30" />
                </AnimatedIcon> */}

                <div className="prose prose-lg text-dark-gray">
                  <div className="bg-white/60 rounded-xl p-6 shadow-sm relative mb-6  border border-black/20">
                    <AnimatedIcon delay={700} animation="zoom-in" className="absolute -top-3 -left-3">
                      <Lightbulb className="w-6 h-6 text-primary-blue" />
                    </AnimatedIcon>
                    <p className="text-lg leading-relaxed">
                       I am Ashok Bhandari, a SEBI registered Research Analyst (INH000019549)                  
I feel proud to write that I have been in Indian Stock Market since 1998. 
                    </p>
                  </div>

                  <div className="bg-white/60 rounded-xl p-6 shadow-sm relative mb-6  border border-black/20">
                    {/* <AnimatedIcon delay={900} animation="zoom-in" className="absolute -top-3 -right-3">
                      <Activity className="w-6 h-6 text-green-600/60" />
                    </AnimatedIcon> */}
                    <p className="text-lg leading-relaxed">
                      My 26 years long journey is self-explanatory of my experience in SHARE 
BAZAR. During this year I have touched and experienced most of the edges of 
market like whether it is cash and future arbitrage, option trading, stock 
market education, fundamental and technical analysis, market report writings, 
seminars on market and many more
                    </p>
                  </div>

                  <div className="bg-white/60 rounded-xl p-6 shadow-sm relative border border-black/20 ">
                    <AnimatedIcon delay={1100} animation="zoom-in" className="absolute -top-3 -left-3">
                      <TargetGrowth size={24} />
                    </AnimatedIcon>
                    <p className="text-lg leading-relaxed">
                       For last 10 years I am delivering classes on technical and fundamentals of 
Indian stock market. However, after getting my licence from SEBI for RA,            
I now concentrating on Advisory services. Length of my experience in stock 
market will help me to become a reliable stock advisor. Currently I am along 
with my team (everyone has more than 16 years of experience) catering some 
of HNIs and reputed members of National Stock Exchange. I am writing daily 
reports for one of the oldest financial paper “Money Times” which more than 
200000 subscribers. If I summarised my services, it can be like give below;
                    </p>
                  </div>
                </div>

                {/* Bottom decorative icon */}
                {/* <AnimatedIcon delay={1300} animation="fade-in" className="absolute -bottom-4 left-0">
                  <Target className="w-6 h-6 text-green-600/40" />
                </AnimatedIcon> */}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Motto Banner */}
      <MottoBanner />

      {/* Why a Research Analyst is Crucial Section */}
      <section className=" py-24 relative overflow-hidden" style={{backgroundColor:TheseColors.Background}}>
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-10">
            {/* <Shield size={100} className="text-primary-blue" /> */}
          </div>
          <div className="absolute bottom-10 left-10">
            {/* <Users size={80} className="text-green-600" /> */}
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <AnimatedSection>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-4 mb-6">
                  {/* <AnimatedIcon delay={100} animation="slide-up">
                    <Shield className="w-8 h-8 text-primary-blue" />
                  </AnimatedIcon> */}
                  <h2 className="text-3xl md:text-4xl font-bold text-dark-gray font-heading">
                    Why a Research Analyst is Crucial for Market Growth
                  </h2>
                  {/* <AnimatedIcon delay={200} animation="slide-up">
                    <TrendingUp className="w-8 h-8 text-green-700" />
                  </AnimatedIcon> */}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <div className="relative">
                {/* Enhanced decorative elements */}
                <div className="absolute -top-8 -left-8 w-20 h-20 bg-primary-blue/10 rounded-full"></div>
                <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-green-200/30 rounded-full"></div>

                {/* Floating icons */}
                <AnimatedIcon delay={400} animation="fade-in" className="absolute top-1/4 -right-12">
                  <BarChart3 className="w-10 h-10 text-primary-blue/20" />
                </AnimatedIcon>
                <AnimatedIcon delay={600} animation="fade-in" className="absolute bottom-1/4 -left-12">
                  <LineChart className="w-8 h-8 text-green-600/30" />
                </AnimatedIcon>

                <div className="bg-white/80 rounded-lg p-8 shadow-sm relative z-10 border border-white/50">
                  {/* Content icons */}
                  <div className="flex justify-center space-x-8 mb-6">
                    <AnimatedIcon delay={300} animation="zoom-in">
                      <DataVisualization size={32} />
                    </AnimatedIcon>
                    <AnimatedIcon delay={500} animation="zoom-in">
                      <MarketActivity size={32} />
                    </AnimatedIcon>
                    <AnimatedIcon delay={700} animation="zoom-in">
                      <TargetGrowth size={32} />
                    </AnimatedIcon>
                  </div>

                  <p className="text-lg text-dark-gray leading-relaxed text-center">
                    In today's complex and volatile financial markets, information overload can be paralyzing. A SEBI
                    Registered Research Analyst like Ashok Bhandari provides clarity amidst the noise, offering expert
                    analysis to identify genuine opportunities and mitigate risks. We translate intricate market data
                    into actionable insights, empowering investors to make informed decisions that drive sustainable
                    growth. Our disciplined approach helps you navigate economic shifts, understand sector-specific
                    trends, and build a resilient portfolio, ensuring your investment journey is guided by expertise and
                    precision, not speculation.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
        
      </section>
    </div>
  )
}
