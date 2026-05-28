import Link from "next/link"

export function MidPageBanner() {
  return (
    <section className="bg-primary py-16">
      <div className="max-w-[1600px] mx-auto px-8 md:px-16">
        <div className="bg-gradient-to-r from-accent/20 to-transparent rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 border border-accent/30">
          <div className="text-center md:text-left">
            <span className="bg-accent text-white text-xs font-bold px-4 py-1 rounded-full mb-4 inline-block">PRE-ORDER NOW</span>
            <h3 className="font-heading font-bold text-white text-2xl md:text-3xl mb-2">Naruto - Hokage 6th Figure</h3>
            <p className="text-gray-400 mb-2">Exclusive limited edition release from the legendary series</p>
            <p className="text-accent font-semibold">Expected: July 2024 &bull; ৳5,999</p>
          </div>
          <Link
            href="/shop?badge=upcoming"
            className="bg-accent hover:bg-accent-dark text-white px-10 py-4 rounded-full font-bold transition-all hover:scale-105 whitespace-nowrap"
          >
            Pre-Order Now
          </Link>
        </div>
      </div>
    </section>
  )
}
