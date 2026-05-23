"use client"

export default function CurrencyTicker() {
  const currencies = [
    "USD - US Dollar",
    "EUR - Euro",
    "JPY - Japanese Yen",
    "GBP - British Pound",
    "INR - Indian Rupee",
    "CNY - Chinese Yuan",
    "CAD - Canadian Dollar",
    "AUD - Australian Dollar",
    "CHF - Swiss Franc",
    "SGD - Singapore Dollar",
    "HKD - Hong Kong Dollar",
    "SEK - Swedish Krona",
  ]

  return (
    <section className="bg-gray-100 py-4 overflow-hidden border-y border-gray-200">
      <div className="relative">
        <div className="flex animate-scroll-left whitespace-nowrap">
          {/* First set of currencies */}
          {currencies.map((currency, index) => (
            <span key={`first-${index}`} className="inline-block px-8 text-dark-gray font-medium text-sm md:text-base">
              {currency}
            </span>
          ))}
          {/* Duplicate set for seamless loop */}
          {currencies.map((currency, index) => (
            <span key={`second-${index}`} className="inline-block px-8 text-dark-gray font-medium text-sm md:text-base">
              {currency}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
