"use client"

import { useEffect, useRef, useCallback, useState, useSyncExternalStore } from "react"

function useIntroSeen() {
  const subscribe = (onStoreChange: () => void) => {
    window.addEventListener("storage", onStoreChange)
    return () => window.removeEventListener("storage", onStoreChange)
  }
  const getSnapshot = () => sessionStorage.getItem("intro-seen") === "1"
  const getServerSnapshot = () => false
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

export function IntroOverlay() {
  const seen = useIntroSeen()
  const [dismissed, setDismissed] = useState(false)
  const visible = !seen && !dismissed
  const [fading, setFading] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const hintRef = useRef<HTMLParagraphElement>(null)
  const progressRef = useRef(0)
  const touchStartY = useRef(0)
  const playingRef = useRef(false)

  const endOverlay = useCallback(() => {
    if (fading) return
    setFading(true)
    sessionStorage.setItem("intro-seen", "1")
    document.body.style.overflow = ""
    setTimeout(() => {
      setDismissed(true)
      setFading(false)
    }, 500)
  }, [fading])

  function scrubVideo(progress: number) {
    const video = videoRef.current
    if (!video || !video.duration || playingRef.current) return
    const clamped = Math.max(0, Math.min(1, progress))
    progressRef.current = clamped
    video.currentTime = clamped * video.duration
    if (clamped >= 1) endOverlay()
  }

  const handleWheelRef = useRef((e: WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? 0.03 : -0.03
    scrubVideo(progressRef.current + delta)
  })

  const handleTouchStartRef = useRef((e: TouchEvent) => {
    touchStartY.current = e.touches[0].clientY
  })

  const handleTouchMoveRef = useRef((e: TouchEvent) => {
    e.preventDefault()
    const dy = (touchStartY.current - e.touches[0].clientY) / window.innerHeight
    scrubVideo(progressRef.current + dy)
    touchStartY.current = e.touches[0].clientY
  })

  function handleClick() {
    if (playingRef.current) return
    playingRef.current = true
    const video = videoRef.current
    if (!video) return

    video.play().catch(() => {})

    const checkEnd = setInterval(() => {
      if (video.ended || video.currentTime >= video.duration - 0.1) {
        clearInterval(checkEnd)
        endOverlay()
      }
    }, 200)
  }

  useEffect(() => {
    if (seen) {
      document.body.style.overflow = ""
      return
    }

    document.body.style.overflow = "hidden"

    if (hintRef.current) {
      hintRef.current.style.animation = "introHintFade 2s ease-in-out infinite"
    }

    const style = document.createElement("style")
    style.textContent = `
      @keyframes introHintFade {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 1; }
      }
    `
    document.head.appendChild(style)

    return () => {
      document.body.style.overflow = ""
      style.remove()
    }
  }, [seen])

  useEffect(() => {
    if (!visible) return
    const el = document.getElementById("intro-overlay")
    if (!el) return

    const wheelHandler = handleWheelRef.current
    const touchStartHandler = handleTouchStartRef.current
    const touchMoveHandler = handleTouchMoveRef.current

    el.addEventListener("wheel", wheelHandler, { passive: false })
    el.addEventListener("touchstart", touchStartHandler, { passive: true })
    el.addEventListener("touchmove", touchMoveHandler, { passive: false })

    return () => {
      el.removeEventListener("wheel", wheelHandler)
      el.removeEventListener("touchstart", touchStartHandler)
      el.removeEventListener("touchmove", touchMoveHandler)
    }
  }, [visible])

  if (!visible) return null

  return (
    <div
      id="intro-overlay"
      onClick={handleClick}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 9999,
        background: "#000",
        opacity: fading ? 0 : 1,
        transition: "opacity 0.5s ease",
        cursor: "pointer",
      }}
    >
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      >
        <source src="/assets/video/intro.mp4" type="video/mp4" />
      </video>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <p
          ref={hintRef}
          style={{
            color: "#fff",
            fontSize: "13px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            fontFamily: "'Inter', sans-serif",
            textShadow: "0 2px 12px rgba(0,0,0,0.6)",
          }}
        >
          SCROLL or CLICK to enter
        </p>
      </div>
    </div>
  )
}
