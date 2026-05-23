import AnimatedSection from "./AnimatedSection"
import TheseColors from "@/components/colors/Colors"
export default function MottoBanner() {
  return (
    <section className=" py-8" style={{backgroundColor:TheseColors.Button}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white font-heading">
              Insight. Growth. Trust. Your Data-Driven Edge in the Market.
            </h3>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
