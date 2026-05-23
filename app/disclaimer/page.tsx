import AnimatedSection from "../components/AnimatedSection"

export default function DisclaimerPage() {
  return (
    <div className="cream-bg min-h-screen py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <AnimatedSection>
            <h1 className="text-4xl md:text-5xl font-bold text-dark-gray font-heading">Disclaimer</h1>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="prose prose-lg text-dark-gray space-y-6">
              <p>
                <strong>SEBI Registration:</strong> Ashok Bhandari is a SEBI Registered Research Analyst with
                Registration No: [Client to provide]. This registration is valid and current as per SEBI regulations.
              </p>

              <p>
                <strong>Investment Advisory:</strong> The information provided on this website and in research reports
                is for educational and informational purposes only. It should not be construed as personalized
                investment advice or a recommendation to buy or sell any specific securities.
              </p>

              <p>
                <strong>Risk Disclosure:</strong> All investments in securities markets are subject to market risks.
                Past performance is not indicative of future results. Investors should carefully consider their
                financial situation and consult with qualified financial advisors before making investment decisions.
              </p>

              <p>
                <strong>No Guarantee:</strong> While our research is based on thorough analysis and decades of
                experience, we do not guarantee the accuracy of predictions or the performance of recommended
                securities. Market conditions can change rapidly and unpredictably.
              </p>

              <p>
                <strong>Conflicts of Interest:</strong> Any potential conflicts of interest will be disclosed in
                individual research reports. We maintain strict ethical standards in our research and advisory services.
              </p>

              <p>
                <strong>Compliance:</strong> All research and advisory services are provided in compliance with SEBI
                regulations and guidelines for research analysts.
              </p>

              <p className="text-sm text-muted-body">Last updated: January 2024</p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  )
}
