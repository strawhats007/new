"use client"

import { useEffect } from "react"

export function ImageProtection() {
  useEffect(() => {
    function handler(e: Event) {
      const target = e.target as HTMLElement | null
      if (!target) return
      if (target.tagName === "IMG" || target.closest("img")) {
        e.preventDefault()
      }
    }

    document.addEventListener("contextmenu", handler, true)
    document.addEventListener("dragstart", handler, true)

    return () => {
      document.removeEventListener("contextmenu", handler, true)
      document.removeEventListener("dragstart", handler, true)
    }
  }, [])

  return null
}
