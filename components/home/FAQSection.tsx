"use client"

import { useState } from "react"

const faqs = [
  {
    q: "Is this product officially inspired by the anime?",
    a: "Yes, absolutely. We source only 100% authentic, officially licensed anime merchandise. All figures come in their original retail packaging with holographic licensing labels directly from the manufacturers in Japan (such as Bandai, Good Smile Company, Sega, MegaHouse, and Kotobukiya).",
  },
  {
    q: "What material is this product made from?",
    a: "Most collectible statues and figures are made of high-quality PVC (Polyvinyl Chloride) and ABS plastics. These materials ensure high durability, detailed sculpture precision, and excellent color preservation over time. Certain premium accessory components are made from die-cast metals or wood.",
  },
  {
    q: "How long does shipping take?",
    a: "Delivery inside Dhaka takes 1-2 working days. Delivery outside Dhaka (to all other 63 districts in Bangladesh) takes 3-5 working days via trusted courier services like Pathao and Steadfast. You will receive standard tracking coordinates once your product is shipped out of our sorting hub.",
  },
  {
    q: "What if the product arrives damaged?",
    a: "We pride ourselves on bubble-wrap heavy packaging. However, if a figure is damaged in transit, please take unboxing photos/videos immediately and submit them to our support channels within 7 days. We will coordinate a full refund or direct exchange at absolutely zero extra expense to you.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faqSection" className="bg-gray-50 py-16 border-t border-gray-100">
      <div className="max-w-[1000px] mx-auto px-8 md:px-16">
        <h2 className="font-heading font-bold text-3xl text-primary text-center mb-4">Frequently Asked Questions</h2>
        <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">
          Got questions about ordering figures? We&apos;ve got answers.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm transition-all duration-200">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 font-heading font-bold text-primary hover:text-accent transition-colors text-left focus:outline-none cursor-pointer"
              >
                <span>{faq.q}</span>
                <svg
                  className={`w-4 h-4 transform transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${openIndex === i ? "max-h-96" : "max-h-0"}`}
              >
                <div className="px-6 pb-6 pt-0 text-gray-500 border-t border-gray-50 text-sm leading-relaxed">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
