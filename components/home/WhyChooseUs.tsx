export function WhyChooseUs() {
  const features = [
    {
      title: "100% Authentic",
      desc: "All figures are genuine licensed products from Japan",
      svg: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      ),
    },
    {
      title: "BD-Wide Delivery",
      desc: "Fast shipping across all 64 districts of Bangladesh",
      svg: (
        <>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </>
      ),
    },
    {
      title: "Easy Payment",
      desc: "bKash, Nagad, Cards & Cash on Delivery available",
      svg: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      ),
    },
    {
      title: "7-Day Returns",
      desc: "Hassle-free return policy if you're not satisfied",
      svg: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      ),
    },
  ]

  return (
    <section className="bg-bg-light py-12 md:py-16">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 md:px-16">
        <h2 className="font-heading font-bold text-2xl sm:text-3xl text-primary text-center mb-2">Why Choose Us</h2>
        <p className="text-text-muted text-center mb-8 md:mb-12 max-w-2xl mx-auto text-sm sm:text-base px-2">
          We provide the best experience for anime collectors across Bangladesh
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 text-center shadow-sm hover:shadow-lg transition-all group"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 md:mb-6 group-hover:bg-accent/20 transition-all">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {f.svg}
                </svg>
              </div>
              <h3 className="font-heading font-bold text-primary text-sm sm:text-base md:text-lg mb-1 md:mb-2">{f.title}</h3>
              <p className="text-text-muted text-xs sm:text-sm leading-snug">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
