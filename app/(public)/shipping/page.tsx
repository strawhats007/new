export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 md:px-16 py-16">
      <h1 className="font-heading text-2xl md:text-3xl font-bold mb-2">Shipping Information</h1>
      <p className="text-text-muted mb-10">How we deliver your collectibles safely and quickly.</p>

      <div className="space-y-8">
        <section>
          <h2 className="font-heading text-xl font-bold mb-3">Delivery Areas</h2>
          <p className="text-text-muted leading-relaxed">
            We currently deliver to all districts across Bangladesh. Our delivery partners include
            Sundarban Courier Service, SA Paribahan, and Pathao for Dhaka metro areas.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold mb-3">Estimated Delivery Times</h2>
          <div className="bg-card rounded-xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold">Location</th>
                  <th className="text-left px-5 py-3 font-semibold">Estimated Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="px-5 py-3">Dhaka Metro</td><td className="text-text-muted">1-2 business days</td></tr>
                <tr><td className="px-5 py-3">Divisional Cities</td><td className="text-text-muted">2-4 business days</td></tr>
                <tr><td className="px-5 py-3">Other Districts</td><td className="text-text-muted">3-7 business days</td></tr>
              </tbody>
            </table>
            </div>
          </div>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold mb-3">Packaging</h2>
          <p className="text-text-muted leading-relaxed">
            Every figure is packed with care. We use extra bubble wrap, cardboard reinforcement,
            and &quot;FRAGILE&quot; labels to ensure your collectible arrives in mint condition.
            We triple-box premium and large-scale figures for maximum protection.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold mb-3">Shipping Costs</h2>
          <p className="text-text-muted leading-relaxed">
            Shipping costs are calculated at checkout based on your location and order weight.
            Free shipping is available on orders over ৳5,000 within Dhaka metro.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold mb-3">Order Tracking</h2>
          <p className="text-text-muted leading-relaxed">
            Once your order is shipped, you will receive a tracking number via email and SMS.
            You can track your order status from your profile dashboard.
          </p>
        </section>
      </div>
    </div>
  )
}
