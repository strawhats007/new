import { AuthGuard } from "@/features/auth/guards/AuthGuard"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { MobileBottomNav } from "@/components/layout/MobileBottomNav"

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthGuard>
      <Navbar />
      <main className="flex-1 pt-[70px] pb-16 lg:pb-0">{children}</main>
      <Footer />
      <MobileBottomNav />
    </AuthGuard>
  )
}
