import { ShopSidebar } from "@/components/shop/ShopSidebar"
import { ShopContent } from "@/components/shop/ShopContent"
import { Suspense } from "react"

export default function ShopPage() {
  return (
    <div className="bg-bg-light py-12">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 md:px-16">
        <div className="flex gap-8 items-start">
          <ShopSidebar />
          <Suspense fallback={<div className="flex-1 text-center py-16 text-text-muted">Loading...</div>}>
            <ShopContent />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
