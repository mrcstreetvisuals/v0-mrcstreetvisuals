"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { PerformanceMonitor } from "@/components/performance-monitor"
import { Analytics } from "@vercel/analytics/next"
import { ElfsightChatbot } from "@/components/elfsight-chatbot"
import type React from "react"

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  // The Frame Collective landing page has its own visual identity and application CTAs.
  const showChatbot = pathname !== "/frame-collective"
  // Analytics renders a Suspense boundary that reads search params, which produces
  // empty SSR markers next to the dev scripts and breaks hydration. Mount it client-side.
  const [analyticsReady, setAnalyticsReady] = useState(false)

  useEffect(() => {
    setAnalyticsReady(true)
  }, [])

  useEffect(() => {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = "smooth"

    // This browser diagnostic is emitted as a window error rather than a console error.
    // It is benign when an observer finishes a layout pass with a queued notification.
    const handleResizeObserverError = (event: ErrorEvent) => {
      const message = event.message || event.error?.message || ""
      if (
        message.includes("ResizeObserver loop completed with undelivered notifications") ||
        message.includes("ResizeObserver loop limit exceeded")
      ) {
        event.preventDefault()
        event.stopImmediatePropagation()
      }
    }

    // Capture the browser diagnostic before framework/dev-overlay listeners receive it.
    window.addEventListener("error", handleResizeObserverError, true)

    return () => {
      document.documentElement.style.scrollBehavior = ""
      window.removeEventListener("error", handleResizeObserverError, true)
    }
  }, [])

  return (
    <>
      <PerformanceMonitor />
      {children}
      {analyticsReady && <Analytics />}
      {showChatbot && <ElfsightChatbot />}
    </>
  )
}
