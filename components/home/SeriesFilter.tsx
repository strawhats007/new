"use client"

import { useRouter } from "next/navigation"

const SERIES = [
  "All Series", "One Piece", "Naruto", "Demon Slayer",
  "Dragon Ball Z", "Jujutsu Kaisen", "Attack on Titan",
  "My Hero Academia", "Black Clover",
]

export function SeriesFilter() {
  const router = useRouter()

  function handleClick(series: string) {
    if (series === "All Series") {
      router.push("/shop")
    } else {
      router.push(`/shop?series=${encodeURIComponent(series)}`)
    }
  }

  return (
    <section className="bg-white py-4 border-b border-gray-200">
      <div className="max-w-[1600px] mx-auto px-8 md:px-16">
        <div className="flex gap-3 overflow-x-auto scrollbar-hide py-2">
          {SERIES.map((series) => (
            <button
              key={series}
              onClick={() => handleClick(series)}
              className="whitespace-nowrap px-6 py-2 rounded-full bg-gray-100 text-gray-700 font-medium text-sm transition-all hover:bg-gray-200 hover:scale-105 active:bg-accent active:text-white"
            >
              {series}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
