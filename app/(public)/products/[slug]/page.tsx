import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { products } from "@/lib/data/products"
import { ProductCard } from "@/components/product/ProductCard"
import { Thumbnails, InfoSection, Tabs } from "./ProductDetailClient"

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.id }))
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = products.find((p) => p.id === slug)
  if (!product) notFound()

  const related = products.filter(
    (p) => p.series === product.series && p.id !== product.id,
  )

  return (
    <div className="mx-auto max-w-[1600px] px-6 md:px-16 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs md:text-sm text-gray-500 mb-8" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-accent transition-colors font-medium">Home</Link>
        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        <Link href="/shop" className="hover:text-accent transition-colors font-medium">Shop</Link>
        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-primary font-semibold truncate">{product.name}</span>
      </nav>

      {/* Product Main */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
        {/* Left: Image + Thumbnails */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden aspect-[4/3] md:aspect-[1/1] relative shadow-sm group">
            {product.badge && (
              <span className={`absolute top-4 left-4 text-white text-xs font-bold px-3 py-1.5 rounded-full z-20 shadow-md ${
                product.badge.includes("%") ? "bg-sale" : "bg-accent"
              }`}>
                {product.badge}
              </span>
            )}
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="w-full h-full object-cover gallery-main-img transition-opacity duration-300"
              priority
              draggable={false}
            />
          </div>

          {/* Thumbnails Stripe */}
          <Thumbnails images={[product.image]} productName={product.name} />
        </div>

        {/* Right: Buy Details */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <InfoSection product={product} />
        </div>
      </div>

      {/* Description / Specifications / Shipping Tabs */}
      <Tabs product={product} />

      {/* You Might Also Like */}
      {related.length > 0 && (
        <section className="mb-16">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="font-heading font-black text-2xl md:text-3xl text-primary">You Might Also Like</h2>
            <Link
              href="/shop"
              className="text-xs font-bold text-accent hover:text-accent-dark tracking-wider uppercase border-b-2 border-accent pb-0.5 transition-colors"
            >
              See All Shop Figures
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {related.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="mb-8 max-w-4xl mx-auto">
        <h2 className="font-heading font-black text-2xl md:text-3xl text-primary text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {[
            { q: "Is this product officially inspired by the anime?", a: "Yes, absolutely. We source only 100% authentic, officially licensed anime merchandise. All figures come in their original retail packaging with holographic licensing labels directly from the manufacturers in Japan (such as Bandai, Good Smile Company, Sega, MegaHouse, and Kotobukiya)." },
            { q: "What material is this product made from?", a: "Most collectible statues and figures are made of high-quality PVC (Polyvinyl Chloride) and ABS plastics. These materials ensure high durability, detailed sculpture precision, and excellent color preservation over time. Certain premium accessory components are made from die-cast metals or wood." },
            { q: "How long does shipping take?", a: "Delivery inside Dhaka takes 1-2 working days. Delivery outside Dhaka (to all other 63 districts in Bangladesh) takes 3-5 working days via trusted courier services like Pathao and Steadfast. You will receive standard tracking coordinates once your product is shipped out of our sorting hub." },
            { q: "What if the product arrives damaged?", a: "We pride ourselves on bubble-wrap heavy packaging. However, if a figure is damaged in transit, please take unboxing photos/videos immediately and submit them to our support channels within 7 days. We will coordinate a full refund or direct exchange at absolutely zero extra expense to you." },
          ].map((faq, i) => (
            <details key={i} className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden group">
              <summary className="w-full flex items-center justify-between p-6 font-heading font-bold text-primary hover:text-accent transition-colors text-left cursor-pointer list-none">
                <span>{faq.q}</span>
                <svg className="w-4 h-4 transform transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-gray-500 text-sm leading-relaxed border-t border-gray-50 pt-4">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
