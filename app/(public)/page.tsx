import { HeroSlider } from "@/components/home/HeroSlider"
import { SeriesFilter } from "@/components/home/SeriesFilter"
import { FeaturedProducts } from "@/components/home/FeaturedProducts"
import { MidPageBanner } from "@/components/home/MidPageBanner"
import { WhyChooseUs } from "@/components/home/WhyChooseUs"
import { FAQSection } from "@/components/home/FAQSection"

export default function HomePage() {
  return (
    <div>
      <HeroSlider />
      <SeriesFilter />
      <FeaturedProducts />
      <MidPageBanner />
      <WhyChooseUs />
      <FAQSection />
    </div>
  )
}
