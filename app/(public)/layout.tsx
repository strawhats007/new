import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { MobileBottomNav } from "@/components/layout/MobileBottomNav"
import { IntroOverlay } from "@/components/layout/IntroOverlay"

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <IntroOverlay />
      <Navbar />
      <main className="flex-1 pt-[70px] pb-16 lg:pb-0">{children}</main>
      <Footer />
      <MobileBottomNav />
    </>
  )
}
