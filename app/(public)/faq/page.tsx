const faqs = [
  {
    q: "What is OtakuVaultBD?",
    a: "OtakuVaultBD is Bangladesh's premier authentic anime figure and premium collectibles store. We source directly from official Japanese distributors to bring you 100% genuine products.",
  },
  {
    q: "Are all products authentic?",
    a: "Yes. We guarantee 100% authentic merchandise sourced directly from official Japanese distributors including Good Smile Company, Kotobukiya, MegaHouse, and Bandai. We never sell bootlegs or counterfeit items.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept bKash, Nagad, SSLCommerz (Visa/MasterCard), and Cash on Delivery (COD) for select areas in Dhaka.",
  },
  {
    q: "How long does delivery take?",
    a: "Delivery within Dhaka typically takes 1-3 business days. Outside Dhaka, it may take 3-7 business days depending on your location.",
  },
  {
    q: "Do you ship outside Bangladesh?",
    a: "Currently, we only deliver within Bangladesh. We are working on international shipping options for the future.",
  },
  {
    q: "What is your return policy?",
    a: "We accept returns within 7 days of delivery if the product is damaged or defective. Please contact our support team to initiate a return. Items must be in their original packaging.",
  },
  {
    q: "Do you offer pre-orders?",
    a: "Yes! We regularly offer pre-orders for upcoming figure releases. Pre-order items have an estimated arrival date listed on the product page.",
  },
  {
    q: "How can I contact support?",
    a: "You can reach us via email at support@otakuvaultbd.com, call +880 1712-345678 (Sat-Thu, 10AM-7PM), or visit our showroom in Uttara, Dhaka.",
  },
]

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 md:px-16 py-16">
      <h1 className="font-heading text-2xl md:text-3xl font-bold mb-2">Frequently Asked Questions</h1>
      <p className="text-text-muted mb-10">Everything you need to know about shopping at OtakuVaultBD.</p>

      <div className="space-y-4">
        {faqs.map((faq) => (
          <details
            key={faq.q}
            className="bg-card rounded-xl border border-gray-100 shadow-sm group open:shadow-md transition-shadow"
          >
            <summary className="px-6 py-4 font-semibold cursor-pointer list-none flex items-center justify-between gap-4">
              <span>{faq.q}</span>
              <svg
                className="w-4 h-4 shrink-0 text-text-muted group-open:rotate-180 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="px-6 pb-4 text-sm text-text-muted leading-relaxed">{faq.a}</div>
          </details>
        ))}
      </div>
    </div>
  )
}
