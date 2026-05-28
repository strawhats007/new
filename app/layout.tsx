import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/features/auth"
import { CartInit } from "@/features/cart/components/CartInit"
import { ImageProtection } from "@/components/ImageProtection"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "OtakuVaultBD - Premium Anime Figures & Collectibles",
  description:
    "Bangladesh's Premier Authentic Anime Figure & Premium Collectibles Store. Discover One Piece, Naruto, Demon Slayer, Dragon Ball Z and more.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <CartInit />
          <ImageProtection />
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
