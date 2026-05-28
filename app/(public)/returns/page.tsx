export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 md:px-16 py-16">
      <h1 className="font-heading text-2xl md:text-3xl font-bold mb-2">Return & Refund Policy</h1>
      <p className="text-text-muted mb-10">Our commitment to your satisfaction.</p>

      <div className="space-y-8">
        <section>
          <h2 className="font-heading text-xl font-bold mb-3">7-Day Return Window</h2>
          <p className="text-text-muted leading-relaxed">
            We accept returns within 7 calendar days of receiving your order. To be eligible,
            the item must be in its original condition and packaging. Please contact our support
            team before initiating a return.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold mb-3">Eligibility Criteria</h2>
          <ul className="list-disc list-inside text-text-muted space-y-2 leading-relaxed">
            <li>Item is damaged during transit (photo evidence required)</li>
            <li>Wrong item shipped (mismatch with order confirmation)</li>
            <li>Defective or missing parts</li>
            <li>Item not as described on the product page</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold mb-3">Non-Returnable Items</h2>
          <ul className="list-disc list-inside text-text-muted space-y-2 leading-relaxed">
            <li>Pre-order items after the cancellation period has passed</li>
            <li>Items damaged due to improper handling after delivery</li>
            <li>Items returned without original packaging</li>
            <li>Sale or clearance items (unless defective)</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold mb-3">Refund Process</h2>
          <p className="text-text-muted leading-relaxed">
            Once we receive and inspect your return, we will process the refund within 5-7
            business days. Refunds are issued to the original payment method (bKash, Nagad,
            or bank account). Cash on Delivery orders will be refunded via bKash or bank transfer.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold mb-3">How to Initiate a Return</h2>
          <ol className="list-decimal list-inside text-text-muted space-y-2 leading-relaxed">
            <li>Email us at support@otakuvaultbd.com with your order ID and photos (if damaged)</li>
            <li>Our team will review and provide a return authorization within 24 hours</li>
            <li>Pack the item securely in its original packaging</li>
            <li>Ship it back using the prepaid label we provide</li>
            <li>Refund is processed within 5-7 business days of receiving the return</li>
          </ol>
        </section>
      </div>
    </div>
  )
}
